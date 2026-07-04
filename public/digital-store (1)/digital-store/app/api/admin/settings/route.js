import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request) {
  const { easypaisaNumber, easypaisaAccountName } = await request.json();

  if (!easypaisaNumber) {
    return NextResponse.json({ error: "EasyPaisa number is required." }, { status: 400 });
  }

  const settings = await prisma.settings.upsert({
    where: { id: 1 },
    update: { easypaisaNumber, easypaisaAccountName: easypaisaAccountName || "" },
    create: { id: 1, easypaisaNumber, easypaisaAccountName: easypaisaAccountName || "" },
  });

  return NextResponse.json({ settings });
}
