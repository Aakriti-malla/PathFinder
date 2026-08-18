import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <div>
          <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900">
            PathFinder
          </Link>
          <p className="text-xs text-slate-500">
            Explore your career path
          </p>
        </div>

        <nav className="flex items-center gap-6 text-sm">
          <Link
            href="/"
            className="font-medium text-slate-900"
          >
            Dashboard
          </Link>

          <a
            href="/explore"
            className="text-slate-500 transition hover:text-slate-900"
          >
            Explore
          </a>
        </nav>
      </div>
    </header>
  );
}