export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <main className="mx-auto flex w-full max-w-xl flex-col items-center justify-center gap-6 rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 via-slate-950 to-black px-8 py-10 text-center shadow-xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-1 text-[11px] font-medium text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Internal tool
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Drag-and-drop page builder
        </h1>
        <p className="text-balance text-sm text-slate-300">
          Build sections, columns, and components visually. Edit HTML, CSS, JS, and custom fields
          for each component.
        </p>
        <a
          href="/builder"
          className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-md transition hover:bg-slate-100"
        >
          Open builder
        </a>
      </main>
    </div>
  );
}
