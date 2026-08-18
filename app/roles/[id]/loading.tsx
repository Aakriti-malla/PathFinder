export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto h-16 max-w-7xl px-6" />
      </div>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-10">
          <div className="h-5 w-24 animate-pulse rounded bg-slate-200" />

          <div className="mt-5 h-10 w-80 animate-pulse rounded bg-slate-200" />

          <div className="mt-4 h-5 w-full max-w-2xl animate-pulse rounded bg-slate-200" />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-2xl bg-white"
            />
          ))}
        </div>
      </main>
    </div>
  );
}