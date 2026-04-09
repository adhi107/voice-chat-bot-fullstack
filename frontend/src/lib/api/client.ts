const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8010";
const WS_URL = process.env.NEXT_PUBLIC_WS_URL || "ws://127.0.0.1:8010";

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function getWebSocketUrl(path: string): string {
  return `${WS_URL}${path}`;
}

export { API_URL };
