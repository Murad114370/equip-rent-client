import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiError extends Error {
  status: number;
  errors?: string[];

  constructor(message: string, status: number, errors?: string[]) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }

  const { data, error } = await authClient.token();
  if (error || !data?.token) {
    throw new ApiError("Please sign in again.", 401);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...((options.headers as Record<string, string>) ?? {}),
      Authorization: `Bearer ${data.token}`,
    },
  });

  const json = await response.json().catch(() => null);

  if (!response.ok) {
    throw new ApiError(
      json?.message ?? "Request failed",
      response.status,
      json?.errors
    );
  }
  return json as T;
}