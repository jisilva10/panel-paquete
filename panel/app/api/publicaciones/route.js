import { NextResponse } from 'next/server';
import { borrar } from '../../../lib/almacen';
import { db } from '../../../lib/db';
import { tokenDe } from '../../../lib/cuentas';
import * as tt from '../../../lib/tiktok';

export async function GET(req) {
  // ?pieza=NNN. Título → solo esa (la usa «npm run programar -- --reemplazar»).
  const pieza = new URL(req.url).searchParams.get('pieza');
  let q = db().from('publicaciones').select('id,pieza,programada_para,estado,ig_estado,tt_estado,yt_estado,ig_error,tt_error,yt_error,etiquetas').neq('estado', 'cancelada');
  if (pieza) q = q.eq('pieza', pieza);
  const { data, error } = await q.order('programada_para', { ascending: false }).limit(30);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req) {
  const b = await req.json();
  if (!b.pieza || !b.programada_para || !b.video_url || !b.redes?.length) return NextResponse.json({ error: 'Faltan datos' }, { status: 400 });
  const fila = {
    pieza: b.pieza.trim(),
    texto: b.texto || '',
    programada_para: b.programada_para,
    redes: b.redes,
    video_url: b.video_url,
    portada_url: b.portada_url || null,
    etiquetas: b.etiquetas || {},
    video_bytes: b.video_bytes,
    duracion: b.duracion,
    ig_estado: b.redes.includes('instagram') ? 'pendiente' : 'no_va',
    tt_estado: b.redes.includes('tiktok') ? 'pendiente' : 'no_va',
    yt_estado: b.redes.includes('youtube') ? 'pendiente' : 'no_va',
  };
  const { data: misma } = await db().from('publicaciones').select('id').eq('pieza', fila.pieza).in('estado', ['programada', 'en_curso']);
  if (misma?.length) return NextResponse.json({ error: `«${fila.pieza}» ya está en la cola` }, { status: 409 });
  const { data, error } = await db().from('publicaciones').insert(fila).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// Cambios desde el panel: cancelar, reintentar, sacar ya, cambiar hora o texto.
export async function PATCH(req) {
  const { id, accion, ...campos } = await req.json();
  const { data: p } = await db().from('publicaciones').select('*').eq('id', id).single();
  if (!p) return NextResponse.json({ error: 'No existe' }, { status: 404 });
  let cambio = {};
  if (accion === 'cancelar') {
    if (p.ig_estado === 'publicado' || ['en_tiktok', 'en_borradores', 'publicado'].includes(p.tt_estado) || ['subiendo', 'publicado'].includes(p.yt_estado)) return NextResponse.json({ error: 'Ya salió en una red' }, { status: 409 });
    cambio = { estado: 'cancelada' };
    // Se borra del almacén ya (video y portada). Si el borrado falla, la URL se queda y limpiar() lo reintenta.
    const urls = [p.video_url, p.portada_url].filter(Boolean);
    if (urls.length) { try { await borrar(urls); cambio.video_url = null; cambio.portada_url = null; } catch {} }
  } else if (accion === 'reintentar') {
    if (!p.video_url) return NextResponse.json({ error: 'El video ya no está: súbelo de nuevo' }, { status: 409 });
    cambio = { estado: 'programada' };
    if (p.ig_estado === 'error') Object.assign(cambio, { ig_estado: 'pendiente', ig_error: null, ig_contenedor: null });
    if (p.tt_estado === 'error') Object.assign(cambio, { tt_estado: 'pendiente', tt_error: null });
    if (p.yt_estado === 'error') Object.assign(cambio, { yt_estado: 'pendiente', yt_error: null });
  } else if (accion === 'nuevo_video') {
    // El video se subió de nuevo (p. ej. al mudar el almacén, 27/12/2026): nueva dirección, nueva hora y
    // vuelven a «pendiente» las redes que no lo tienen todavía. Lo que ya salió en una red no se toca.
    if (!campos.video_url || !campos.video_bytes) return NextResponse.json({ error: 'Faltan video_url y video_bytes' }, { status: 400 });
    if (p.estado === 'cancelada') return NextResponse.json({ error: 'Está cancelada' }, { status: 409 });
    if (['creando', 'procesando'].includes(p.ig_estado) || ['subiendo', 'en_tiktok'].includes(p.tt_estado) || p.yt_estado === 'subiendo') return NextResponse.json({ error: 'Está saliendo ahora mismo: prueba en 5 minutos' }, { status: 409 });
    cambio = { video_url: campos.video_url, video_bytes: campos.video_bytes, estado: 'programada' };
    if (campos.portada_url) cambio.portada_url = campos.portada_url;
    if (campos.programada_para) cambio.programada_para = campos.programada_para;
    if (campos.duracion) cambio.duracion = campos.duracion;
    if (['error', 'pendiente'].includes(p.ig_estado)) Object.assign(cambio, { ig_estado: 'pendiente', ig_error: null, ig_contenedor: null });
    if (['error', 'pendiente'].includes(p.tt_estado)) Object.assign(cambio, { tt_estado: 'pendiente', tt_error: null, tt_publish_id: null });
    if (['error', 'pendiente'].includes(p.yt_estado)) Object.assign(cambio, { yt_estado: 'pendiente', yt_error: null });
    const viejas = [p.video_url !== campos.video_url && p.video_url, campos.portada_url && p.portada_url !== campos.portada_url && p.portada_url].filter(Boolean);
    if (viejas.length) await borrar(viejas).catch(() => {});
  } else if (accion === 'tt_aprobar') {
    // Pantalla de aprobación de TikTok (Direct Post). Se revisa contra lo que TikTok dice ahora del creador.
    if (!tt.directo()) return NextResponse.json({ error: 'La publicación directa en TikTok está apagada' }, { status: 409 });
    if (p.estado !== 'programada' || p.tt_estado !== 'pendiente') return NextResponse.json({ error: 'Este video ya empezó a salir' }, { status: 409 });
    const c = await tokenDe('tiktok');
    if (!c) return NextResponse.json({ error: 'TikTok no está conectado' }, { status: 409 });
    const a = campos.aprobacion || {};
    try {
      const info = await tt.infoCreador(c.access_token);
      tt.postInfo(a, info, Number(p.duracion));
      cambio = { tt_aprobacion: {
        title: String(a.title ?? p.texto ?? '').slice(0, 2200), privacy_level: a.privacy_level,
        permitir_comentarios: !!a.permitir_comentarios, permitir_duo: !!a.permitir_duo, permitir_stitch: !!a.permitir_stitch,
        divulgar: !!a.divulgar, brand_organic_toggle: !!a.brand_organic_toggle, brand_content_toggle: !!a.brand_content_toggle,
        is_aigc: !!a.is_aigc, consentimiento: true, creador: info.creator_nickname || info.creator_username || null, aprobado_en: new Date().toISOString(),
      } };
    } catch (e) {
      return NextResponse.json({ error: e.message }, { status: 400 });
    }
  } else if (accion === 'tt_quitar_aprobacion') {
    if (p.tt_estado !== 'pendiente') return NextResponse.json({ error: 'Este video ya empezó a salir' }, { status: 409 });
    cambio = { tt_aprobacion: null };
  } else if (accion === 'tt_reenviar') {
    // TikTok dijo «en la bandeja de entrada» pero a JIS no le llegó (008 y 009, 27/11/2026): se manda otra vez.
    if (!p.video_url) return NextResponse.json({ error: 'El video ya no está: súbelo de nuevo' }, { status: 409 });
    if (!['en_tiktok', 'en_borradores', 'error'].includes(p.tt_estado)) return NextResponse.json({ error: 'TikTok todavía no lo recibió' }, { status: 409 });
    cambio = { estado: 'programada', tt_estado: 'pendiente', tt_error: null, tt_publish_id: null };
  } else if (accion === 'tt_publicado') {
    if (p.tt_estado !== 'en_borradores') return NextResponse.json({ error: 'No está en borradores' }, { status: 409 });
    cambio = { tt_estado: 'publicado' };
  } else if (accion === 'yt_publicado') {
    if (p.yt_estado !== 'para_ti') return NextResponse.json({ error: 'Todavía no le toca a YouTube' }, { status: 409 });
    cambio = { yt_estado: 'publicado', yt_url: campos.yt_url || null };
  } else if (accion === 'ya') {
    cambio = { programada_para: new Date().toISOString() };
  } else if (accion === 'editar') {
    if (p.estado !== 'programada') return NextResponse.json({ error: 'Ya empezó a salir' }, { status: 409 });
    for (const k of ['texto', 'programada_para', 'pieza']) if (campos[k] != null) cambio[k] = campos[k];
    if (campos.yt_privacidad != null) {
      if (!['public', 'unlisted', 'private'].includes(campos.yt_privacidad)) return NextResponse.json({ error: 'Privacidad de YouTube no válida' }, { status: 400 });
      cambio.yt_privacidad = campos.yt_privacidad;
    }
  }
  const { data, error } = await db().from('publicaciones').update(cambio).eq('id', id).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
