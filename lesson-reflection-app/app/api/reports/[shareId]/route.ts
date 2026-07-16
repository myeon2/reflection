import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function GET(_: Request, { params }: { params: Promise<{ shareId: string }> }) {
  const { shareId } = await params;
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from("reports").select("report_data").eq("share_id", shareId).single();
  if (error || !data) return NextResponse.json({ error: "리포트를 찾을 수 없습니다." }, { status: 404 });
  return NextResponse.json({ reportData: data.report_data });
}
