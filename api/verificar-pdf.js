const ALLOWED = /^(?:[a-z0-9-]+\.)*archive\.org$/i;
async function inspect(id, file) {
  let url = new URL('https://archive.org/download/' + encodeURIComponent(id) + '/' + file.split('/').map(encodeURIComponent).join('/'));
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    for (let redirects = 0; redirects < 5; redirects++) {
      if (url.protocol !== 'https:' || !ALLOWED.test(url.hostname) || url.port) return false;
      const r = await fetch(url, { redirect: 'manual', signal: controller.signal, headers: { Range: 'bytes=0-4', Accept: 'application/pdf' } });
      if ([301,302,303,307,308].includes(r.status)) {
        const location = r.headers.get('location'); if (!location) return false;
        url = new URL(location, url); await r.body?.cancel(); continue;
      }
      if (!r.ok || !r.body) return false;
      const reader = r.body.getReader(); let total = 0; const pieces = [];
      while (total < 5) { const chunk = await reader.read(); if (chunk.done) break; pieces.push(chunk.value); total += chunk.value.length; }
      await reader.cancel();
      const bytes = new Uint8Array(total); let offset = 0;
      for (const part of pieces) { bytes.set(part, offset); offset += part.length; }
      return new TextDecoder().decode(bytes.slice(0,5)) === '%PDF-';
    }
    return false;
  } catch { return false; } finally { clearTimeout(timer); }
}
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error:'Método não permitido' });
  const id = req.query.id, file = req.query.file;
  if (typeof id !== 'string' || !/^[A-Za-z0-9_.-]{1,120}$/.test(id) || typeof file !== 'string' || file.length > 200 || !/^[^\\\\?#%\x00-\x1f]+\.pdf$/i.test(file) || file.split('/').some(x => !x || x === '.' || x === '..')) return res.status(400).json({ error:'Arquivo inválido' });
  const valid = await inspect(id, file);
  res.setHeader('Cache-Control', valid ? 'public, s-maxage=3600, stale-while-revalidate=3600' : 'no-store');
  return res.status(200).json({ valid });
}
