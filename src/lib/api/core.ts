export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type RequestOptions = Omit<RequestInit, "body"> & { body?: unknown };

type HttpClientConfig = {
  baseUrl: string;
  /** Init default per request (mis. credentials di browser, header cookie di server). */
  getInit?: () => RequestInit | Promise<RequestInit>;
};

async function parseError(res: Response) {
  const text = await res.text();
  let data: unknown = text || undefined;
  try {
    data = text ? JSON.parse(text) : undefined;
  } catch {
    // Body bukan JSON; pakai teks mentah.
  }
  const message =
    typeof data === "object" && data !== null && "message" in data
      ? String((data as { message: unknown }).message)
      : typeof data === "string"
        ? data
        : res.statusText;
  return new ApiError(res.status, message, data);
}

/** Fondasi HTTP client. Jangan dipakai langsung — gunakan `api` (browser) atau `serverApi` (server). */
export function createHttpClient({ baseUrl, getInit }: HttpClientConfig) {
  async function request<T>(path: string, { body, headers, ...init }: RequestOptions = {}) {
    const base = (await getInit?.()) ?? {};
    const mergedHeaders = new Headers(base.headers);
    mergedHeaders.set("Accept", "application/json");
    if (body !== undefined) mergedHeaders.set("Content-Type", "application/json");
    new Headers(headers).forEach((value, key) => mergedHeaders.set(key, value));

    const res = await fetch(`${baseUrl}${path}`, {
      ...base,
      ...init,
      headers: mergedHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
    });

    if (!res.ok) throw await parseError(res);

    return (res.status === 204 ? undefined : await res.json()) as T;
  }

  return {
    get: <T>(path: string, init?: RequestOptions) => request<T>(path, { ...init, method: "GET" }),
    post: <T>(path: string, body?: unknown, init?: RequestOptions) =>
      request<T>(path, { ...init, method: "POST", body }),
    put: <T>(path: string, body?: unknown, init?: RequestOptions) =>
      request<T>(path, { ...init, method: "PUT", body }),
    patch: <T>(path: string, body?: unknown, init?: RequestOptions) =>
      request<T>(path, { ...init, method: "PATCH", body }),
    delete: <T>(path: string, init?: RequestOptions) =>
      request<T>(path, { ...init, method: "DELETE" }),
  };
}
