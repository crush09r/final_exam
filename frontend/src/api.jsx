const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error(
    "Missing VITE_API_URL: check client/.env, then restart npm run dev.",
  );
}

async function request(path, method = "GET", body) {
  try {
    const res = await fetch(API_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = res.status === 204 ? null : await res.json();
    if (!res.ok) {
      return {
        data: null,
        error: data?.error?.message || data?.message || `Error ${res.status}`,
      };
    }
    return { data, error: null };
  } catch {
    return {
      data: null,
      error: "Cannot reach the API. Is events-api running?",
    };
  }
}

export function getEvents() {
  return request("/api/events");
}

export function addEvent(event) {
  return request("/api/events", "POST", event);
}

export function updateEvent(id, event) {
  return request(`/api/events/${id}`, "PUT", event);
}

export function deleteEvent(id) {
  return request(`/api/events/${id}`, "DELETE");
}
