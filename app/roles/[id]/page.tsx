import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import { getRoleDetails } from "@/app/lib/queries";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RoleDetailsPage({
  params,
}: PageProps) {
  const { id } = await params;

  const role = await getRoleDetails(id);

  if (!role) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-7xl px-6 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-slate-900"
        >
          ← Back to careers
        </Link>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="max-w-3xl">
            <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
              {role.category}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950">
              {role.name}
            </h1>

            <p className="mt-4 text-base leading-7 text-slate-500">
              {role.description}
            </p>

            <div className="mt-7">
              <Link
                href={`/explore?roleId=${role.id}`}
                className="inline-flex items-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
              >
                Explore learning path →
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-6">
            <p className="text-sm font-medium text-slate-500">
              Skill requirements
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              Skills you&apos;ll need
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {role.skills.map((skill) => (
              <div
                key={skill.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {skill.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {skill.category}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    {skill.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-6">
            <p className="text-sm font-medium text-slate-500">
              Learning
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              Recommended resources
            </h2>
          </div>

          {role.resources.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500">
              No resources available yet.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {role.resources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500">
                      {resource.type}
                    </span>

                    <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-900">
                      ↗
                    </span>
                  </div>

                  <h3 className="mt-4 font-semibold text-slate-900">
                    {resource.name}
                  </h3>
                </a>
              ))}
            </div>
          )}
        </section>

        <section className="mt-12 pb-16">
          <div className="mb-6">
            <p className="text-sm font-medium text-slate-500">
              Practice
            </p>

            <h2 className="mt-1 text-2xl font-semibold text-slate-900">
              Recommended projects
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {role.projects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-slate-900">
                    {project.name}
                  </h3>

                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    {project.difficulty}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}