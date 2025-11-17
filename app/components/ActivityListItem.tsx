import { StravaActivity } from "@/types/strava.types";
import { NavLink, useNavigation } from "@remix-run/react";
import {
  formatActivityDate,
  formatActivityDistance,
  formatActivityTime,
} from "@/util/formatting.util";

const ActivityListItem = ({
  activity,
}: {
  activity: StravaActivity & { thumbnail?: string };
}) => {
  const navigation = useNavigation();
  const isSomeLinkPending = navigation.state == "loading";
  return (
    <NavLink
      to={activity.id.toString()}
      key={activity.id}
      prefetch="intent"
      replace
    >
      {({ isActive, isPending }) =>
        isActive && !isSomeLinkPending ? (
          <div className="flex justify-between items-center w-full py-3 px-3 gap-2">
            <div className="space-y-2 items-baseline relative before:rounded-full before:size-1 before:bg-green-500 before:block before:absolute before:-left-2.5 before:top-1/2 before:-translate-y-1/2">
              <div className="">
                <div className="text-gray-900 whitespace-nowrap truncate text-lg font-medium">
                  {activity.name}
                </div>
                <div className="text-gray-500 text-xs font-medium">
                  {formatActivityDate(activity.start_date_local)}
                </div>
              </div>
              <div className="flex gap-1.5 text-gray-500 text-xs">
                <span>{formatActivityDistance(activity)}</span>
                <span>{formatActivityTime(activity.moving_time)}</span>
              </div>
            </div>
            {activity.thumbnail && (
              <img
                src={`data:image/webp;base64, ${activity.thumbnail}`}
                className="size-16 aspect-square rounded-lg saturate-150 shrink-0"
                alt="Activity Map"
              />
            )}
          </div>
        ) : isPending ? (
          <div className="flex justify-between items-center w-full py-3 px-3 gap-2">
            <div className="space-y-2 items-baseline relative before:rounded-full before:size-1 before:bg-orange-500 before:animate-pulse before:block before:absolute before:-left-2.5 before:top-1/2 before:-translate-y-1/2">
              <div>
                <div className="text-gray-900 whitespace-nowrap truncate text-lg font-medium">
                  {activity.name}
                </div>
                <div className="text-gray-500 text-xs font-medium">
                  {formatActivityDate(activity.start_date_local)}
                </div>
              </div>
              <div className="flex gap-1.5 text-gray-500 text-xs">
                <span>{formatActivityDistance(activity)}</span>
                <span>{formatActivityTime(activity.moving_time)}</span>
              </div>
            </div>
            {activity.thumbnail && (
              <img
                src={`data:image/png;base64, ${activity.thumbnail}`}
                className="size-16 aspect-square rounded-lg saturate-150 shrink-0"
                alt="Activity Map"
              />
            )}
          </div>
        ) : (
          <div className="flex justify-between gap-2 w-full py-3 px-3 items-baseline">
            <div className="text-gray-900 whitespace-nowrap truncate text-sm font-medium">
              {activity.name}
            </div>
            <div className="flex gap-1.5 text-gray-500 text-xs">
              <span>{formatActivityDistance(activity)}</span>
              <span>{formatActivityTime(activity.moving_time)}</span>
            </div>
          </div>
        )
      }
    </NavLink>
  );
};

export default ActivityListItem;
