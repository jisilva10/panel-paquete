import { NextResponse } from 'next/server';
import { autorizado } from '../../../lib/sesion';
import { paraSubir } from '../../../lib/almacen';

export const dynamic = 'force-dynamic';

// Da una dirección firmada para subir un archivo directo al almacén (Cloudflare R2), sin pasar por la función
// (que tiene límite de 4,5 MB). La usan el navegador («Subir a mano») y la PC (npm run programar).
// Pide { nombre, tipo }: tipo «video» (MP4/MOV) o «portada» (JPG). Devuelve { subir, url }: PUT a «subir», queda en «url».
export async function POST(req) {
  if (!(await autorizado(req))) return NextResponse.json({ error: 'Sin sesión' }, { status: 401 });
  const { nombre, tipo } = await req.json().catch(() => ({}));
  const carpeta = { video: 'videos', portada: 'portadas' }[tipo];
  if (!carpeta) return NextResponse.json({ error: 'tipo tiene que ser «video» o «portada»' }, { status: 400 });
  if (tipo === 'video' && !/\.(mp4|mov)$/i.test(nombre || '')) return NextResponse.json({ error: 'Tiene que ser un MP4' }, { status: 400 });
  try {
    return NextResponse.json(paraSubir(carpeta, nombre));
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
