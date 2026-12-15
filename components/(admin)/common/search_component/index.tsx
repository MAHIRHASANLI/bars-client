"use client";

import { SubmitEvent } from "react";
import { HiOutlineMagnifyingGlass } from "react-icons/hi2";

type SearchProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
  placeholder?: string;
};

export default function SearchComponent({
  value,
  onChange,
  onSubmit,
  placeholder = "Axtar...",
}: SearchProps) {
  return (
    <form onSubmit={onSubmit} className="flex w-full gap-2 sm:w-80">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-10 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none transition focus:border-(--logo-color) dark:border-gray-700 dark:bg-gray-900 dark:text-white"
      />

      <button
        type="submit"
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-(--logo-color) text-white transition-opacity hover:opacity-90"
        aria-label="Axtar"
      >
        <HiOutlineMagnifyingGlass size={19} />
      </button>
    </form>
  );
}