
"use client";

import { useCallback, useMemo, useState } from "react";

import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

import { categoriesColumns } from "../categories_columns";
// import { categoryDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import { CategoryType } from "@/types/links";
import useSearch from "@/hooks/use_search";

export default function TableCategoriesComponent() {
  const [filter, setFilter] = useState<StatusFilter>("all");

  // Ana və alt kateqoriyaları bir siyahıda birləşdiririk
  const flattenedCategories = useMemo(() => {
    const result: CategoryType[] = [];

    // const roots = [...categoryDatas].sort(
    //   (a, b) => a.order - b.order,
    // );

    // roots.forEach((parent) => {
    //   result.push(parent);

    //   const children = [...(parent.children ?? [])].sort(
    //     (a, b) => a.order - b.order,
    //   );

    //   children.forEach((child) => {
    //     result.push(child);
    //   });
    // });

    return result;
  }, []);

  // Axtarış üçün istifadə ediləcək məlumatlar
  const getSearchValue = useCallback(
    (category: CategoryType) =>
      [category.name, category.slug]
        .filter(Boolean)
        .join(" "),
    [],
  );

  const {
    searchQuery,
    setSearchQuery,
    filteredData,
    handleSearch,
  } = useSearch<CategoryType>({
    data: flattenedCategories,
    getSearchValue,
  });

  // Axtarışdan sonra status filtri
  const visibleData = useMemo(
    () =>
      filteredData.filter(
        (category) =>
          filter === "all" ||
          (filter === "active"
            ? category.showInNavbar
            : !category.showInNavbar),
      ),
    [filteredData, filter],
  );

  // Ümumi statistika
  const counts = {
    total: flattenedCategories.length,
    active: flattenedCategories.filter(
      (category) => category.showInNavbar,
    ).length,
    inactive: flattenedCategories.filter(
      (category) => !category.showInNavbar,
    ).length,
  };

  return (
    <div className="space-y-5">
      <DataStatsComponent counts={counts} />

      <DataToolbarComponent
        search={{
          value: searchQuery,
          onChange: setSearchQuery,
          onSubmit: handleSearch,
          placeholder: "Kateqoriya axtar...",
        }}
        filter={{
          value: filter,
          onChange: setFilter,
          labels: {
            active: "Navbar-da göstərilir",
            passive: "Navbar-da göstərilmir",
          },
        }}
        resultCount={visibleData.length}
      />

      <DataTableComponent
        key={`${searchQuery}-${filter}`}
        data={visibleData}
        columns={categoriesColumns}
        getRowKey={(category) => category.id}
        pageSize={20}
      />
    </div>
  );
}
