// Boost X 1210 entry (boost-x-daily-20261210-2000).
//
// The entry is the list of X posts that quote make.fun's newest posts:
// POSTS.json holds the addresses of up to 4 quote posts by @qiaoru1218,
// each quoting a different @makefunai pool post at or above the floor post
// 2130517402744131860, and carrying the play code
// makefun-solar-rhubarb-cinema. This program hands that list to the
// grader: it reads POSTS.json from the bot directory and writes the list
// unchanged to the output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const posts = JSON.parse(raw);
if (!posts || !Array.isArray(posts.posts)) {
  throw new Error("POSTS.json must be an object with a posts array");
}
if (posts.posts.length === 0) {
  throw new Error("POSTS.json names no posts");
}
if (posts.posts.length > 4) {
  throw new Error("POSTS.json holds at most 4 posts");
}
const statusUrl = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
for (const url of posts.posts) {
  if (typeof url !== "string" || !statusUrl.test(url)) {
    // A placeholder address is refused here, before the house sees it:
    // replace POSTS.json with the real quote-post addresses first.
    throw new Error(`not a real X status link: ${url}`);
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify(posts, null, 2) + "\n");
