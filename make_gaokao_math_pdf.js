const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const out = path.resolve("2024新高考一卷数学真题_整理");
fs.mkdirSync(out, { recursive: true });

const imageUrls = [
  "https://p1.gk100.com/article/20250527/a6291d03bf5ec5f6.png",
  "https://p1.gk100.com/article/20250527/61cdb431e95b0e64.png",
  "https://p1.gk100.com/article/20250527/7a7b1785466d0bc5.png",
  "https://p1.gk100.com/article/20250527/ed3009e7b825e531.png",
  "https://p1.gk100.com/article/20250527/ca811ef8c5b6f2fc.png",
];

const sourceUrl = "https://www.gk100.com/read_27523798.htm";
const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

function fileUrl(filePath) {
  return "file:///" + filePath.replace(/\\/g, "/").replace(/ /g, "%20");
}

async function main() {
  const files = [];
  for (let i = 0; i < imageUrls.length; i += 1) {
    const response = await fetch(imageUrls[i]);
    if (!response.ok) {
      throw new Error(`Failed to download ${imageUrls[i]}: ${response.status}`);
    }
    const bytes = Buffer.from(await response.arrayBuffer());
    const file = path.join(out, `${String(i + 1).padStart(2, "0")}.png`);
    fs.writeFileSync(file, bytes);
    files.push(file);
    console.log(`saved ${file}`);
  }

  const pages = files
    .map(
      (file, index) => `
        <section class="page">
          <img src="${fileUrl(file)}" alt="第${index + 1}页">
        </section>`
    )
    .join("\n");

  const html = `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>2024新高考一卷数学真题</title>
  <style>
    @page { size: A4; margin: 12mm; }
    body { margin: 0; background: white; font-family: Arial, "Microsoft YaHei", sans-serif; }
    .cover {
      break-after: page;
      min-height: 260mm;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      text-align: center;
    }
    .cover h1 { font-size: 26px; margin: 0 0 12px; font-weight: 700; }
    .cover p { font-size: 12px; color: #555; margin: 4px 0; }
    .page {
      break-after: page;
      display: flex;
      align-items: flex-start;
      justify-content: center;
      min-height: 273mm;
    }
    .page img {
      display: block;
      max-width: 100%;
      max-height: 273mm;
      object-fit: contain;
    }
  </style>
</head>
<body>
  <div class="cover">
    <h1>2024新高考一卷数学真题</h1>
    <p>整理自高考100页面图片，仅含真题部分。</p>
    <p>来源：${sourceUrl}</p>
  </div>
  ${pages}
</body>
</html>`;

  const htmlPath = path.join(out, "2024新高考一卷数学真题_整理.html");
  const pdfPath = path.join(out, "2024新高考一卷数学真题_整理.pdf");
  fs.writeFileSync(htmlPath, html, "utf8");
  console.log(`html ${htmlPath}`);

  const result = spawnSync(
    edge,
    [
      "--headless=new",
      "--disable-gpu",
      "--allow-file-access-from-files",
      `--print-to-pdf=${pdfPath}`,
      htmlPath,
    ],
    { encoding: "utf8" }
  );

  if (result.status !== 0) {
    throw new Error(`Edge failed: ${result.stderr || result.stdout}`);
  }
  console.log(`pdf ${pdfPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
