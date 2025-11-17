import type {
  ActionFunctionArgs,
  LoaderFunctionArgs,
  MetaDescriptor,
} from "@remix-run/node";
import { Form } from "@remix-run/react";

import { authenticator } from "@lib/oauth.server";

export async function action({ request }: ActionFunctionArgs) {
  return await authenticator.authenticate("strava_oauth2", request, {
    successRedirect: "/",
    failureRedirect: "/login",
  });
}

export async function loader({ request }: LoaderFunctionArgs) {
  // If the user is already authenticated redirect to  landing page
  return await authenticator.isAuthenticated(request, {
    successRedirect: "/",
  });
}

export function meta(): Array<MetaDescriptor> {
  return [{ title: "Strava Visualizer - Login" }];
}

const LoginPage = () => {
  return (
    <div className="h-screen flex items-center justify-center">
      <Form method="POST">
        <button
          className=" text-gray-900 drop-shadow-md rounded-md px-4 py-3 hover:text-gray-700 transition-colors hover:underline"
          type="submit"
        >
          Login with Strava
        </button>
      </Form>
    </div>
  );
};

export default LoginPage;
