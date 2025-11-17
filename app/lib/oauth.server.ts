import { Authenticator } from "remix-auth";
import { OAuth2Strategy } from "remix-auth-oauth2";

import type { StravaUser } from "@/types/strava.types";
import { sessionStorage } from "@/lib/session.server";

export type SessionPayload = {
  user: StravaUser;
  accessToken: string;
  refreshToken?: string;
};
export const authenticator = new Authenticator<SessionPayload>(sessionStorage, {
  throwOnError: true,
});

authenticator.use(
  new OAuth2Strategy<
    SessionPayload,
    { provider: "strava" },
    { athlete: StravaUser }
  >(
    {
      clientId: process.env.STRAVA_OAUTH_CLIENT_ID!,
      clientSecret: process.env.STRAVA_OAUTH_CLIENT_SECRET!,
      authorizationEndpoint: "https://www.strava.com/oauth/authorize",
      tokenEndpoint: "https://www.strava.com/oauth/token",
      redirectURI: `${process.env.SITE_URL}/oauth/callback`,
      tokenRevocationEndpoint: "https://www.strava.com/oauth2/deauthorize",
      scopes: ["read,activity:read"],
    },
    async ({ tokens }) => {
      const { access_token: accessToken, refresh_token: refreshToken } = tokens;
      return { user: tokens.athlete, accessToken, refreshToken };
    }
  ),
  "strava_oauth2"
);
