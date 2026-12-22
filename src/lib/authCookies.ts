import { cookies } from "next/headers";
import { NextResponse } from "next/server";

const accessTokenMaxAge = 60 * 60 * 7;
const refreshTokenMaxAge = 60 * 60 * 24 * 3;

const isSecureCookie =
  process.env.COOKIE_SECURE === "true" ||
  (process.env.COOKIE_SECURE !== "false" &&
    (process.env.NEXT_APP_URL?.startsWith("https://") ?? false));

const baseCookieOptions = {
  httpOnly: true,
  secure: isSecureCookie,
  path: "/",
  sameSite: "lax" as const
};

export function setAuthCookies(
  response: NextResponse,
  accessToken: string,
  refreshToken: string
) {
  response.cookies.set("accessToken", accessToken, {
    ...baseCookieOptions,
    maxAge: accessTokenMaxAge
  });

  response.cookies.set("refreshToken", refreshToken, {
    ...baseCookieOptions,
    maxAge: refreshTokenMaxAge
  });
}

export function clearAuthCookies(response: NextResponse) {
  response.cookies.set("accessToken", "", { ...baseCookieOptions, maxAge: 0 });
  response.cookies.set("refreshToken", "", { ...baseCookieOptions, maxAge: 0 });
  response.cookies.set("loggedInUser", "", { ...baseCookieOptions, maxAge: 0 });
}

export async function setSessionCookies(
  accessToken: string,
  refreshToken: string
) {
  const cookieStore = await cookies();

  cookieStore.set("accessToken", accessToken, {
    ...baseCookieOptions,
    maxAge: accessTokenMaxAge
  });

  cookieStore.set("refreshToken", refreshToken, {
    ...baseCookieOptions,
    maxAge: refreshTokenMaxAge
  });
}

export async function clearSessionCookies() {
  const cookieStore = await cookies();

  cookieStore.set("accessToken", "", { ...baseCookieOptions, maxAge: 0 });
  cookieStore.set("refreshToken", "", { ...baseCookieOptions, maxAge: 0 });
  cookieStore.set("loggedInUser", "", { ...baseCookieOptions, maxAge: 0 });
}
