/**
 * Zet de uitlegvideo's van KNM in Storage: per onderdeel een mp4 en een poster.
 *
 *   node scripts/knm-content/upload-leren-videos.mjs <map> v1 --production
 *
 * `<map>` bevat `<thema>-<onderdeel>.mp4` en `.webp`. Zonder `--production` gaat het naar de
 * lokale stack. Wat er al staat met dezelfde grootte, wordt overgeslagen; een andere grootte onder
 * dezelfde versie is een fout, want de browser bewaart deze bestanden een jaar.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadEnv } from '../a2-content/lib.mjs';

const BUCKET = 'leren-video';
const TYPES = { mp4: 'video/mp4', webp: 'image/webp' };

const [dir, version] = process.argv.slice(2).filter(a => !a.startsWith('--'));
if (!dir || !/^v\d+$/.test(version ?? '')) throw new Error('Gebruik: upload-leren-videos.mjs <map> v1 [--production]');

const env = loadEnv({ production: process.argv.includes('--production') });
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.SUPABASE_SERVICE_KEY;
if (!url || !key) throw new Error('NEXT_PUBLIC_SUPABASE_URL en SUPABASE_SERVICE_KEY ontbreken');
const auth = { apikey: key, Authorization: `Bearer ${key}` };

const made = await fetch(`${url}/storage/v1/bucket`, {
  method: 'POST',
  headers: { ...auth, 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true, allowed_mime_types: Object.values(TYPES) }),
});
if (!made.ok) {
  const body = await made.text();
  if (!/already exists|Duplicate/i.test(body)) throw new Error(`bucket: ${made.status} ${body.slice(0, 200)}`);
}

const files = readdirSync(dir).filter(f => /^\d-[a-z-]+\.(mp4|webp)$/.test(f)).sort();
const queue = [...files];
let uploaded = 0;
let skipped = 0;

async function worker() {
  for (let name = queue.shift(); name; name = queue.shift()) {
    const path = `knm/${version}/${name}`;
    const buf = readFileSync(join(dir, name));
    const head = await fetch(`${url}/storage/v1/object/public/${BUCKET}/${path}`, { method: 'HEAD' });
    if (head.ok) {
      if (Number(head.headers.get('content-length')) !== buf.length) throw new Error(`${path} staat er al, met een andere grootte: gebruik een nieuwe versie`);
      skipped++;
      continue;
    }
    const res = await fetch(`${url}/storage/v1/object/${BUCKET}/${path}`, {
      method: 'POST',
      headers: { ...auth, 'Content-Type': TYPES[name.split('.').pop()], 'cache-control': 'max-age=31536000' },
      body: buf,
    });
    if (!res.ok) throw new Error(`${path}: ${res.status} ${(await res.text()).slice(0, 200)}`);
    uploaded++;
    console.log(path, buf.length);
  }
}
await Promise.all([worker(), worker(), worker()]);
console.log(`${files.length} bestanden: ${uploaded} geüpload, ${skipped} stonden er al`);
