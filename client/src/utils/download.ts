import type { Book } from "../types";

export const downloadBookSample = (book: Book): void => {
  const content = [
    `${book.title}`,
    `by ${book.author}`,
    `${"=".repeat(50)}`,
    "",
    `Genre: ${book.genre} | Pages: ${book.pages} | Rating: ${book.rating}/5`,
    "",
    "SAMPLE CHAPTER",
    "",
    book.sampleChapter,
    "",
    "---",
    "Downloaded from BookVault — Your Digital Reading Library",
  ].join("\n");

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${book.title.replace(/\s+/g, "_")}_sample.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
