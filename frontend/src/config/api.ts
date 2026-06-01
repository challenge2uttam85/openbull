import axios from "axios";

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");   // "" or "/portfolio/openbull"

const api = axios.create({
  baseURL: BASE,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Routes that are publicly viewable — a 401 on these paths must NOT bounce
// the user to /login. Anywhere else, a 401 (e.g. session expired mid-session)
// snaps back to the login screen so the user is never stuck on a half-loaded
// authenticated page.
const PUBLIC_PATHS = new Set([BASE || "/", `${BASE}/login`, `${BASE}/setup`]);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
      if (!PUBLIC_PATHS.has(currentPath)) {
        window.location.href = `${BASE}/login`;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
