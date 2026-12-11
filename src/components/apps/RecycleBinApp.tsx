"use client";

import React from "react";
import { RotateCcw, Trash2 } from "lucide-react";
import { useOS } from "@/context/OSContext";

export function RecycleBinApp() {
  const { recycleBinItems, restoreRecycleItem, emptyRecycleBin, resetRecycleBin } = useOS();

  return (
    <div className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-emerald-400">
            SYSTEM ARCHIVE
          </p>
          <h1 className="text-xl font-bold text-white">Recycle Bin</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetRecycleBin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-cyan-400/50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reload Archive
          </button>

          <button
            type="button"
            disabled={recycleBinItems.length === 0}
            onClick={emptyRecycleBin}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/15 px-3 py-1.5 font-mono text-xs text-rose-200 hover:bg-rose-500/25 disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Empty Bin
          </button>
        </div>
      </div>

      {recycleBinItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
          <Trash2 className="h-9 w-9 text-slate-600" />
          <p className="mt-3 font-mono text-sm font-semibold text-slate-200">
            Recycle Bin is empty
          </p>
          <p className="mt-1 text-xs text-slate-400">
            All temporary system log artifacts have been cleared.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {recycleBinItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/65 p-3.5"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-white">{item.name}</span>
                  <span className="rounded border border-slate-700 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                    {item.type} · {item.size}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{item.note}</p>
              </div>

              <button
                type="button"
                onClick={() => restoreRecycleItem(item.id)}
                className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-200 hover:bg-emerald-500/20 cursor-pointer"
              >
                Remove Entry
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
