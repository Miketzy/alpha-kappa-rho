import { useState } from "react";
import { useNavigate, Navigate, Link } from "react-router-dom";
import {
  Lock,
  User,
  Mail,
  Award,
  Eye,
  EyeOff,
  UserPlus,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";
import { ORG } from "../data/seed";

const EMPTY = { name: "", position: "", email: "", username: "", password: "", confirm: "" };

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (user) return <Navigate to="/" replace />;

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function submit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    // Simulate a brief network call.
    setTimeout(() => {
      const res = register({
        name: form.name,
        position: form.position,
        email: form.email,
        username: form.username,
        password: form.password,
      });
      setLoading(false);
      if (res.ok) {
        setDone(true);
      } else {
        setError(res.error);
      }
    }, 500);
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
            Admin Registration
          </p>
        </div>

        {done ? (
          <div className="card p-6 text-center sm:p-8">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 ring-1 ring-inset ring-emerald-500/30">
              <CheckCircle2 size={28} className="text-emerald-400" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-white">Request submitted!</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Your admin account is now <span className="font-semibold text-amber-300">pending approval</span>.
              A Grand Council officer will review your request. You can sign in once you’ve been approved.
            </p>
            <button
              onClick={() => navigate("/login")}
              className="btn-primary mt-6 w-full"
            >
              Back to Sign In
            </button>
          </div>
        ) : (
          <div className="card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-white">Request admin access</h2>
            <p className="mt-1 text-sm text-zinc-400">
              Create an account. It becomes active after an admin approves it.
            </p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <Field
                label="Full Name"
                icon={User}
                placeholder="Juan dela Cruz"
                value={form.name}
                onChange={(v) => set("name", v)}
                autoComplete="name"
                required
              />
              <Field
                label="Position / Title"
                icon={Award}
                placeholder="e.g. Secretary, Member"
                value={form.position}
                onChange={(v) => set("position", v)}
              />
              <Field
                label="Email"
                icon={Mail}
                type="email"
                placeholder="you@akr.ph"
                value={form.email}
                onChange={(v) => set("email", v)}
                autoComplete="email"
                required
              />
              <Field
                label="Username"
                icon={User}
                placeholder="Choose a username"
                value={form.username}
                onChange={(v) => set("username", v)}
                autoComplete="username"
                required
              />

              <div>
                <label className="label">Password <span className="text-akr-400">*</span></label>
                <div className="relative">
                  <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    className="input px-9"
                    type={show ? "text" : "password"}
                    placeholder="At least 6 characters"
                    value={form.password}
                    autoComplete="new-password"
                    onChange={(e) => set("password", e.target.value)}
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

              <Field
                label="Confirm Password"
                icon={Lock}
                type={show ? "text" : "password"}
                placeholder="Re-enter password"
                value={form.confirm}
                onChange={(v) => set("confirm", v)}
                autoComplete="new-password"
                required
              />

              {error && (
                <p className="rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300 ring-1 ring-inset ring-red-500/20">
                  {error}
                </p>
              )}

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                <UserPlus size={16} />
                {loading ? "Submitting…" : "Submit Request"}
              </button>
            </form>

            <Link
              to="/login"
              className="mt-4 flex items-center justify-center gap-1.5 text-xs text-zinc-400 transition hover:text-akr-300"
            >
              <ArrowLeft size={13} /> Already approved? Sign in
            </Link>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-zinc-600">
          © {ORG.founded}–2026 {ORG.name} · {ORG.council}
        </p>
      </div>
    </div>
  );
}

function Field({ label, icon: Icon, value, onChange, type = "text", placeholder, required, autoComplete }) {
  return (
    <div>
      <label className="label">
        {label}
        {required && <span className="text-akr-400"> *</span>}
      </label>
      <div className="relative">
        <Icon size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input
          className="input pl-9"
          type={type}
          placeholder={placeholder}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          required={required}
        />
      </div>
    </div>
  );
}
