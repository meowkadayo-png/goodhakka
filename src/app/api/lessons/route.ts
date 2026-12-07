import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function GET() {
  try {
    const lessons = await prisma.dailyLesson.findMany({ orderBy: { createdAt: "asc" } });
    return NextResponse.json({ lessons });
  } catch (error) {
    console.error("Unable to fetch lessons", error);
    return NextResponse.json({ error: "目前無法讀取課程。" }, { status: 503 });
  }
}
