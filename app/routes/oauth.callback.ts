import { authenticator } from "@lib/oauth.server";
import type { LoaderFunctionArgs } from "@remix-run/node";

export async function loader({ request }: LoaderFunctionArgs) {
  return await authenticator.authenticate("strava_oauth2", request, {
    successRedirect: "/",
  });
}
