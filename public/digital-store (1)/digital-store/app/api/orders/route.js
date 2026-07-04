import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  const body = await request.json();
  const { productId, buyerName, buyerContact, txnId } = body || {};

  if (!productId || !buyerName || !buyerContact || !txnId) {
    return NextResponse.json({ error: "All fields are required." }, { status: 400 });
  }

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) {
    return NextResponse.json({ error: "This item no longer exists." }, { status: 404 });
  }

  const order = await prisma.order.create({
    data: {
      productId,
      buyerName: buyerName.trim(),
      buyerContact: buyerContact.trim(),
      txnId: txnId.trim(),
      status: "pending",
    },
  });

  return NextResponse.json({ downloadToken: order.downloadToken });
}
