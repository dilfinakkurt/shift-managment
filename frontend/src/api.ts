const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("token");
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  if (res.status === 204) return undefined as unknown as T;
  return (await res.json()) as T;
}

export async function login(email: string, password: string) {
  return apiRequest<{ token: string; user: unknown }>("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export type Shift = {
  id: number;
  title: string;
  description?: string;
  start_at: string;
  end_at: string;
  status: string;
};

export function listShifts() {
  return apiRequest<Shift[]>("/api/shifts");
}

export function createShift(partial: Partial<Shift>) {
  return apiRequest<Shift>("/api/shifts", {
    method: "POST",
    body: JSON.stringify(partial),
  });
}

export function deleteShift(id: number) {
  return apiRequest<void>(`/api/shifts/${id}`, { method: "DELETE" });
}


