export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto h-16 max-w-7xl px-6" />
      </div>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />

        <div className="mt-10 h-10 w-96 max-w-full animate-pulse rounded bg-slate-200" />

        <div className="mt-4 h-5 w-125 max-w-full animate-pulse rounded bg-slate-200" />

        <div className="mt-10 space-y-5">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      </main>
    </div>
  );
}