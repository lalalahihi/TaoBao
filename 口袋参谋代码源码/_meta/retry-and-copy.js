// Retry 3 failed components + copy source/* from local extension folder
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.resolve(__dirname, '..');
const EXT_ROOT = path.resolve(ROOT, '..', '口袋参谋');
const CDN = 'https://cdn-v3.koudai89.com/v2_build';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const REFERER = 'https://item.taobao.com/';

const retryList = [
  'components/app_v3.js',
  'components/app_sycm.js',
  'components/index_v3.js',
];

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function fetchOne(p) {
  return new Promise((resolve) => {
    const url = `${CDN}/${p}?v=${Date.now()}`;
    https.get(url, {
      headers: { 'User-Agent': UA, 'Referer': REFERER, 'Accept': '*/*' },
      timeout: 30000,
    }, (res) => {
      if (res.statusCode !== 200) { res.resume(); resolve({ p, ok: false, status: res.statusCode }); return; }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        const out = path.join(ROOT, p);
        fs.mkdirSync(path.dirname(out), { recursive: true });
        fs.writeFileSync(out, buf);
        resolve({ p, ok: true, size: buf.length });
      });
    }).on('error', e => resolve({ p, ok: false, status: e.message }));
  });
}

async function main() {
  // 1. Retry components serially with delays
  console.log('--- Retrying failed components ---');
  for (const p of retryList) {
    let r;
    for (let attempt = 1; attempt <= 4; attempt++) {
      await sleep(attempt * 1500);
      r = await fetchOne(p);
      if (r.ok) break;
      console.log(`  attempt ${attempt} failed (${r.status}) for ${p}`);
    }
    console.log(r.ok ? `  OK  ${(r.size/1024).toFixed(1)}KB  ${p}` : `  FAIL ${p}`);
  }

  // 2. Copy source/* from local extension
  console.log('\n--- Copying source/* from local extension ---');
  const files = fs.readFileSync(path.join(__dirname, 'files.txt'), 'utf8')
    .split('\n').map(s => s.trim()).filter(s => s.startsWith('source/'));
  let copied = 0, missed = 0;
  for (const rel of files) {
    const src = path.join(EXT_ROOT, rel);
    const dst = path.join(ROOT, rel);
    if (!fs.existsSync(src)) {
      console.log(`  MISS ${rel}`);
      missed++;
      continue;
    }
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    const sz = fs.statSync(dst).size;
    console.log(`  COPY ${(sz/1024).toFixed(1).padStart(8)}KB  ${rel}`);
    copied++;
  }
  console.log(`\nCopied: ${copied}, Missing: ${missed}`);
}

main();
