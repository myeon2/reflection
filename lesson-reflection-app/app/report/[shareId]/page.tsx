import { notFound } from "next/navigation";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import type { ReportData } from "@/lib/types";
import SharedReport from "@/components/SharedReport";

export const dynamic = "force-dynamic";

export default async function ReportPage({ params }: { params: Promise<{ shareId: string }> }) {
  const { shareId } = await params;
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("reports")
    .select("report_data")
    .eq("share_id", shareId)
    .single();

  if (error || !data) notFound();
  return <SharedReport data={data.report_data as ReportData} />;
}
