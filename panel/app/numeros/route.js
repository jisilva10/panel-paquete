import { NextResponse } from 'next/server';
import { resumen } from '../../lib/resumen';
export const dynamic = 'force-dynamic';

const n = (v) => (v == null || !Number.isFinite(Number(v)) ? null : Math.round(Number(v)));
const red = (d) => ({
  seguidores: n(d?.seguidores?.hoy),
  seguidoresAntes: n(d?.seguidores?.antes),
  vistas: d?.datoVistas === false ? null : n(d?.semana),
  vistasAntes: n(d?.semanaAntes),
  likes: d?.datoLikes === false ? null : n(d?.likes),
  likesAntes: n(d?.likesAntes),
  serie: (d?.seguidores?.serie || []).slice(-14).map((s) => n(s.v)),
});

export async function GET() {
  const cab = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' };
  try {
    const { redes } = await resumen();
    return NextResponse.json({ tiktok: red(redes.tiktok), instagram: red(redes.instagram), youtube: red(redes.youtube) }, { headers: cab });
  } catch {
    return NextResponse.json({ tiktok: red(), instagram: red(), youtube: red() }, { status: 503, headers: { ...cab, 'Cache-Control': 'no-store' } });
  }
}
