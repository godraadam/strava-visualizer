import { StravaActivity } from "@/types/strava.types";
import ActivityListItem from "@/components/ActivityListItem";

const ActivityList = ({
  activities,
}: {
  activities: Array<StravaActivity & { thumbnail?: string }>;
}) => {
  return (
    <ul className="flex flex-col divide-y divide-gray-300 pb-20">
      {activities.map((activity) => (
        <li key={activity.id}>
          <ActivityListItem activity={activity} />
        </li>
      ))}
    </ul>
  );
};

export default ActivityList;
