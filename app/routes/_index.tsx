import Header from "@components/Header";
import { authenticator } from "@lib/oauth.server";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";

export const meta: MetaFunction = () => {
  return [
    { title: "Strava Visualizer" },
    {
      name: "description",
      content: "Visualize your Strava stats and activities in a beautiful way!",
    },
  ];
};

export async function loader({ request }: LoaderFunctionArgs) {
  return await authenticator.isAuthenticated(request, {
    failureRedirect: "/login",
  });
}

export default function Index() {
  const { user } = useLoaderData<typeof loader>();

  return (
    <>
      <Header stravaUser={user} />
      <Outlet />
    </>
  );
}
