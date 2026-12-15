"use client";

import { useCallback, useMemo, useState } from "react";

import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

import { productColumns } from "../product_columns";
import { productDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import { ProductType } from "@/types/links";
import useSearch from "@/hooks/use_search";

export default function TableProductsComponent() {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const getSearchValue = useCallback(
    (product: ProductType) =>
      [
        product.title,
        product.subtitle,
        product.slug,
        product.brand?.name,
        product.productCategory?.title,
      ]
        .filter(Boolean)
        .join(" "),
    [],
  );

  const { searchQuery, setSearchQuery, filteredData, handleSearch } =
    useSearch<ProductType>({
      data: productDatas,
      getSearchValue,
    });

  // Əvvəl axtarış, sonra status filtri
  const visibleData = useMemo(
    () =>
      filteredData.filter(
        (product) =>
          filter === "all" ||
          (filter === "active" ? product.isPublished : !product.isPublished),
      ),
    [filteredData, filter],
  );

  // Ümumi statistika
  const counts = {
    total: productDatas.length,
    active: productDatas.filter((product) => product.isPublished).length,
    inactive: productDatas.filter((product) => !product.isPublished).length,
  };

  return (
    <div className="space-y-5">
      <DataStatsComponent counts={counts} />

      <DataToolbarComponent
        search={{
          value: searchQuery,
          onChange: setSearchQuery,
          onSubmit: handleSearch,
          placeholder: "Məhsul axtar...",
        }}
        filter={{
          value: filter,
          onChange: setFilter,
          labels: { active: "Yayımda", passive: "Yayımda deyil" },
        }}
        resultCount={visibleData.length}
      />

      <DataTableComponent
        key={`${searchQuery}-${filter}`}
        data={visibleData}
        columns={productColumns}
        getRowKey={(product) => product.id}
        pageSize={10}
      />
    </div>
  );
}