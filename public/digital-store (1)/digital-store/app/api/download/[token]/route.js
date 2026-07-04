import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PRIVATE_DIR } from "@/lib/files";
import { readFile } from "fs/promises";
import path from "path";

export async function GET(request, { params }) {
  const order = await prisma.order.findUnique({
    where: { downloadToken: params.token },
    include: { product: true },
  });

  if (!order) {
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  }

  if (order.status !== "approved") {
    return NextResponse.json({ error: "This order has not been approved yet." }, { status: 403 });
  }

  const filePath = path.join(PRIVATE_DIR, order.product.fullFile);
  let fileBuffer;
  try {
    fileBuffer = await readFile(filePath);
  } catch {
    return NextResponse.json({ error: "File is missing on the server." }, { status: 500 });
  }

  const ext = path.extname(order.product.fullFile).toLowerCase();
  const contentType =
    ext === ".pdf" ? "application/pdf" : ext === ".png" ? "image/png" : "image/jpeg";

  const safeName = order.product.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase();

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${safeName}${ext}"`,
    },
  });
}
