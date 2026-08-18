export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto h-16 max-w-7xl px-6" />
      </div>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto h-6 w-40 animate-pulse rounded-full bg-slate-200" />

          <div className="mx-auto mt-6 h-12 max-w-xl animate-pulse rounded-xl bg-slate-200" />

          <div className="mx-auto mt-4 h-5 max-w-lg animate-pulse rounded bg-slate-200" />
        </div>

        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-48 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      </main>
    </div>
  );
}