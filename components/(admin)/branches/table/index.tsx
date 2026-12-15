"use client";

import { useCallback, useMemo, useState } from "react";

import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

import { branchesDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import { BranchType } from "@/types/links";
import useSearch from "@/hooks/use_search";

import { branchesColumns } from "../branches_columns";

export default function TableBranchesComponent() {
  const [filter, setFilter] = useState<StatusFilter>("all");

  // Axtarış üçün istifadə ediləcək məlumatlar
  const getSearchValue = useCallback(
    (branch: BranchType) =>
      [
        branch.name,
        branch.address,
        branch.district,
        branch.phones,
        branch.workingHours,
        ...branch.services,
      ]
        .filter(Boolean)
        .join(" "),
    [],
  );

  const {
    searchQuery,
    setSearchQuery,
    filteredData,
    handleSearch,
  } = useSearch<BranchType>({
    data: branchesDatas,
    getSearchValue,
  });

  // Axtarışdan sonra status filtri
  const visibleData = useMemo(
    () =>
      filteredData.filter(
        (branch) =>
          filter === "all" ||
          (filter === "active"
            ? branch.isPublished
            : !branch.isPublished),
      ),
    [filteredData, filter],
  );

  // Ümumi statistika
  const counts = {
    total: branchesDatas.length,
    active: branchesDatas.filter((branch) => branch.isPublished).length,
    inactive: branchesDatas.filter((branch) => !branch.isPublished).length,
  };

  return (
    <div className="space-y-5">
      <DataStatsComponent counts={counts} />

      <DataToolbarComponent
        search={{
          value: searchQuery,
          onChange: setSearchQuery,
          onSubmit: handleSearch,
          placeholder: "Filial axtar...",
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
        columns={branchesColumns}
        getRowKey={(branch) => branch.id}
        pageSize={5}
      />
    </div>
  );
}