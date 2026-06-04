export type ScholarshipMilestone = "enrollment" | "first_semester_passed" | "second_semester_passed";

export function tranchePercent(milestone: ScholarshipMilestone) {
  if (milestone === "enrollment") return 30;
  return 35;
}

export function planScholarshipRelease(totalAward: number, milestone: ScholarshipMilestone, schoolSharePercent: number) {
  const percent = tranchePercent(milestone);
  const trancheAmount = Math.round((totalAward * percent) / 100);
  const schoolAmount = Math.round((trancheAmount * schoolSharePercent) / 100);
  const studentAmount = trancheAmount - schoolAmount;

  return {
    milestone,
    percent,
    trancheAmount,
    schoolAmount,
    studentAmount,
    contractAction: "release_tranche",
    auditFields: ["programId", "studentWallet", "schoolWallet", "milestoneProofHash", "releasedAt"],
  };
}
