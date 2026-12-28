// Lo corre el disparador cuando una función está lista: revisa el MP4, lo sube al almacén y lo deja en la cola.
//   npm run programar -- --carpeta "../2 Funciones/001. La guerra de los emus" --hora "2026-11-28 11:30"
//   (o a mano: --video <mp4> --pieza "001. Título" --texto-archivo texto.txt --portada <jpg> --etiquetas <json>)
//   opciones: --portada portada.jpg  --etiquetas etiquetas.json  --texto "…"  --solo instagram|tiktok|youtube
//             --probar (revisa sin subir)  --cola (muestra la cola)  --sin-comprimir (sube el MP4 tal cual)
//             --reemplazar (la pieza ya está en el panel, p. ej. con error: sube el video de nuevo, le pone la hora nueva
//                           y vuelve a intentar las redes donde no salió; lo que ya salió no se toca)
// El almacén es Cloudflare R2 (desde el 27/12/2026). La PC no tiene sus llaves: pide al panel una dirección firmada
// (/api/subida) y sube ahí con un PUT.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { panel, PANEL } from './panel.mjs';

// Sube un archivo al almacén con la dirección firmada que da el panel. Devuelve la dirección pública.
async function alAlmacen(archivo, nombre, tipo, contentType) {
  const { subir, url } = await panel('/api/subida', { method: 'POST', body: { nombre, tipo } });
  const cuerpo = fs.readFileSync(archivo);
  let r;
  for (let intento = 0; intento < 3; intento++) {
    r = await fetch(subir, { method: 'PUT', headers: { 'Content-Type': contentType, 'Content-Length': String(cuerpo.length) }, body: cuerpo }).catch((e) => ({ status: 0, e }));
    if (r.status >= 200 && r.status < 300) return url;
    if (r.status && r.status < 500) break;
    await new Promise((ok) => setTimeout(ok, 3000 * (intento + 1)));
  }
  throw new Error(`El almacén no aceptó ${path.basename(archivo)} (${r.status || r.e?.message})`);
}
const args = Object.fromEntries(process.argv.slice(2).reduce((a, x, i, all) => {
  if (x.startsWith('--')) a.push([x.slice(2), all[i + 1] && !all[i + 1].startsWith('--') ? all[i + 1] : true]);
  return a;
}, []));
// --carpeta "2 Funciones/NNN. Título": el nombre en el panel ES el nombre de la carpeta (nunca se escribe a mano),
// y de ahí salen el video (salida/video.mp4), la portada, las etiquetas y el texto.
if (args.carpeta) {
  const c = path.resolve(args.carpeta);
  args.pieza = path.basename(c);
  const si = (f) => (fs.existsSync(path.join(c, f)) ? path.join(c, f) : undefined);
  args.video ??= si('salida/video.mp4');
  args.portada ??= si('portada.jpg');
  args.etiquetas ??= si('etiquetas.json');
  args['texto-archivo'] ??= si('texto.txt');
  // Desde el 21/12/2026 todo sale en el formato «corte» (JIS: «desde ahora que todos salgan así»): un solo mundo y la cámara que no corta.
  // Se mira la plantilla de la película (antes de limpiar.py, que la borra). Si es de otro estilo, no se programa.
  const pel = si('plantilla.html');
  if (pel) {
    const s = fs.readFileSync(pel, 'utf8');
    if (!/const CAMS\s*=/.test(s) || !/function camara\(/.test(s)) { console.error('✗ Este video no está en el formato «corte» (.motor/base/plantilla.html): rehazlo con esa plantilla antes de programar'); process.exit(1); }
  }
}
// La serie y la prueba de ganchos (JIS, desde el 01/01/2027): .motor/pruebas.py dice si el video cumple.
if (args.carpeta) {
  const raiz = path.resolve(import.meta.dirname, '..', '..');
  const py = [path.join(raiz, '.motor', 'venv', 'Scripts', 'python.exe'), path.join(raiz, '.motor', 'venv', 'bin', 'python')].find((p) => fs.existsSync(p)) || 'python';
  const r = spawnSync(py, [path.join(raiz, '.motor', 'pruebas.py'), '--revisar', path.resolve(args.carpeta)], { encoding: 'utf8' });
  if (r.status !== 0) { console.error(`${r.stdout || ''}${r.stderr || ''}${r.error?.message || ''}`.trim() + '\n✗ No cumple las pruebas de enero (.motor/pruebas.py): arréglalo antes de programar'); process.exit(1); }
}
const enEcuador = (iso) => new Intl.DateTimeFormat('es-EC', { timeZone: 'America/Guayaquil', weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(iso));

if (args.cola) {
  const data = await panel('/api/publicaciones');
  for (const p of data.reverse()) console.log(`${enEcuador(p.programada_para).padEnd(32)} ${p.pieza.padEnd(44)} IG ${p.ig_estado} · TT ${p.tt_estado} · YT ${p.yt_estado}`);
  process.exit(0);
}

const fallas = [];
const video = args.video && path.resolve(args.video);
if (!video || !fs.existsSync(video)) fallas.push('No encuentro el video (--video)');
if (!args.pieza) fallas.push('Falta --pieza');
if (!/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}$/.test(args.hora || '')) fallas.push('Falta --hora "AAAA-MM-DD HH:MM" (hora de Ecuador)');
const texto = args['texto-archivo'] ? fs.readFileSync(args['texto-archivo'], 'utf8').trim() : (args.texto || '');
if (fallas.length) { console.error('✗ ' + fallas.join('\n✗ ')); process.exit(1); }

// ── Revisión del MP4 (puede pesar bien y estar roto o en HDR) ──
const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', video]).toString());
const v = info.streams.find((s) => s.codec_type === 'video');
const a = info.streams.find((s) => s.codec_type === 'audio');
const duracion = Number(info.format.duration);
const bytes = fs.statSync(video).size;
const avisos = [];
if (!v) fallas.push('El archivo no tiene video');
else {
  if (!['h264', 'hevc'].includes(v.codec_name)) fallas.push(`Códec ${v.codec_name}: Instagram pide H.264 o HEVC`);
  if (['smpte2084', 'arib-std-b67'].includes(v.color_transfer)) fallas.push('Está en HDR: hay que pasarlo a SDR antes');
  if (v.width > v.height === true) avisos.push(`Es horizontal (${v.width}×${v.height})`);
  const fps = eval(v.avg_frame_rate);
  if (fps < 23 || fps > 60) fallas.push(`${fps.toFixed(1)} fps: TikTok pide entre 23 y 60`);
}
if (!a) avisos.push('No tiene audio');
if (duracion < 3 || duracion > 900) fallas.push(`Dura ${duracion.toFixed(1)} s: Instagram pide entre 3 s y 15 min`);
if (bytes > 300 * 1048576) fallas.push(`Pesa ${(bytes / 1048576).toFixed(0)} MB: Instagram acepta hasta 300 MB`);

const cuando = new Date(`${args.hora.replace(' ', 'T')}:00-05:00`);
const h = Number(args.hora.slice(11, 13));
if (h < 7) avisos.push(`Sale a las ${args.hora.slice(11)} DE LA MADRUGADA`);
if (cuando < new Date()) avisos.push('Esa hora ya pasó: sale en los próximos 5 minutos');
if (!texto) avisos.push('Va sin texto');
const etiquetas = args.etiquetas ? JSON.parse(fs.readFileSync(args.etiquetas, 'utf8')) : {};
// Sin --solo mandan las «redes» de etiquetas.json: los videos 4 y 5 del día van solo a Instagram y YouTube (JIS, 28/12/2026).
const solo = args.solo || etiquetas.redes;
const redes = solo ? String(solo).split(',') : ['instagram', 'tiktok', 'youtube'];
const portada = args.portada && path.resolve(args.portada);
if (portada && !fs.existsSync(portada)) fallas.push('No encuentro la portada (--portada)');

console.log(`Pieza   ${args.pieza}\nSale    ${enEcuador(cuando)} (Ecuador)\nRedes   ${redes.join(' + ')}\nVideo   ${path.basename(video)} · ${(bytes / 1048576).toFixed(0)} MB · ${duracion.toFixed(1)} s · ${v?.width}×${v?.height} ${v?.codec_name}\nTexto   ${texto ? texto.split('\n')[0].slice(0, 70) + (texto.length > 70 ? '…' : '') : '—'}`);
for (const x of avisos) console.log(`⚠ ${x}`);
if (fallas.length) { console.error('✗ ' + fallas.join('\n✗ ')); process.exit(1); }
if (args.probar) { console.log('✓ Revisado. No se subió nada (--probar).'); process.exit(0); }

// --reemplazar: la pieza tiene que existir ya en el panel.
let existente = null;
if (args.reemplazar) {
  existente = (await panel(`/api/publicaciones?pieza=${encodeURIComponent(args.pieza)}`))[0];
  if (!existente) { console.error(`✗ «${args.pieza}» no está en el panel: prográmalo sin --reemplazar`); process.exit(1); }
  console.log(`Reemplaza  el video de «${existente.pieza}» (${existente.estado} · IG ${existente.ig_estado} · TT ${existente.tt_estado} · YT ${existente.yt_estado})`);
}
// La misma hora no se repite entre piezas.
const otras = (await panel('/api/publicaciones')).filter((o) => ['programada', 'en_curso'].includes(o.estado));
for (const o of otras) {
  if (o.pieza === args.pieza) { if (existente) continue; console.error(`✗ «${o.pieza}» ya está en la cola`); process.exit(1); }
  if (new Date(o.programada_para).toISOString().slice(11, 16) === cuando.toISOString().slice(11, 16)) console.log(`⚠ «${o.pieza}» también sale a esa hora otro día`);
}

// ── Versión liviana para el almacén (JIS, 14/12/2026) ──
// Se pensó para Vercel Blob, que cobraba la descarga; con R2 la descarga es gratis, pero subir menos sigue ayudando
// (TikTok y YouTube los pasa el panel por trozos). El render sale a ~6 Mbps; las tres redes lo vuelven a comprimir a menos que eso. A CRF 21 con tope de 4 Mbps pesa
// ~55 % menos y se ve igual (SSIM 0,996 con el 065). El video.mp4 de la carpeta no se toca.
let subir = video, bytesSubir = bytes;
const tasa = (bytes * 8) / duracion;
if (!args['sin-comprimir'] && v.codec_name === 'h264' && tasa > 4.5e6) {
  const liviano = path.join(os.tmpdir(), `enserio-liviano-${process.pid}.mp4`);
  process.stdout.write(`Comprimiendo (${(tasa / 1e6).toFixed(1)} Mbps)… `);
  try {
    execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-i', video, '-map', '0:v:0', '-map', '0:a?', '-c:v', 'libx264', '-preset', 'slow', '-crf', '21',
      '-maxrate', '4M', '-bufsize', '8M', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', String(v.avg_frame_rate), '-c:a', 'copy', '-movflags', '+faststart', liviano], { stdio: ['ignore', 'ignore', 'pipe'] });
    // Sano de principio a fin y del mismo largo (el 003 salió cortado en TikTok): si no, se sube el original.
    const chequeo = spawnSync('ffmpeg', ['-nostdin', '-v', 'error', '-i', liviano, '-f', 'null', '-']);
    const errores = chequeo.status !== 0 || String(chequeo.stderr).trim();
    const largo = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', liviano]).toString());
    const peso = fs.statSync(liviano).size;
    if (!errores && Math.abs(largo - duracion) < 0.3 && peso < bytes * 0.9) {
      subir = liviano; bytesSubir = peso;
      console.log(`${(bytes / 1048576).toFixed(0)} → ${(peso / 1048576).toFixed(0)} MB`);
    } else console.log('no sirvió, va el original');
  } catch (e) { console.log(`no se pudo (${String(e.message).split('\n')[0]}), va el original`); }
}

// En el almacén va con el nombre de la pieza (el video.mp4 de cada carpeta se llama igual).
const nombre = `${args.pieza}.mp4`;
process.stdout.write('Subiendo… ');
let videoUrl, portadaUrl = null;
try {
  videoUrl = await alAlmacen(subir, nombre, 'video', 'video/mp4');
  if (portada) portadaUrl = await alAlmacen(portada, `${args.pieza}.jpg`, 'portada', 'image/jpeg');
} catch (e) { console.error(`\n✗ ${e.message} (panel: ${PANEL})`); process.exit(1); }
finally { if (subir !== video) fs.rmSync(subir, { force: true }); }
console.log('listo');
let data;
try {
  if (existente) {
    data = await panel('/api/publicaciones', { method: 'PATCH', body: {
      id: existente.id, accion: 'nuevo_video', video_url: videoUrl, video_bytes: bytesSubir, portada_url: portadaUrl,
      programada_para: cuando.toISOString(), duracion: Math.round(duracion * 100) / 100,
    } });
  } else data = await panel('/api/publicaciones', { method: 'POST', body: {
    pieza: args.pieza, texto, programada_para: cuando.toISOString(), redes, video_url: videoUrl, video_bytes: bytesSubir,
    duracion: Math.round(duracion * 100) / 100, portada_url: portadaUrl, etiquetas,
  } });
} catch (e) { console.error('✗ ' + e.message); process.exit(1); }
console.log(`✓ En la cola: «${data.pieza}» sale el ${enEcuador(data.programada_para)}.`);
