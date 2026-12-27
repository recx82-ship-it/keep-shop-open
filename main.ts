import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The guest book text comes from the shop site after the three-day
// exchange; it is saved beside this program as guest-book.txt.
const here = dirname(fileURLToPath(import.meta.url));

function loadGuestBook(path: string): string {
  const book = readFileSync(path, "utf8").trim();
  if (book.length < 1 || book.length > 1000) {
    throw new Error(`guest book must be 1-1000 characters, got ${book.length}`);
  }
  return book;
}

function writeEntry(book: string): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), book + "\n");
}

writeEntry(loadGuestBook(join(here, "guest-book.txt")));
