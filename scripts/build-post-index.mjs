import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const root = path.resolve(process.cwd());
const postsDir = path.join(root, "content", "posts");
const outFile = path.join(postsDir, "index.json");

function byDateDesc(a, b) {
  return (b.date || "").localeCompare(a.date || "");
}

function normalizeDate(value) {
  if (!value) return "";
  if (value instanceof Date && !Number.isNaN(value.valueOf())) {
    return value.toISOString().slice(0, 10);
  }
  const s = String(value).trim();
  return s;
}

async function main() {
  const entries = await fs.readdir(postsDir, { withFileTypes: true });
  const mdFiles = entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith(".md"))
    .map((e) => e.name);

  const posts = [];
  for (const filename of mdFiles) {
    const fullPath = path.join(postsDir, filename);
    const raw = await fs.readFile(fullPath, "utf8");
    const parsed = matter(raw);

    const id = String(parsed.data.id || "").trim();
    const title = String(parsed.data.title || "").trim();
    const date = normalizeDate(parsed.data.date); // YYYY-MM-DD
    const displayDate = String(parsed.data.displayDate || "").trim();
    const lang = String(parsed.data.lang || "").trim();

    if (!id || !title) {
      throw new Error(
        `Missing required frontmatter (id/title) in ${path.relative(root, fullPath)}`
      );
    }

    posts.push({
      id,
      title,
      date,
      displayDate: displayDate || date,
      lang,
      file: filename,
      path: `content/posts/${filename}`,
    });
  }

  posts.sort(byDateDesc);
  await fs.writeFile(outFile, JSON.stringify({ posts }, null, 2) + "\n", "utf8");
  process.stdout.write(
    `Wrote ${posts.length} posts -> ${path.relative(root, outFile)}\n`
  );
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
