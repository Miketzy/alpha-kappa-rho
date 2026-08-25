import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const AUTH_KEY = "akr_auth";

// Demo credentials — replace with a real backend later.
const DEMO_USER = {
  username: "admin",
  password: "akrho2026",
  name: "Juan Miguel Santos",
  position: "Grand Chancellor",
  email: "jm.santos@akr.ph",
};

function readSession() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  // Read synchronously from localStorage so there's no auth flicker on load.
  const [user, setUser] = useState(readSession);
  const ready = true;

  function login({ username, password }) {
    if (username === DEMO_USER.username && password === DEMO_USER.password) {
      const session = {
        name: DEMO_USER.name,
        position: DEMO_USER.position,
        email: DEMO_USER.email,
        username: DEMO_USER.username,
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
      setUser(session);
      return { ok: true };
    }
    return { ok: false, error: "Invalid username or password." };
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, logout, demo: DEMO_USER }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
