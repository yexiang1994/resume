import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outputDir = join(root, "docs");
const docsAiDir = join(outputDir, "ai");
const preservedAiDir = join(root, ".agent", ".preserved-docs-ai");
const variants = [
  { key: "flutter", slug: "flutter-yx", title: "叶翔 | Flutter 跨平台开发工程师" },
  { key: "csharp", slug: "c-yx", title: "叶翔 | C# / WPF 上位机开发工程师" },
];

await rm(preservedAiDir, { recursive: true, force: true });
if (existsSync(docsAiDir)) {
  await mkdir(dirname(preservedAiDir), { recursive: true });
  await cp(docsAiDir, preservedAiDir, { recursive: true });
}

const baseHtml = await readFile(join(root, "index.html"), "utf8");
await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

await writeFile(join(outputDir, "index.html"), baseHtml);

for (const entry of ["src", "img"]) {
  await cp(join(root, entry), join(outputDir, entry), { recursive: true });
}

for (const variant of variants) {
  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${variant.title}</title>`)
    .replace('href="./src/styles.css"', 'href="../src/styles.css"')
    .replace('src="./src/resume-data.js"', 'src="../src/resume-data.js"')
    .replace('src="./src/app.js"', 'src="../src/app.js"')
    .replace(
      '<script src="../src/resume-data.js"></script>',
      `<script>window.__RESUME_KEY__ = "${variant.key}"; window.__ASSET_BASE__ = "../";</script>\n    <script src="../src/resume-data.js"></script>`,
    );
  const variantDir = join(outputDir, variant.slug);
  await mkdir(variantDir, { recursive: true });
  await writeFile(join(variantDir, "index.html"), html);
}

if (existsSync(preservedAiDir)) {
  await mkdir(docsAiDir, { recursive: true });
  await cp(preservedAiDir, docsAiDir, { recursive: true });
  await rm(preservedAiDir, { recursive: true, force: true });
}

await writeFile(join(outputDir, ".nojekyll"), "");

console.log(`Static files generated in ${outputDir}`);
