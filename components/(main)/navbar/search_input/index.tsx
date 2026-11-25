"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { FiSearch } from "react-icons/fi";

const SearchInputComponent = ({
  placeholder = "Axtar",
}: {
  placeholder?: string;
}) => {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const searchValue = query.trim();

    if (!searchValue) return;

    router.push(`/search?query=${encodeURIComponent(searchValue)}`);
    setQuery("")
  }

  return (
    <form className="relative max-w-full" onSubmit={handleSearchSubmit}>
      <FiSearch className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-(--secondary-color)" />

      <input
        className="max-[1000px]:w-full rounded-4xl bg-(--main-color) px-4 py-1.5 pl-9 text-gray-500 placeholder:text-sm placeholder:text-(--secondary-color) focus:bg-white focus:outline-none focus:ring-1 focus:ring-(--logo-color)"
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  );
};

export default SearchInputComponent;
