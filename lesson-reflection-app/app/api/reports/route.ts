import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import type { ReportData } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json() as { reportData?: ReportData };
    if (!body.reportData) return NextResponse.json({ error: "리포트 데이터가 없습니다." }, { status: 400 });

    const shareId = randomUUID().replaceAll("-", "");
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("reports").insert({ share_id: shareId, report_data: body.reportData });
    if (error) throw error;

    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
    return NextResponse.json({ shareId, shareUrl: `${baseUrl}/report/${shareId}` });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "공유 링크를 만들지 못했습니다." }, { status: 500 });
  }
}
