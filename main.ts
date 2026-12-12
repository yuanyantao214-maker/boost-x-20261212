// Boost X entry: hand POSTS.json to the output directory unchanged.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(repoDir, "POSTS.json");

function loadPosts(): string[] {
  const parsed = JSON.parse(readFileSync(postsPath, "utf8"));
  if (!Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must hold a posts list");
  }
  return parsed.posts;
}

function uniquePosts(posts: string[]): string[] {
  return [...new Set(posts)];
}

function checkPosts(posts: string[]): void {
  if (posts.length < 1 || posts.length > 4) {
    throw new Error("POSTS.json must name between 1 and 4 posts");
  }
  for (const post of posts) {
    if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
      throw new Error(`not an X post address: ${post}`);
    }
  }
}

function main(): void {
  const posts = uniquePosts(loadPosts());
  checkPosts(posts);
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(postsPath, join(outputDir, "POSTS.json"));
  console.log(`wrote ${posts.length} post addresses`);
}

main();
