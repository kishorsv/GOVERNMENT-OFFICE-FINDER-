import type { DemandPrediction, Office } from "@/data/types";

/**
 * Predictive Crowd & Demand Engine for Government Offices.
 * Uses day-of-week, current hour, office category, and historical administrative patterns.
 * 
 * IMPORTANT: This outputs an algorithmic heuristic projection.
 * It is ALWAYS explicitly marked as an estimate/prediction and NEVER as a live queue sensor.
 */
export function estimateOfficeDemand(office: Office, targetDate: Date = new Date()): DemandPrediction {
  const day = targetDate.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const hour = targetDate.getHours();

  // Weekend check
  if (day === 0 || day === 6) {
    return {
      level: "low",
      score: 15,
      peakHours: "Offices closed or emergency duties only",
      bestTimeToVisit: "Next working day (Tuesday or Thursday recommended)",
      basis: "Weekend schedule — statutory counters typically closed.",
      isPrediction: true
    };
  }

  // Base score depends on office type
  let baseScore = 40;
  if (office.category === "transport" || office.officeType.includes("RTO") || office.officeType.includes("Passport")) {
    baseScore = 65; // High footfall services
  } else if (office.category === "administrative" || office.officeType.includes("Taluk")) {
    baseScore = 55;
  } else if (office.category === "healthcare" || office.category === "police") {
    baseScore = 50;
  }

  // Monday rush factor
  if (day === 1) baseScore += 20;
  // Friday backlog factor
  if (day === 5) baseScore += 10;
  // Midweek sweet spot
  if (day === 2 || day === 4) baseScore -= 10;

  // Time of day modifier
  let peak = "11:00 AM – 2:30 PM";
  let best = "10:00 AM – 10:45 AM or 3:30 PM – 4:30 PM";

  if (hour >= 11 && hour <= 14) {
    baseScore += 25; // Peak token generation hours
  } else if (hour < 11 && hour >= 9) {
    baseScore -= 15; // Morning slot right at opening
  } else if (hour > 15 && hour <= 17) {
    baseScore -= 5;
  } else if (hour < 9 || hour > 18) {
    baseScore = 10; // After hours
  }

  const finalScore = Math.min(95, Math.max(15, baseScore));

  let level: DemandPrediction["level"] = "moderate";
  if (finalScore >= 70) level = "high";
  else if (finalScore <= 35) level = "low";

  const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  return {
    level,
    score: finalScore,
    peakHours: peak,
    bestTimeToVisit: best,
    basis: `Predictive model based on ${weekdayNames[day]} administrative traffic patterns for ${office.officeType}.`,
    isPrediction: true
  };
}
