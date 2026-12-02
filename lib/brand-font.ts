import { readFile } from "node:fs/promises";
import { join } from "node:path";

let pending: Promise<Buffer> | undefined;

export function brandFont() {
  pending ??= readFile(join(process.cwd(), "assets/fonts/Newsreader-Medium.ttf"));
  return pending;
}
