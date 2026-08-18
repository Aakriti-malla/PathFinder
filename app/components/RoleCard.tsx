import Link from "next/link";

type Role = {
  id: string;
  name: string;
  category: string;
  description: string;
};

export default function RoleCard({ role }: { role: Role }) {
  return (
    <Link
      href={`/roles/${role.id}`}
      className="group block rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg"
    >
      <div className="mb-5 flex items-start justify-between">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {role.category}
        </span>

        <span className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-slate-900">
          →
        </span>
      </div>

      <h3 className="text-lg font-semibold text-slate-900">
        {role.name}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
        {role.description}
      </p>

      <div className="mt-5 text-sm font-medium text-slate-900">
        Explore career →
      </div>
    </Link>
  );
}