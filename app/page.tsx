import Header from "./components/Header";
import RoleCard from "./components/RoleCard";
import SearchBar from "./components/SearchBar";
import { getRoles } from "./lib/queries";

export default async function Home() {
  const roles = await getRoles();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-16">
        <section className="text-center">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
              Career exploration powered by relationships
            </span>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              Discover where your skills can take you.
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-500">
              Explore career roles, understand skill dependencies, and
              discover the learning paths that connect them.
            </p>
          </div>

          <SearchBar />
        </section>

        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Explore
              </p>

              <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                Career paths
              </h3>
            </div>

            <span className="text-sm text-slate-400">
              {roles.length} roles
            </span>
          </div>

          {roles.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <h4 className="font-medium text-slate-900">
                No career paths available
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                Seed the database to see available career paths.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {roles.map((role) => (
                <RoleCard key={role.id} role={role} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}