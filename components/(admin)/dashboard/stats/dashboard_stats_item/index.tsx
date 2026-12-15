"use client";

import { useEffect, useMemo, useState } from "react";
import { IconType } from "react-icons";

export type DashboardStat = {
  title: string;
  value: string;
  icon: IconType;
  note: string;
  change?: string;
  index?: number; // kartlar arası gecikmə üçün (ixtiyari)
};

const COUNT_DURATION = 1200; // ms
const STAGGER = 100; // ms

// "$1,250.5K" -> { prefix: "$", number: 1250.5, decimals: 1, suffix: "K", grouped: true }
const parseValue = (value: string) => {
  const match = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  const [, prefix, numStr, suffix] = match;
  const clean = numStr.replace(/,/g, "");
  const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;

  return {
    prefix,
    suffix,
    number: parseFloat(clean),
    decimals,
    grouped: numStr.includes(","),
  };
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const DashboardStatsItemComponent = ({
  title,
  value,
  icon: Icon,
  note,
  change,
  index = 0,
}: DashboardStat) => {
  const isNegative = change?.startsWith("-");
  const parsed = useMemo(() => parseValue(value), [value]);

  // Animasiya irəliləyişi hansı value üçün olduğunu da saxlayır
  const [anim, setAnim] = useState({ key: value, progress: 0 });
  const progress = anim.key === value ? anim.progress : 0;

  useEffect(() => {
    if (!parsed) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const delay = reduceMotion ? 0 : index * STAGGER;

    let frame = 0;
    let start: number | null = null;

    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start - delay;

      if (elapsed < 0) {
        frame = requestAnimationFrame(tick);
        return;
      }

      const p = reduceMotion ? 1 : Math.min(elapsed / COUNT_DURATION, 1);
      setAnim({ key: value, progress: p });

      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [parsed, value, index]);

  const current = parsed ? parsed.number * easeOutCubic(progress) : 0;

  const formatted = parsed
    ? `${parsed.prefix}${current.toLocaleString("en-US", {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
        useGrouping: parsed.grouped,
      })}${parsed.suffix}`
    : value;

  return (
    <div
      className="stat-card-in group cursor-pointer rounded-2xl border border-[#e4e7ec] bg-white p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-(--logo-color)/40 hover:shadow-xl dark:border-gray-800 dark:bg-white/5 dark:hover:border-(--logo-color)/50 dark:hover:bg-white/10"
      style={{ animationDelay: `${index * STAGGER}ms` }}
    >
      <style>{`
        @keyframes stat-card-in {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .stat-card-in {
          animation: stat-card-in 500ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
        }
        @media (prefers-reduced-motion: reduce) {
          .stat-card-in { animation: none; }
        }
      `}</style>

      <div className="flex size-12 items-center justify-center rounded-xl bg-[#f2f4f7] text-[#1d2939] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-(--logo-color) group-hover:text-white group-hover:shadow-md dark:bg-gray-800 dark:text-white">
        <Icon size={24} />
      </div>

      <p className="mt-5 text-sm text-[#667085] transition-colors duration-300 group-hover:text-[#1d2939] dark:text-gray-400 dark:group-hover:text-gray-200">
        {title}
      </p>

      <h3
        aria-label={value}
        className="mt-1 text-3xl font-bold tabular-nums text-[#1d2939] dark:text-white"
      >
        {formatted}
      </h3>

      <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#667085] dark:text-gray-400">
        {change && (
          <span
            className={`rounded-full px-2.5 py-1 text-sm font-medium transition-transform duration-300 group-hover:scale-105 ${
              isNegative
                ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400"
                : "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
            }`}
          >
            {change}
          </span>
        )}
        {note}
      </p>
    </div>
  );
};

export default DashboardStatsItemComponent;   