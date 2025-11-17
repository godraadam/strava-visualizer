import type {
  StravaUser,
  StravaActivity,
  StravaDetailedActivity,
} from "@/types/strava.types";

const STRAVA_URL = "https://strava.com/api/v3";

export async function fetchUserFromStrava(stravaToken: string) {
  console.log("fetching user data from Strava");
  const resp = await fetch(`${STRAVA_URL}/athlete`, {
    method: "GET",
    headers: { Authorization: `Bearer ${stravaToken}` },
  });
  if (!resp.ok) {
    throw Error("Failed to fetch user from Strava");
  }
  return (await resp.json()) as StravaUser;
}

export async function fetchActivitiesFromStrava(
  stravaToken: string,
  options?: { before?: number; after?: number; limit?: number; offset?: number }
) {
  const params = options
    ? new URLSearchParams(
        Object.entries(options).reduce(
          (acc, [k, v]) => ({ ...acc, [k]: String(v) }),
          {}
        )
      )
    : null;

  const resp = await fetch(
    `${STRAVA_URL}/athlete/activities${
      params ? `?${params?.toString()}}` : ""
    }`,
    {
      method: "GET",
      headers: { Authorization: `Bearer ${stravaToken}` },
    }
  );
  if (!resp.ok) {
    console.log(resp.status);
    throw Error("Failed to fetch activities from Strava");
  }
  return (await resp.json()) as Array<StravaActivity>;
}

export async function fetchActivityFromStrava(
  stravaToken: string,
  activityId: number
) {
  const resp = await fetch(`${STRAVA_URL}/activities/${activityId}`, {
    method: "GET",
    headers: { Authorization: `Bearer ${stravaToken}` },
  });
  if (!resp.ok) {
    console.log(resp.status);
    throw Error("Failed to fetch activity from Strava");
  }
  return (await resp.json()) as StravaDetailedActivity;
}
