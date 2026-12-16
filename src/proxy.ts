import { NextRequest, NextResponse } from "next/server";
import { envVariables } from "./lib/env";
import jwt, { JwtPayload } from "jsonwebtoken";
import { parse } from "cookie";
import {
  getDefaultDashboardRoute,
  getRouteOwner,
  isAuthRoute,
  UserRole,
} from "./lib/auth-utils";
import { deleteCookie, getCookie } from "./services/auth/tokenHandlers";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const accessToken = await getCookie("accessToken");
  const isProd = process.env.NODE_ENV === "production";

  let userRole: UserRole | null = null;
  let isTokenValid = false;
  let refreshedAccessToken: string | null = null;
  let refreshedRefreshToken: string | null = null;

  if (accessToken) {
    try {
      const verifiedToken = jwt.verify(
        accessToken,
        envVariables.JWT_SECRET as string
      ) as JwtPayload;

      userRole = verifiedToken.role;
      isTokenValid = true;
    } catch (error: unknown) {
      const errName = error instanceof Error ? error.name : "";
      if (errName === "TokenExpiredError") {
        try {
          const refreshToken = await getCookie("refreshToken");
          if (refreshToken) {
            const refreshResponse = await fetch(
              `${envVariables.BASE_API_URL}/auth/refresh-token`,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Cookie: `refreshToken=${refreshToken}`,
                },
              }
            );

            if (refreshResponse.ok) {
              const refreshData = await refreshResponse.json();
              const newAccess = refreshData?.data?.accessToken as
                | string
                | undefined;

              if (refreshData?.success && newAccess) {
                const newToken = jwt.verify(
                  newAccess,
                  envVariables.JWT_SECRET as string
                ) as JwtPayload;

                userRole = newToken.role;
                isTokenValid = true;
                refreshedAccessToken = newAccess;

                const setCookies = refreshResponse.headers.getSetCookie();
                for (const raw of setCookies) {
                  const parsed = parse(raw);
                  if (parsed.refreshToken) {
                    refreshedRefreshToken = parsed.refreshToken;
                  }
                }
              }
            }
          }
        } catch {
          // Refresh failed
        }
      }

      if (!isTokenValid) {
        await deleteCookie("accessToken");
        await deleteCookie("refreshToken");

        const routerOwnerOnErr = getRouteOwner(pathname);
        if (routerOwnerOnErr !== null) {
          const loginUrl = new URL("/login", request.url);
          loginUrl.searchParams.set("redirect", pathname);
          return NextResponse.redirect(loginUrl);
        }
      }
    }
  }

  const routerOwner = getRouteOwner(pathname);
  const isAuth = isAuthRoute(pathname);

  const attachRefreshedCookies = (res: NextResponse) => {
    if (refreshedAccessToken) {
      res.cookies.set({
        name: "accessToken",
        value: refreshedAccessToken,
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? "none" : "lax",
        maxAge: 60 * 15,
        path: "/",
      });
    }
    if (refreshedRefreshToken) {
      res.cookies.set({
        name: "refreshToken",
        value: refreshedRefreshToken,
        httpOnly: true,
        secure: isProd,
        sameSite: isProd ? "none" : "lax",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
      });
    }
    return res;
  };

  // Rule 1: Logged in user trying to access auth pages
  if (isTokenValid && isAuth && userRole) {
    return attachRefreshedCookies(
      NextResponse.redirect(
        new URL(getDefaultDashboardRoute(userRole), request.url)
      )
    );
  }

  // Rule 2: Open public routes
  if (routerOwner === null) {
    return attachRefreshedCookies(NextResponse.next());
  }

  // Protected route without valid session
  if (!isTokenValid || !userRole) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Rule 3: Common protected routes
  if (routerOwner === "COMMON") {
    return attachRefreshedCookies(NextResponse.next());
  }

  // Rule 4: Role-based protected routes
  if (
    routerOwner === "ADMIN" ||
    routerOwner === "GUIDE" ||
    routerOwner === "TOURIST"
  ) {
    if (
      userRole !== routerOwner &&
      !(routerOwner === "ADMIN" && userRole === "SUPER_ADMIN")
    ) {
      return attachRefreshedCookies(
        NextResponse.redirect(
          new URL(getDefaultDashboardRoute(userRole), request.url)
        )
      );
    }
  }

  return attachRefreshedCookies(NextResponse.next());
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\.(?:ico|png|jpg|jpeg|gif|webp|svg)$).*)",
  ],
};
