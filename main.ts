import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR || import.meta.dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const postsFile = join(root, "POSTS.json");

mkdirSync(out, { recursive: true });

let postCount = 0;
if (existsSync(postsFile)) {
  copyFileSync(postsFile, join(out, "POSTS.json"));
  try {
    const data = JSON.parse(readFileSync(postsFile, "utf8"));
    const posts: unknown[] = Array.isArray(data?.posts) ? data.posts : [];
    const ids = new Set<string>();
    for (const p of posts) {
      if (typeof p !== "string") continue;
      const m = p.match(/\/status\/(\d+)(?:$|[?#])/);
      if (m) ids.add(m[1]);
    }
    postCount = ids.size;
  } catch {
    postCount = 0;
  }
}

writeFileSync(join(out, "entry.txt"), `make.fun entry: boost-x-daily-20261216-2000\nposts: ${postCount}\n`);
