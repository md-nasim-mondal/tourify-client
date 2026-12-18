import { getCookie, setCookie } from "@/services/auth/tokenHandlers";
import { parse } from "cookie";
import { envVariables } from "./env";

interface FetchOptions extends RequestInit {
  accessToken?: string;
}

const refreshAccessTokenPerRequest = async (): Promise<string | null> => {
  const refreshToken = await getCookie("refreshToken");
  if (!refreshToken) {
    return null;
  }

  try {
    const response = await fetch(
      `${envVariables.BASE_API_URL}/auth/refresh-token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie: `refreshToken=${refreshToken}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      try {
        await setCookie("accessToken", "", { maxAge: 0, path: "/" });
        await setCookie("refreshToken", "", { maxAge: 0, path: "/" });
      } catch {
        // Ignore in Server Components where cookies are read-only
      }
      return null;
    }

    const result = await response.json();
    const setCookieHeaders = response.headers.getSetCookie();
    const isProd = process.env.NODE_ENV === "production";

    for (const rawCookie of setCookieHeaders) {
      const parsedCookie = parse(rawCookie);
      try {
        if (parsedCookie.accessToken) {
          await setCookie("accessToken", parsedCookie.accessToken, {
            secure: isProd,
            httpOnly: true,
            maxAge: parseInt(parsedCookie["Max-Age"] || "", 10) || 60 * 15,
            sameSite: isProd ? "none" : "lax",
            path: parsedCookie.Path || "/",
          });
        }
        if (parsedCookie.refreshToken) {
          await setCookie("refreshToken", parsedCookie.refreshToken, {
            secure: isProd,
            httpOnly: true,
            maxAge:
              parseInt(parsedCookie["Max-Age"] || "", 10) || 60 * 60 * 24 * 7,
            sameSite: isProd ? "none" : "lax",
            path: parsedCookie.Path || "/",
          });
        }
      } catch {
        // Ignore in Server Components where cookies are read-only
      }
    }

    return result?.data?.accessToken || null;
  } catch {
    return null;
  }
};

const serverFetchHelper = async (
  endpoint: string,
  options: FetchOptions,
  retryCount = 0
): Promise<Response> => {
  const { headers = {}, accessToken: optionsToken, ...restOptions } = options;

  const requestHeaders: Record<string, string> = {};
  let requestBody: RequestInit["body"] = restOptions.body;

  Object.entries(headers as Record<string, string>).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      requestHeaders[key] = String(value);
    }
  });

  const hasExplicitAuth = Boolean(
    requestHeaders["Authorization"] || requestHeaders["authorization"]
  );

  const token = optionsToken || (await getCookie("accessToken"));
  if (token && !hasExplicitAuth) {
    requestHeaders["Authorization"] = `Bearer ${token}`;
    requestHeaders["Cookie"] = `accessToken=${token}`;
  }

  if (
    !(requestBody instanceof FormData) &&
    requestBody &&
    !requestHeaders["Content-Type"]
  ) {
    requestHeaders["Content-Type"] = "application/json";
  }

  if (
    requestHeaders["Content-Type"] === "application/json" &&
    typeof requestBody === "object" &&
    requestBody !== null &&
    !(requestBody instanceof FormData)
  ) {
    requestBody = JSON.stringify(requestBody);
  }

  let response: Response;
  try {
    response = await fetch(`${envVariables.BASE_API_URL}${endpoint}`, {
      ...restOptions,
      headers: requestHeaders,
      body: requestBody,
    });
  } catch {
    return new Response(
      JSON.stringify({ success: false, message: "Backend service unavailable", data: null }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  if (response.status === 401 && token && !hasExplicitAuth && retryCount < 1) {
    const newToken = await refreshAccessTokenPerRequest();
    if (newToken) {
      return serverFetchHelper(
        endpoint,
        { ...options, accessToken: newToken },
        retryCount + 1
      );
    }
  }

  return response;
};

export const serverFetch = {
  get: async (endpoint: string, options: FetchOptions = {}): Promise<Response> =>
    serverFetchHelper(endpoint, { ...options, method: "GET" }),

  post: async (
    endpoint: string,
    options: FetchOptions = {}
  ): Promise<Response> =>
    serverFetchHelper(endpoint, { ...options, method: "POST" }),

  put: async (endpoint: string, options: FetchOptions = {}): Promise<Response> =>
    serverFetchHelper(endpoint, { ...options, method: "PUT" }),

  patch: async (
    endpoint: string,
    options: FetchOptions = {}
  ): Promise<Response> =>
    serverFetchHelper(endpoint, { ...options, method: "PATCH" }),

  delete: async (
    endpoint: string,
    options: FetchOptions = {}
  ): Promise<Response> =>
    serverFetchHelper(endpoint, { ...options, method: "DELETE" }),

  raw: async (endpoint: string, options: RequestInit = {}): Promise<Response> =>
    fetch(`${envVariables.BASE_API_URL}${endpoint}`, options),
};
