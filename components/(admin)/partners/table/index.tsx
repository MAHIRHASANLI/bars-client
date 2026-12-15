
"use client";

import { useCallback, useMemo, useState } from "react";

import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

import { partnerColumns, PartnerType } from "../partner_columns";
import { partnerDatas } from "@/api/linklerin_muveqqeti_yerlesmesi";
import useSearch from "@/hooks/use_search";

export default function TablePartnersComponent() {
  const [filter, setFilter] = useState<StatusFilter>("all");

  // Axtarış üçün istifadə ediləcək məlumatlar
  const getSearchValue = useCallback(
    (partner: PartnerType) =>
      [
        partner.name,
        partner.slug,
        partner.legalName,
        partner.country,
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
  } = useSearch<PartnerType>({
    data: partnerDatas,
    getSearchValue,
  });

  // Axtarışdan sonra status filtri
  const visibleData = useMemo(
    () =>
      filteredData.filter(
        (partner) =>
          filter === "all" ||
          (filter === "active"
            ? partner.isPublished
            : !partner.isPublished),
      ),
    [filteredData, filter],
  );

  // Ümumi statistika
  const counts = {
    total: partnerDatas.length,
    active: partnerDatas.filter((partner) => partner.isPublished).length,
    inactive: partnerDatas.filter((partner) => !partner.isPublished).length,
  };

  return (
    <div className="space-y-5">
      <DataStatsComponent counts={counts} />

      <DataToolbarComponent
        search={{
          value: searchQuery,
          onChange: setSearchQuery,
          onSubmit: handleSearch,
          placeholder: "Tərəfdaş axtar...",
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
        columns={partnerColumns}
        getRowKey={(partner) => partner.id}
        pageSize={10}
      />
    </div>
  );
}
