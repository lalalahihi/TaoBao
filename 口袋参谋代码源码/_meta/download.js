// Concurrency-limited downloader for cdn-v3.koudai89.com/v2_build/*
// Usage: node _meta/download.js
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.resolve(__dirname, '..');
const CDN = 'https://cdn-v3.koudai89.com/v2_build';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const REFERER = 'https://item.taobao.com/';
const CONCURRENCY = 8;

const files = fs.readFileSync(path.join(__dirname, 'files.txt'), 'utf8')
  .split('\n').map(s => s.trim()).filter(Boolean);

function fetchOne(p) {
  return new Promise((resolve) => {
    const url = `${CDN}/${p}?v=${Date.now()}`;
    const req = https.get(url, {
      headers: {
        'User-Agent': UA,
        'Referer': REFERER,
        'Accept': '*/*',
      },
      timeout: 30000,
    }, (res) => {
      if (res.statusCode !== 200) {
        res.resume();
        resolve({ p, ok: false, status: res.statusCode });
        return;
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        const out = path.join(ROOT, p);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, buf);
        resolve({ p, ok: true, status: res.statusCode, size: buf.length });
      });
    });
    req.on('timeout', () => { req.destroy(); resolve({ p, ok: false, status: 'timeout' }); });
    req.on('error', (e) => resolve({ p, ok: false, status: e.message }));
  });
}

async function main() {
  const results = [];
  let i = 0;
  async function worker(id) {
    while (i < files.length) {
      const idx = i++;
      const p = files[idx];
      const t0 = Date.now();
      const r = await fetchOne(p);
      const dt = Date.now() - t0;
      const sizeKB = r.size ? (r.size / 1024).toFixed(1) + 'KB' : '-';
      const status = r.ok ? 'OK' : 'FAIL:' + r.status;
      console.log(`[${String(idx + 1).padStart(2, '0')}/${files.length}] ${status.padEnd(10)} ${dt}ms ${sizeKB.padStart(8)}  ${p}`);
      results.push(r);
    }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, (_, k) => worker(k)));
  const ok = results.filter(r => r.ok).length;
  const fail = results.filter(r => !r.ok);
  console.log(`\nDone: ${ok}/${files.length} ok, ${fail.length} failed.`);
  if (fail.length) {
    console.log('Failures:');
    fail.forEach(r => console.log(' -', r.status, r.p));
  }
  fs.writeFileSync(path.join(__dirname, 'download-result.json'), JSON.stringify(results, null, 2));
}

main();
