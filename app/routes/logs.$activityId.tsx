import { Suspense } from "react";
import type { LoaderFunctionArgs } from "@remix-run/node";
import { Await, defer, useLoaderData } from "@remix-run/react";
import polyline from "@mapbox/polyline";
import StaticMap from "staticmaps";
import { existsSync } from "fs";
import path from "path";

import { fetchActivityFromStrava } from "@/lib/strava/strava-api.server";
import { getSession } from "@/lib/session.server";
// import type { StravaActivity } from "@/types/strava.types";
import { formatActivityDate } from "@/util/formatting.util";

export async function loader({ request, params }: LoaderFunctionArgs) {
  const session = await getSession(request.headers.get("cookie"));

  const activity = await fetchActivityFromStrava(
    session.data.user.accessToken,
    Number(params.activityId!)
  );

  const activityMapImgName = `activity_map_${activity.id}.webp`;
  const activityMapImgPath = `${path.resolve()}/public/${activityMapImgName}`;
  if (existsSync(activityMapImgPath)) {
    return defer(
      {
        activity: {
          ...activity,
          mapImg: activityMapImgName,
        },
      },
      { headers: { "Cache-Control": "max-age=3600, public" } }
    );
  }

  const decodedPolyline = polyline
    .decode(activity.map.summary_polyline)
    .map(([lat, long]) => [long, lat]);

  const map = new StaticMap({
    width: 1600,
    height: 1600,
    tileUrl: `https://tile.jawg.io/cd6db71a-53a1-4bf2-be0b-b68c534de43b/{z}/{x}/{y}.png?access-token=hK4GbchZtudhQl7ULHcSGhKCes6NsTqb4syxHROIpSqUddw29ZXqzt8K9oe9UU6M`,
  });
  // @ts-expect-error it's fine
  map.addLine({ coords: decodedPolyline, width: 3 });
  //   await map.render();
  //   const mapImg = await map.image.buffer("image/webp", { quality: 100 });
  //   const mapImgBase64 = mapImg.toString("base64");

  return defer(
    {
      activity: {
        ...activity,
        mapImg: map
          .render()
          .then(() => map.image.save(activityMapImgPath, { quality: 100 }))
          .then(() => activityMapImgName),
      },
    },
    { headers: { "Cache-Control": "max-age=3600, public" } }
  );
}

// const activityCache: Record<string, StravaActivity & { mapImg: string }> = {};

// export async function clientLoader({
//   serverLoader,
//   params,
// }: ClientLoaderFunctionArgs) {
//   const activityId = params.activityId!;
//   if (activityCache[activityId]) {
//     return { activity: activityCache[activityId] };
//   }
//   const { activity } = await serverLoader<typeof loader>();
//   activityCache[activity.id] = activity;
//   return { activity };
// }

const Activity = () => {
  const { activity } = useLoaderData<typeof loader>();

  return (
    <div className="h-full">
      <div className="pb-10">
        <h1 className="text-4xl text-gray-900 font-semibold pb-2">
          {activity.name}
        </h1>
        <div className="flex items-center text-gray-400 text-sm gap-3 font-medium">
          <span>{formatActivityDate(activity.start_date_local)}</span>
          <span>
            {activity.location_country} {activity.location_state}{" "}
            {activity.location_city}
          </span>
          <span>
            {activity.workout_type == 1
              ? "Race"
              : activity.workout_type == 0
              ? "Workout"
              : ""}
          </span>
        </div>
      </div>
      <Suspense
        fallback={
          <div className="h-[calc(100vh-260px)] aspect-square bg-gray-100 animate-pulse rounded-md" />
        }
      >
        <Await resolve={activity.mapImg}>
          {(resolvedImg) => (
            <img
              src={`/${resolvedImg}`}
              className="h-[calc(100vh-260px)] w-auto rounded-md"
              alt="Activity Map"
            />
          )}
        </Await>
      </Suspense>
    </div>
  );
};

export default Activity;
