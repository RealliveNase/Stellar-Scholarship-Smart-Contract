import { NextResponse } from "next/server";
import { planScholarshipRelease, type ScholarshipMilestone } from "@/budget-orchestrator/budget-engine";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const milestone: ScholarshipMilestone =
    body.milestone === "first_semester_passed" || body.milestone === "second_semester_passed" ? body.milestone : "enrollment";
  const release = planScholarshipRelease(Number(body.totalAward || 100000), milestone, Number(body.schoolSharePercent || 60));

  return NextResponse.json({
    status: "release_planned",
    release,
    note: "Production flow would submit this to the ScholarshipEscrow Soroban contract after simulation.",
  });
}
