"use client";

import { useState } from "react";
import Link from "next/link";
import { addCustomItem } from "@/lib/customItems";

const FAKULTI = [
  "Fakulti Kejuruteraan",
  "Fakulti Sains Komputer",
  "Fakulti Seni Reka",
  "Fakulti Sains Matematik",
  "Fakulti Komunikasi",
  "Fakulti Kejuruteraan Awam",
  "Fakulti Perniagaan",
  "Fakulti Perubatan",
];

const TOTAL_STEPS = 4;

export default function AddItemPage() {
  const [step, setStep] = useState(1);
  const [nama, setNama] = useState("");
  const [kuantiti, setKuantiti] = useState("");
  const [fakulti, setFakulti] = useState("");
  const [pS, setPS] = useState("");
  const [added, setAdded] = useState(false);

  const namaValid = nama.trim().length > 0;
  const kuantitiValid = /^\d+$/.test(kuantiti) && Number(kuantiti) >= 1;
  const fakultiValid = fakulti !== "";
  const pSValid = pS.trim().length > 0;

  const stepValid = [namaValid, kuantitiValid, fakultiValid, pSValid][
    step - 1
  ];

  function handleSubmit() {
    addCustomItem({
      nama: nama.trim(),
      kuantiti: Number(kuantiti),
      penjual: "Anda",
      fakulti,
      pS: pS.trim(),
    });
    setAdded(true);
  }

  if (added) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 font-sans dark:bg-black">
        <p className="text-lg font-medium text-green-700 dark:text-green-400">
          Item berjaya ditambah!
        </p>
        <Link
          href="/"
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-300"
        >
          Kembali ke halaman utama
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-zinc-500 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          ← Kembali ke halaman utama
        </Link>
        <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Langkah {step} / {TOTAL_STEPS}
          </p>
          <div className="mt-2 h-1 w-full rounded-full bg-zinc-200 dark:bg-zinc-800">
            <div
              className="h-1 rounded-full bg-zinc-900 transition-all dark:bg-zinc-50"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>

          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (step < TOTAL_STEPS) setStep(step + 1);
              else handleSubmit();
            }}
          >
            {step === 1 && (
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="nama"
                  className="text-sm font-medium text-black dark:text-zinc-50"
                >
                  Nama item
                </label>
                <input
                  id="nama"
                  type="text"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="cth. Projektor"
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
                {!namaValid && nama.length > 0 && (
                  <p className="text-sm text-red-600 dark:text-red-400">
                    Nama item tidak boleh kosong.
                  </p>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="kuantiti"
                  className="text-sm font-medium text-black dark:text-zinc-50"
                >
                  Kuantiti
                </label>
                <input
                  id="kuantiti"
                  type="number"
                  min={1}
                  value={kuantiti}
                  onChange={(e) => setKuantiti(e.target.value)}
                  placeholder="cth. 3"
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
                {!kuantitiValid && kuantiti.length > 0 && (
                  <p className="text-sm text-red-600 dark:text-red-400">
                    Kuantiti mestilah nombor sekurang-kurangnya 1.
                  </p>
                )}
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="fakulti"
                  className="text-sm font-medium text-black dark:text-zinc-50"
                >
                  Fakulti lender
                </label>
                <select
                  id="fakulti"
                  value={fakulti}
                  onChange={(e) => setFakulti(e.target.value)}
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                >
                  <option value="" disabled>
                    — Pilih fakulti —
                  </option>
                  {FAKULTI.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {step === 4 && (
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="ps"
                  className="text-sm font-medium text-black dark:text-zinc-50"
                >
                  P/S untuk item
                </label>
                <textarea
                  id="ps"
                  value={pS}
                  onChange={(e) => setPS(e.target.value)}
                  placeholder="cth. Sila pulangkan dalam keadaan asal."
                  rows={4}
                  className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
                />
                {!pSValid && pS.length > 0 && (
                  <p className="text-sm text-red-600 dark:text-red-400">
                    P/S tidak boleh kosong.
                  </p>
                )}
              </div>
            )}

            <div className="mt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
              >
                Kembali
              </button>
              <button
                type="submit"
                disabled={!stepValid}
                className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-300"
              >
                {step < TOTAL_STEPS ? "Seterusnya" : "Add item"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
