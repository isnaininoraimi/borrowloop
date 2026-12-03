import { items } from "../data/items";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          BorrowLoop
        </h1>
        <button
          type="button"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-300"
        >
          Add item
        </button>
      </header>
      <main className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-4 pb-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
          >
            <h2 className="text-lg font-medium text-black dark:text-zinc-50">
              {item.nama}
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Kuantiti: {item.kuantiti}
            </p>
          </div>
        ))}
      </main>
    </div>
  );
}
