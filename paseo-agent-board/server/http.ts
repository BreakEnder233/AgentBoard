const DEFAULT_AGENTBOARD_URL = "http://127.0.0.1:18490";

declare const process: {
  platform?: string;
  env: Record<string, string | undefined>;
};

export async function fetchWithTimeout(url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export function getServerUrl(): string {
  const configured = process.env.AGENTBOARD_SERVER_URL?.trim();
  return (configured && configured.length > 0 ? configured : DEFAULT_AGENTBOARD_URL).replace(/\/+$/, "");
}

export function toQueryString(params: Record<string, unknown>): string {
  const parts: string[] = [];
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") {
      continue;
    }
    if (Array.isArray(value)) {
      if (value.length > 0) {
        parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value.join(","))}`);
      }
    } else {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`);
    }
  }
  return parts.length > 0 ? `?${parts.join("&")}` : "";
}

export function encodeTaskFilePath(relativePath: string): string {
  return relativePath
    .replace(/\\/g, "/")
    .split("/")
    .map((s) => encodeURIComponent(s))
    .join("/");
}
