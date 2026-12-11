
"use client";

import { useMemo, useState } from "react";
import { HiOutlineCube, HiOutlineMagnifyingGlass } from "react-icons/hi2";
import TableItemComponent from "../table_item";
import { productDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import { ProductType } from "@/types/links";

type TableProductsProps = {
  data?: ProductType[];
  className?: string;
};

const PAGE_SIZE = 10;

export default function TableProductsComponent({
  data = productDatas,
  className = "",
}: TableProductsProps) {
  // Input-da yazılan, hələ axtarışa göndərilməyən dəyər
  const [searchQuery, setSearchQuery] = useState("");

  // Submit edilərək axtarışa göndərilən dəyər
  const [appliedSearch, setAppliedSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  // Axtarış nəticələri
  const filteredData = useMemo(() => {
    const query = appliedSearch.trim().toLowerCase();

    if (!query) return data;

    return data.filter((item) =>
      [
        item.title,
        item.subtitle,
        item.slug,
        item.productCategory?.title,
        item.brand?.name,
      ].some((value) => value?.toLowerCase().includes(query))
    );
  }, [data, appliedSearch]);

  // Səhifələmə
  const totalPages = Math.max(
    1,
    Math.ceil(filteredData.length / PAGE_SIZE)
  );

  const currentData = filteredData.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  // Axtarışı submit et
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setAppliedSearch(searchQuery.trim());
    setCurrentPage(1);
  };

  return (
    <div
      className={`w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/5 ${className}`}
    >
      {/* Header */}
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#1d2939] dark:text-white">
            Məhsullar
          </h3>

          <p className="mt-1 text-sm text-[#667085] dark:text-gray-400">
            Sistemdəki bütün məhsulların siyahısı
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex w-full gap-2 sm:w-80"
        >
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Məhsul axtar..."
            className="h-10 min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none transition focus:border-(--logo-color) dark:border-gray-700 dark:bg-gray-900 dark:text-white"
          />

          <button
            type="submit"
            className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-(--logo-color) text-white transition-opacity hover:opacity-90 cursor-pointer"
            aria-label="Axtar"
          >
            <HiOutlineMagnifyingGlass size={19} />
          </button>
        </form>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="border-y border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/40">
            <tr>
              {[
                "Şəkil",
                "Məhsul",
                "Tarix",
                "Qiymət",
                "Kateqoriya",
                "Status",
                "Əməliyyatlar",
              ].map((heading) => (
                <th
                  key={heading}
                  className="px-5 py-3 text-sm font-medium text-gray-500 dark:text-gray-400"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {currentData.length > 0 ? (
              currentData.map((product) => (
                <TableItemComponent
                  key={product.id}
                  product={product}
                />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-5 py-12 text-center">
                  <div className="flex flex-col items-center">
                    <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
                      <HiOutlineCube className="size-6 text-gray-500" />
                    </div>

                    <h4 className="text-base font-semibold text-gray-800 dark:text-white">
                      Məlumat tapılmadı
                    </h4>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      Axtarış sözünü dəyişərək yenidən cəhd edin.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Ümumi {filteredData.length} məhsul
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Əvvəlki
          </button>

          <span className="px-2 text-sm text-gray-600 dark:text-gray-300">
            {currentPage} / {totalPages}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            Növbəti
          </button>
        </div>
      </div>
    </div>
  );
}
