// Boost-X daily 15 Des 2026 entry program.
// Reads POSTS.json from the bot directory, validates that it names
// 1 to 4 distinct X status URLs, and copies it byte-for-byte into
// the output directory. Nothing else is written; the posts named in
// POSTS.json are the entry.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("POSTS.json must list between 1 and 4 posts");
}

const statusPattern =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/(\d+)(?:[?#].*)?$/;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") {
    fail("every post must be a URL string");
  }
  const match = statusPattern.exec(post.trim());
  if (!match) {
    fail(`not an X status URL: ${post}`);
  }
  if (seen.has(match[1])) {
    fail(`duplicate post id: ${match[1]}`);
  }
  seen.add(match[1]);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
console.log(`boost-x: copied POSTS.json with ${posts.length} post(s)`);
