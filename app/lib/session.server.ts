import { createCookieSessionStorage } from "@remix-run/node";
import { sessionCookie } from "@/lib/cookies.server";

export const sessionStorage = createCookieSessionStorage({
  cookie: sessionCookie,
});

export const { getSession, commitSession, destroySession } = sessionStorage;
