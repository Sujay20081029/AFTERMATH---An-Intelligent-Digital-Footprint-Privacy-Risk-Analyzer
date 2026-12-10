export type BannerTone = "info" | "warning";

export function getSystemBanner(riskScore: number): { tone: BannerTone; title: string; message: string } {
  if (riskScore >= 70) {
    return { tone: "warning", title: "Action recommended", message: "Several public records may expose personal information." };
  }
  return { tone: "info", title: "Protection active", message: "Your latest privacy scan is complete." };
}
