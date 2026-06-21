const fs = require('fs');
const path = require('path');
const root = process.argv[2];
const original = path.join(root, 'original');
const deob = path.join(root, 'deobfuscated');
fs.mkdirSync(deob, { recursive: true });
function decodeUnicodeEscapes(text) {
  return text.replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
}
function foldReverseStrings(text) {
  let out = text;
  const re1 = /(['"])([^'"\\]{1,200})\1\.split\(\s*(['"])\3\s*\)\.reverse\(\s*\)\.join\(\s*(['"])\4\s*\)/g;
  out = out.replace(re1, (_, q, s) => JSON.stringify([...s].reverse().join('')));
  const re2 = /(['"])([^'"\\]{1,200})\1\s*\.split\(\s*(['"])\3\s*\)\s*\.reverse\(\s*\)\s*\.join\(\s*(['"])\4\s*\)/g;
  out = out.replace(re2, (_, q, s) => JSON.stringify([...s].reverse().join('')));
  return out;
}
function foldXor(text) {
  let out = text;
  for (let i = 0; i < 8; i++) {
    out = out.replace(/\((\d+)\s*\^\s*(\d+)\)/g, (_, a, b) => String((Number(a) ^ Number(b)) >>> 0));
  }
  return out;
}
function roughBeautify(text) {
  return text
    .replace(/;/g, ';\n')
    .replace(/\{/g, '{\n')
    .replace(/\}/g, '\n}\n')
    .replace(/,(?=(?:[^'"]|'[^']*'|"[^"]*")*$)/g, ', ')
    .replace(/\n{3,}/g, '\n\n');
}
function extractStrings(text) {
  const set = new Set();
  const re = /(['"])((?:\\.|(?!\1).){2,160})\1/g;
  let m;
  while ((m = re.exec(text))) {
    const s = m[2];
    if (/淘宝|天猫|拼多多|京东|抖音|sku|SKU|publish|upload|cookie|token|proxy|iframe|custom_|Json|goods|item|image|pic|sell|tmall|taobao|pdd|jd|douyin/i.test(s)) {
      set.add(s);
    }
  }
  return [...set].sort();
}
const targets = [
  ['source/iframeHandler.js', 'iframeHandler.deobfuscated.js'],
  ['script/service_worker_new.js', 'service_worker_new.deobfuscated.js'],
  ['script/content_script_loader_v3.js', 'content_script_loader_v3.deobfuscated.js'],
  ['script/interceptor/injected.js', 'interceptor_injected.deobfuscated.js'],
  ['source/pageHooks.js', 'pageHooks.readable.js']
];
const report = [];
for (const [rel, name] of targets) {
  const src = path.join(original, rel);
  if (!fs.existsSync(src)) continue;
  let text = fs.readFileSync(src, 'utf8');
  let transformed = foldXor(foldReverseStrings(decodeUnicodeEscapes(text)));
  const strings = extractStrings(transformed);
  fs.writeFileSync(path.join(deob, name), roughBeautify(transformed), 'utf8');
  fs.writeFileSync(path.join(deob, name + '.strings.txt'), strings.join('\n'), 'utf8');
  report.push({ file: rel, output: name, originalBytes: Buffer.byteLength(text), strings: strings.length });
}
fs.writeFileSync(path.join(root, 'analysis', 'deobfuscation_report.json'), JSON.stringify(report, null, 2), 'utf8');
console.log(JSON.stringify(report, null, 2));
