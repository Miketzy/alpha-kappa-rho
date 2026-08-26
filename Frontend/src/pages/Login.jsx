import { useState } from "react";
import { useNavigate, useLocation, Navigate, Link } from "react-router-dom";
import { Lock, User, ShieldCheck, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
import { ORG } from "../data/seed";

export default function Login() {
  const { user, login, demo } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    // Simulate a brief network call.
    setTimeout(() => {
      const res = login(form);
      setLoading(false);
      if (res.ok) {
        const to = location.state?.from?.pathname || "/";
        navigate(to, { replace: true });
      } else {
        setError(res.error);
      }
    }, 500);
  }

  function fillDemo() {
    setForm({ username: demo.username, password: demo.password });
    setError("");
  }

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 px-4 py-10">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-akr-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-akr-700/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={96} />
          <h1 className="mt-4 text-2xl font-bold text-white">{ORG.name}</h1>
          <p className="text-sm font-medium text-akr-400">{ORG.council}</p>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
            {ORG.tagline}
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest text-zinc-600">
            Admin Dashboard
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-white">Welcome back, Brod</h2>
          <p className="mt-1 text-sm text-zinc-400">Sign in to manage the council.</p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="label">Username</label>
              <div className="relative">
                <User size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  className="input pl-9"
                  placeholder="admin"
                  value={form.username}
                  autoComplete="username"
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  className="input px-9"
                  type={show ? "text" : "password"}
                  placeholder="••••••••"
                  value={form.password}
                  autoComplete="current-password"
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300 ring-1 ring-inset ring-red-500/20">
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <button
            onClick={fillDemo}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-ink-700 px-3 py-2 text-xs text-zinc-400 transition hover:border-akr-500/40 hover:text-akr-300"
          >
            <ShieldCheck size={14} />
            Use demo credentials ({demo.username} / {demo.password})
          </button>

          <p className="mt-4 border-t border-ink-700/70 pt-4 text-center text-sm text-zinc-400">
            Want to become an admin?{" "}
            <Link to="/register" className="font-semibold text-akr-400 transition hover:text-akr-300">
              Register here
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-600">
          © {ORG.founded}–2026 {ORG.name} · {ORG.council}
        </p>
      </div>
    </div>
  );
}
