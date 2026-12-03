import Link from "next/link";
import { items } from "../../../data/items";
import RequestForm from "./RequestForm";

export default async function ItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = items.find((i) => i.id === Number(id));

  if (!item) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-50 font-sans dark:bg-black">
        <h1 className="text-2xl font-semibold text-black dark:text-zinc-50">
          Item tidak dijumpai
        </h1>
        <Link
          href="/"
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          Kembali
        </Link>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-zinc-500 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Kembali
        </Link>
        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
            {item.nama}
          </h1>
          <dl className="mt-4 flex flex-col gap-2 text-sm">
            <div className="flex gap-2">
              <dt className="font-medium text-black dark:text-zinc-50">
                Kuantiti:
              </dt>
              <dd className="text-zinc-600 dark:text-zinc-400">
                {item.kuantiti}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-black dark:text-zinc-50">
                Penjual:
              </dt>
              <dd className="text-zinc-600 dark:text-zinc-400">
                {item.penjual}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-black dark:text-zinc-50">
                Fakulti:
              </dt>
              <dd className="text-zinc-600 dark:text-zinc-400">
                {item.fakulti}
              </dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-black dark:text-zinc-50">
                P/S:
              </dt>
              <dd className="text-zinc-600 dark:text-zinc-400">{item.pS}</dd>
            </div>
          </dl>
          <RequestForm minDate={today} />
        </div>
      </div>
    </div>
  );
}
