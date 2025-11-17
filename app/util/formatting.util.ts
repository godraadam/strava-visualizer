import type { StravaActivity } from "@/types/strava.types";

export function formatActivityDistance(activity: StravaActivity): string {
  if (activity.sport_type == "Swim") {
    return `${activity.distance}m`;
  }
  return `${(activity.distance / 1000).toFixed(1)}km`;
}

export function formatActivityTime(timeInSeconds: number): string {
  const hours = Math.floor(timeInSeconds / (60 * 60));
  const minutes = Math.floor((timeInSeconds % (60 * 60)) / 60);
  const seconds = timeInSeconds % 60;
  return `${hours > 0 ? `${hours}h` : ""} ${minutes > 0 ? `${minutes}m` : ""} ${
    seconds > 0 ? `${seconds}s` : ""
  }`;
}

export function formatActivityDate(date: string, locales = "en-US"): string {
  return new Intl.DateTimeFormat(locales, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}
