import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { savePublicFile, savePrivateFile } from "@/lib/files";

export async function POST(request) {
  const formData = await request.formData();

  const type = formData.get("type");
  const title = formData.get("title");
  const description = formData.get("description");
  const priceRs = parseInt(formData.get("priceRs"), 10);
  const coverImageFile = formData.get("coverImage");
  const previewFileUpload = formData.get("previewFile");
  const fullFileUpload = formData.get("fullFile");

  if (!type || !title || !description || !priceRs || !coverImageFile || !fullFileUpload) {
    return NextResponse.json(
      { error: "Title, description, price, cover image and the full file are all required." },
      { status: 400 }
    );
  }

  const coverImage = await savePublicFile(coverImageFile);
  const previewFile =
    previewFileUpload && previewFileUpload.size > 0 ? await savePublicFile(previewFileUpload) : null;
  const fullFile = await savePrivateFile(fullFileUpload);

  const product = await prisma.product.create({
    data: { type, title, description, priceRs, coverImage, previewFile, fullFile },
  });

  return NextResponse.json({ product });
}
