"use client";

import type { MemoType } from "./types";

const OPTIONS: { value: MemoType; label: string }[] = [
  { value: "CASH", label: "Cash Memo" },
  { value: "DEBIT", label: "Debit Memo" },
];

/**
 * Per-user choice of the label printed at the top-left of invoices.
 * Cash Memo is the default for every user.
 */
export default function MemoTypeRadio({
  name,
  value,
  onChange,
  disabled,
}: {
  /** Unique per form so several open forms don't share one radio group. */
  name: string;
  value: MemoType;
  onChange: (v: MemoType) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white px-3 py-2.5 sm:col-span-2">
      <div>
        <p className="text-sm font-medium text-slate-700">Memo type on invoice</p>
        <p className="mt-0.5 text-xs text-slate-500">
          Printed at the top-left of this user&apos;s invoices.
        </p>
      </div>
      <div role="radiogroup" aria-label="Memo type on invoice" className="flex shrink-0 gap-4">
        {OPTIONS.map((opt) => (
          <label
            key={opt.value}
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-700 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50"
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              disabled={disabled}
              className="h-4 w-4 accent-indigo-600"
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}
