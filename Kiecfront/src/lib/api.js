const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api/v1";

const ACCESS_TOKEN_KEY = "kiec_access_token";
const REFRESH_TOKEN_KEY = "kiec_refresh_token";
const USER_KEY = "kiec_user";

export function getStoredUser() {
  const user = sessionStorage.getItem(USER_KEY);
  const accessToken = sessionStorage.getItem(ACCESS_TOKEN_KEY);
  if (!user || !accessToken) {
    clearSession();
    return null;
  }
  return user ? JSON.parse(user) : null;
}

function saveSession(data) {
  sessionStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken);
  sessionStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken);
  sessionStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user;
}

function clearSession() {
  sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  sessionStorage.removeItem(REFRESH_TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

async function request(
  path,
  { body, method = "GET", authenticated = true } = {},
) {
  const headers = new Headers();
  if (body !== undefined) headers.set("Content-Type", "application/json");
  if (authenticated) {
    const token = sessionStorage.getItem(ACCESS_TOKEN_KEY);
    if (!token)
      throw new Error("Your session has expired. Please log in again.");
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const result = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    if (response.status === 401 && authenticated) clearSession();
    throw new Error(
      result?.error?.message ??
        `Request failed with status ${response.status}.`,
    );
  }

  return result;
}

async function authenticate(path, credentials) {
  const response = await request(path, {
    method: "POST",
    body: credentials,
    authenticated: false,
  });
  return saveSession(response.data);
}

export const api = {
  register: (credentials) => authenticate("/auth/register", credentials),
  login: (credentials) => authenticate("/auth/login", credentials),
  async logout() {
    const refreshToken = sessionStorage.getItem(REFRESH_TOKEN_KEY);
    try {
      if (refreshToken) {
        await request("/auth/logout", {
          method: "POST",
          body: { refreshToken },
        });
      }
    } finally {
      clearSession();
    }
  },
  async listStudents() {
    const response = await request("/students");
    return response.data.items;
  },
  async getStudent(id) {
    const response = await request(`/students/${encodeURIComponent(id)}`);
    return response.data.student;
  },
  async createStudent(student) {
    const response = await request("/students", {
      method: "POST",
      body: student,
    });
    return response.data.student;
  },
  async updateStudent(id, changes) {
    const response = await request(`/students/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: changes,
    });
    return response.data.student;
  },
  async deleteStudent(id) {
    await request(`/students/${encodeURIComponent(id)}`, { method: "DELETE" });
  },
};
