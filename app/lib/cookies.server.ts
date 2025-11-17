import { createCookie } from "@remix-run/node";

export const sessionCookie = createCookie("_session", {
  sameSite: "lax",
  path: "/",
  httpOnly: true,
  secrets: [process.env.SESSION_COOKIE_SECRET!],
  secure: process.env.NODE_ENV === "production",
});
