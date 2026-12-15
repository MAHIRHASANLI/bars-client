
"use client";

import { useCallback, useMemo, useState } from "react";

import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

import { brandColumns } from "../brand_columns";
import { brandDatas, BrandType } from "@/api/linklerin_muveqqeti_yerlesmesi";
import useSearch from "@/hooks/use_search";

export default function TableBrandsComponent() {
  const [filter, setFilter] = useState<StatusFilter>("all");

  // Axtarış üçün istifadə ediləcək məlumatlar
  const getSearchValue = useCallback(
    (brand: BrandType) =>
      [brand.name, brand.slug]
        .filter(Boolean)
        .join(" "),
    [],
  );

  const {
    searchQuery,
    setSearchQuery,
    filteredData,
    handleSearch,
  } = useSearch<BrandType>({
    data: brandDatas,
    getSearchValue,
  });

  // Axtarışdan sonra status filtri
  const visibleData = useMemo(
    () =>
      filteredData.filter(
        (brand) =>
          filter === "all" ||
          (filter === "active"
            ? brand.isPublished
            : !brand.isPublished),
      ),
    [filteredData, filter],
  );

  // Ümumi statistika
  const counts = {
    total: brandDatas.length,
    active: brandDatas.filter((brand) => brand.isPublished).length,
    inactive: brandDatas.filter((brand) => !brand.isPublished).length,
  };

  return (
    <div className="space-y-5">
      <DataStatsComponent counts={counts} />

      <DataToolbarComponent
        search={{
          value: searchQuery,
          onChange: setSearchQuery,
          onSubmit: handleSearch,
          placeholder: "Brend axtar...",
        }}
        filter={{
          value: filter,
          onChange: setFilter,
          labels: {
            active: "Yayımda",
            passive: "Yayımda deyil",
          },
        }}
        resultCount={visibleData.length}
      />

      <DataTableComponent
        key={`${searchQuery}-${filter}`}
        data={visibleData}
        columns={brandColumns}
        getRowKey={(brand) => brand.id}
        pageSize={10}
      />
    </div>
  );
}
