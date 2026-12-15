import { useMemo, useState, FormEvent } from "react";

type UseSearchProps<T> = {
  data: T[];
  getSearchValue: (item: T) => string;
};

export default function useSearch<T>({
  data,
  getSearchValue,
}: UseSearchProps<T>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    if (!search) return data;

    return data.filter((item) =>
      getSearchValue(item).toLowerCase().includes(search)
    );
  }, [data, searchTerm, getSearchValue]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearchTerm(searchQuery.trim());
  };

  return {
    searchQuery,
    setSearchQuery,
    filteredData,
    handleSearch,
  };
}