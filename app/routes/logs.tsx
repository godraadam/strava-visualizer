import type { LoaderFunctionArgs, MetaDescriptor } from "@remix-run/node";
import {
  type ClientLoaderFunctionArgs,
  Outlet,
  useLoaderData,
  useLocation,
} from "@remix-run/react";
import StaticMap from "staticmaps";
import polyline from "@mapbox/polyline";

import { authenticator } from "@lib/oauth.server";
import { fetchActivitiesFromStrava } from "@lib/strava/strava-api.server";
import ActivityList from "@components/ActivityListSidebar";
import type { StravaActivity } from "@/types/strava.types";

export function meta(): Array<MetaDescriptor> {
  return [{ title: "Training Logs" }];
}

export async function loader({ request }: LoaderFunctionArgs) {
  const { accessToken } = await authenticator.isAuthenticated(request, {
    failureRedirect: "/login",
  });

  const activities = await fetchActivitiesFromStrava(accessToken, {
    limit: 20,
    offset: 0,
  });

  const maps = activities.map((activity) => {
    const decodedPolyline = polyline
      .decode(activity.map.summary_polyline)
      .map(([lat, long]) => [long, lat]);

    const map = new StaticMap({
      width: 256,
      height: 256,
      tileUrl: `https://tile.jawg.io/cd6db71a-53a1-4bf2-be0b-b68c534de43b/{z}/{x}/{y}.png?access-token=hK4GbchZtudhQl7ULHcSGhKCes6NsTqb4syxHROIpSqUddw29ZXqzt8K9oe9UU6M`,
    });
    // @ts-expect-error it's fine
    map.addLine({ coords: decodedPolyline, width: 4 });
    return map;
  });

  const mapThumbnailRenderPromises = maps.map((map) => {
    return map.render();
  });

  await Promise.all(mapThumbnailRenderPromises);
  const mapThumbnailBuffers = await Promise.all(
    maps.map((map) => map.image.buffer("image/webp", { quality: 75 }))
  );
  const mapThumbnailsInBase64 = mapThumbnailBuffers.map((buffer) =>
    buffer.toString("base64")
  );

  return {
    activities: activities.map((activity, index) => ({
      ...activity,
      thumbnail: mapThumbnailsInBase64[index],
    })),
  };
}

let activities: Array<StravaActivity> | null = null;
export async function clientLoader({ serverLoader }: ClientLoaderFunctionArgs) {
  if (activities) {
    return { activities };
  }
  activities = (await serverLoader<typeof loader>()).activities;
  return { activities };
}

const TrainingLogsLayout = () => {
  const { activities } = useLoaderData<typeof loader>();
  const location = useLocation();
  return (
    <div className="h-[calc(100vh-80px)] container mx-auto flex gap-12 pt-12">
      <aside className="w-1/4 overflow-y-auto">
        <ActivityList activities={activities} />
      </aside>
      <main className="w-3/4">
        <Outlet key={location.pathname} />
      </main>
    </div>
  );
};

export default TrainingLogsLayout;
