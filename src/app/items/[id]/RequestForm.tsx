"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Props = {
  minDate: string;
};

function formatDateMalay(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("ms-MY", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function RequestForm({ minDate }: Props) {
  const [startDate, setStartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const startError = useMemo(() => {
    if (!startDate) return null;
    if (startDate < minDate) return "Tarikh mula tidak boleh sebelum hari ini.";
    return null;
  }, [startDate, minDate]);

  const returnError = useMemo(() => {
    if (!returnDate) return null;
    if (startDate && returnDate < startDate)
      return "Tarikh pulang tidak boleh sebelum tarikh mula.";
    return null;
  }, [returnDate, startDate]);

  const isValid = Boolean(
    startDate &&
      returnDate &&
      !startError &&
      !returnError &&
      startDate >= minDate
  );

  if (submitted) {
    return (
      <div className="mt-6 flex flex-col gap-4">
        <p className="text-lg font-medium text-green-700 dark:text-green-400">
          Request dihantar
        </p>
        <Link
          href="/"
          className="inline-block w-fit rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          Kembali
        </Link>
      </div>
    );
  }

  return (
    <form
      className="mt-6 flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (isValid) setSubmitted(true);
      }}
    >
      <div className="flex flex-col gap-1">
        <label
          htmlFor="start-date"
          className="text-sm font-medium text-black dark:text-zinc-50"
        >
          Start date
        </label>
        <input
          id="start-date"
          type="date"
          min={minDate}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        />
        {startError && (
          <p className="text-sm text-red-600 dark:text-red-400">{startError}</p>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <label
          htmlFor="return-date"
          className="text-sm font-medium text-black dark:text-zinc-50"
        >
          Return date
        </label>
        <input
          id="return-date"
          type="date"
          min={startDate || minDate}
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50"
        />
        {returnError && (
          <p className="text-sm text-red-600 dark:text-red-400">
            {returnError}
          </p>
        )}
      </div>
      {startDate && returnDate && isValid && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Tempoh: {formatDateMalay(startDate)} — {formatDateMalay(returnDate)}
        </p>
      )}
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => alert("Akan datang")}
          className="rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          Chat lender
        </button>
        <button
          type="submit"
          disabled={!isValid}
          className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-300"
        >
          Submit request
        </button>
      </div>
    </form>
  );
}
