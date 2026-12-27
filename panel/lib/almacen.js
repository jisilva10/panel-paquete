// El almacén de videos y portadas: Cloudflare R2 (desde el 27/12/2026; antes Vercel Blob, que se pausó por pasarse
// de los 10 GB gratis de descarga). R2 no cobra la descarga: Instagram, TikTok y YouTube pueden bajarse cada video
// las veces que quieran. Gratis hasta 10 GB guardados al mes; limpiar() de publicar.js lo mantiene en unos cientos de MB.
// Se firma a mano (AWS Signature V4 en la dirección) para no sumar librerías. Las llaves viven solo en Vercel:
// la PC pide al panel una dirección firmada (/api/subida) y sube ahí con un PUT.
import crypto from 'node:crypto';
import { del as delBlob } from '@vercel/blob';

const env = (k) => (process.env[k] || '').trim();
const cuenta = () => env('R2_ACCOUNT_ID');
const balde = () => env('R2_BUCKET');
export const urlPublica = () => env('R2_PUBLIC_URL').replace(/\/$/, '');
const host = () => `${cuenta()}.r2.cloudflarestorage.com`;

export function listo() {
  return Boolean(cuenta() && balde() && urlPublica() && env('R2_ACCESS_KEY_ID') && env('R2_SECRET_ACCESS_KEY'));
}

const rfc3986 = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');
const hmac = (k, s) => crypto.createHmac('sha256', k).update(s).digest();

// Dirección firmada para un PUT o un DELETE sobre una clave del balde (vale `segundos`).
export function firmar(metodo, clave, segundos = 3600, ahora = new Date(), extra = {}) {
  if (!listo()) throw new Error('Falta configurar el almacén (R2_* en Vercel)');
  const fecha = ahora.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); // AAAAMMDDTHHMMSSZ
  const dia = fecha.slice(0, 8);
  const alcance = `${dia}/auto/s3/aws4_request`;
  const ruta = `/${balde()}/${clave.split('/').map(rfc3986).join('/')}`;
  const q = {
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${env('R2_ACCESS_KEY_ID')}/${alcance}`,
    'X-Amz-Date': fecha,
    'X-Amz-Expires': String(segundos),
    'X-Amz-SignedHeaders': 'host',
    ...extra,
  };
  const consulta = Object.keys(q).sort().map((k) => `${rfc3986(k)}=${rfc3986(q[k])}`).join('&');
  const canonica = [metodo, ruta, consulta, `host:${host()}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const aFirmar = ['AWS4-HMAC-SHA256', fecha, alcance, sha256(canonica)].join('\n');
  let k = hmac(`AWS4${env('R2_SECRET_ACCESS_KEY')}`, dia);
  for (const p of ['auto', 's3', 'aws4_request']) k = hmac(k, p);
  const firma = crypto.createHmac('sha256', k).update(aFirmar).digest('hex');
  return `https://${host()}${ruta}?${consulta}&X-Amz-Signature=${firma}`;
}

// Clave limpia y única: videos/097-La-ciudad-que-aparecio-a1b2c3d4.mp4
export function claveNueva(carpeta, nombre) {
  const limpio = String(nombre || 'archivo').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.\-]+/g, '-').replace(/-+/g, '-').slice(-120);
  const punto = limpio.lastIndexOf('.');
  const base = punto > 0 ? limpio.slice(0, punto) : limpio;
  const ext = punto > 0 ? limpio.slice(punto) : '';
  return `${carpeta}/${base}-${crypto.randomBytes(4).toString('hex')}${ext}`;
}

// Lo que pide /api/subida: dónde subir (PUT, 1 h) y la dirección pública que queda.
export function paraSubir(carpeta, nombre) {
  const clave = claveNueva(carpeta, nombre);
  return { subir: firmar('PUT', clave), url: `${urlPublica()}/${clave}` };
}

// Borra direcciones del almacén. Las de R2 se borran de verdad; si una falla, lanza (limpiar() lo reintenta).
// Las viejas de Vercel Blob se intentan una vez y, si el almacén sigue pausado, se dan por perdidas: no estorban.
export async function borrar(urls) {
  const lista = (Array.isArray(urls) ? urls : [urls]).filter(Boolean);
  const r2 = lista.filter((u) => urlPublica() && u.startsWith(`${urlPublica()}/`));
  const viejas = lista.filter((u) => /\.blob\.vercel-storage\.com\//.test(u));
  for (const u of r2) {
    const clave = decodeURIComponent(u.slice(urlPublica().length + 1).split('?')[0]);
    const r = await fetch(firmar('DELETE', clave, 300), { method: 'DELETE' });
    if (![200, 204, 404].includes(r.status)) throw new Error(`R2 no borró ${clave} (${r.status})`);
  }
  if (viejas.length) await delBlob(viejas).catch(() => {});
}
