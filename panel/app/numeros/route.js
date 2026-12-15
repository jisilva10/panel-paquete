import { NextResponse } from 'next/server';
import { resumen } from '../../lib/resumen';

export const dynamic = 'force-dynamic';

// Para el widget del iPhone «¿En serio? Panel»: público y sin login, así que SOLO da
// los totales de los últimos 7 días por red (los mismos de «Últimos 7 días» del inicio).
// Nunca se suman las redes. null = esa red no tiene dato.
export async function GET() {
  const cab = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' };
  try {
    const { redes } = await resumen();
    const red = (d) => ({
      vistas: d?.datoVistas ? Math.round(Number(d.semana) || 0) : null,
      likes: d?.datoLikes ? Math.round(Number(d.likes) || 0) : null,
    });
    return NextResponse.json({ tiktok: red(redes.tiktok), instagram: red(redes.instagram), youtube: red(redes.youtube) }, { headers: cab });
  } catch {
    const nada = { vistas: null, likes: null };
    return NextResponse.json({ tiktok: nada, instagram: nada, youtube: nada }, { status: 503, headers: { ...cab, 'Cache-Control': 'no-store' } });
  }
}
