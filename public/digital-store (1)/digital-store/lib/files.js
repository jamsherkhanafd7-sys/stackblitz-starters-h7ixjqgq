import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";

// Public files (covers, previews) live under /public/uploads so Next.js can serve them directly.
const PUBLIC_DIR = path.join(process.cwd(), "public", "uploads");
// Full-quality files live OUTSIDE the public folder so they can never be guessed/downloaded
// without going through the /api/download route, which checks for an approved order first.
const PRIVATE_DIR = path.join(process.cwd(), "private-uploads");

async function saveTo(dir, file) {
  await mkdir(dir, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = path.extname(file.name) || "";
  const filename = `${uuid()}${ext}`;
  await writeFile(path.join(dir, filename), bytes);
  return filename;
}

// Saves a cover image or preview file, returns a public URL path like "/uploads/xxx.jpg"
export async function savePublicFile(file) {
  const filename = await saveTo(PUBLIC_DIR, file);
  return `/uploads/${filename}`;
}

// Saves the real full-quality file, returns just the filename (looked up later via Product.fullFile)
export async function savePrivateFile(file) {
  const filename = await saveTo(PRIVATE_DIR, file);
  return filename;
}

export { PRIVATE_DIR };
