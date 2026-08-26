import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const AUTH_KEY = "akr_auth"; // current logged-in session
const ADMINS_KEY = "akr_admins"; // registry of admin accounts (pending/approved/rejected)

// Built-in super admin. Always approved so there is someone who can approve others.
// NOTE: This is a client-side demo. Passwords are stored in localStorage in plain
// text — fine for a prototype, but move auth + password hashing to a real backend
// before using this for anything real.
const SUPER_ADMIN = {
  id: "adm-super",
  name: "Juan Miguel Santos",
  position: "Grand Chancellor",
  email: "jm.santos@akr.ph",
  username: "admin",
  password: "akrho2026",
  role: "super",
  status: "approved",
  requestedAt: "2026-01-01T00:00:00.000Z",
  decidedAt: "2026-01-01T00:00:00.000Z",
  decidedBy: "System",
};

// Short unique id without external deps (Math.random is fine client-side).
function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
}

function readSession() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadAdmins() {
  try {
    const raw = localStorage.getItem(ADMINS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    // Guarantee the super admin always exists (e.g. if storage was cleared/edited).
    if (!list.some((a) => a.username?.toLowerCase() === SUPER_ADMIN.username)) {
      return [SUPER_ADMIN, ...list];
    }
    return list;
  } catch {
    return [SUPER_ADMIN];
  }
}

export function AuthProvider({ children }) {
  // Read synchronously from localStorage so there's no auth flicker on load.
  const [user, setUser] = useState(readSession);
  const [admins, setAdmins] = useState(loadAdmins);
  const ready = true;

  // Persist the admin registry whenever it changes.
  useEffect(() => {
    localStorage.setItem(ADMINS_KEY, JSON.stringify(admins));
  }, [admins]);

  function login({ username, password }) {
    const uname = (username || "").trim().toLowerCase();
    const acct = admins.find((a) => a.username.toLowerCase() === uname);

    if (!acct || acct.password !== password) {
      return { ok: false, error: "Invalid username or password." };
    }
    if (acct.status === "pending") {
      return {
        ok: false,
        error: "Your admin account is still awaiting approval by a Grand Council officer.",
      };
    }
    if (acct.status === "rejected") {
      return {
        ok: false,
        error: "Your admin request was declined. Please contact a Grand Council officer.",
      };
    }

    const session = {
      id: acct.id,
      name: acct.name,
      position: acct.position,
      email: acct.email,
      username: acct.username,
      role: acct.role,
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    setUser(session);
    return { ok: true };
  }

  // Public self-registration. Creates a PENDING admin account that an existing
  // admin must approve before it can sign in.
  function register({ name, email, username, password, position }) {
    const cleanName = (name || "").trim();
    const cleanEmail = (email || "").trim();
    const cleanUser = (username || "").trim();

    if (!cleanName || !cleanEmail || !cleanUser || !password) {
      return { ok: false, error: "Please fill in all required fields." };
    }
    if (cleanUser.length < 3) {
      return { ok: false, error: "Username must be at least 3 characters." };
    }
    if (password.length < 6) {
      return { ok: false, error: "Password must be at least 6 characters." };
    }
    if (admins.some((a) => a.username.toLowerCase() === cleanUser.toLowerCase())) {
      return { ok: false, error: "That username is already taken." };
    }
    if (admins.some((a) => a.email.toLowerCase() === cleanEmail.toLowerCase())) {
      return { ok: false, error: "That email is already registered." };
    }

    const account = {
      id: uid("adm"),
      name: cleanName,
      email: cleanEmail,
      username: cleanUser,
      password,
      position: (position || "").trim() || "Member",
      role: "admin",
      status: "pending",
      requestedAt: new Date().toISOString(),
      decidedAt: null,
      decidedBy: null,
    };
    setAdmins((prev) => [account, ...prev]);
    return { ok: true };
  }

  // Approve / reject a pending (or previously decided) request.
  function decide(id, status) {
    setAdmins((prev) =>
      prev.map((a) =>
        a.id === id && a.role !== "super"
          ? {
              ...a,
              status,
              decidedAt: new Date().toISOString(),
              decidedBy: user?.name || "Admin",
            }
          : a,
      ),
    );
  }

  const approveAdmin = (id) => decide(id, "approved");
  const rejectAdmin = (id) => decide(id, "rejected");

  // Permanently delete an account (the super admin can never be removed).
  function removeAdmin(id) {
    setAdmins((prev) => prev.filter((a) => a.id !== id || a.role === "super"));
  }

  function logout() {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  }

  const pendingCount = useMemo(
    () => admins.filter((a) => a.status === "pending").length,
    [admins],
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        ready,
        login,
        logout,
        register,
        admins,
        approveAdmin,
        rejectAdmin,
        removeAdmin,
        pendingCount,
        demo: { username: SUPER_ADMIN.username, password: SUPER_ADMIN.password },
      }}
    >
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
