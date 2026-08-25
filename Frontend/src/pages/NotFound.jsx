import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Logo from "../components/Logo";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink-950 px-4 text-center">
      <div className="animate-fade-in">
        <Logo size={64} className="mx-auto" />
        <p className="mt-6 text-6xl font-bold text-akr-500">404</p>
        <h1 className="mt-2 text-xl font-semibold text-white">Page not found</h1>
        <p className="mt-1 text-sm text-zinc-400">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn-primary mt-6 inline-flex">
          <Home size={16} /> Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
