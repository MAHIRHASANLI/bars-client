"use client";

// React Hook-ları import edirik
import { useCallback, useMemo, useState } from "react";

// Cədvəl və admin panelinin ümumi komponentləri
import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

// Məhsul cədvəlinin sütun konfiqurasiyası
import { productColumns } from "../product_columns";

// Məhsulun TypeScript tipi
import { ProductType } from "@/types/links";

// Axtarış üçün custom Hook
import useSearch from "@/hooks/use_search";

// API-dən məhsulları əldə etmək üçün funksiya
// import { getDataProducts } from "@/api/get_requests";

export default function TableProductsComponent({
  productDatas,
}: {
  productDatas: ProductType[];
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  // Məhsulların hansı məlumatlara görə axtarılacağını müəyyən edirik
  const getSearchValue = useCallback(
    (product: ProductType) =>
      [
        product.title,
        product.subtitle,
        product.slug,
        product.brand?.name,
        product.productCategory?.title,
      ]
        // Boş və null dəyərləri siyahıdan çıxarırıq
        .filter(Boolean)
        // Bütün məlumatları bir mətn formasında birləşdiririk
        .join(" "),
    [],
  );

  // Custom useSearch Hook vasitəsilə axtarış funksionallığını əldə edirik
  const { searchQuery, setSearchQuery, filteredData, handleSearch } =
    useSearch<ProductType>({
      // Axtarış aparılacaq məhsul siyahısı
      data: productDatas,
      // Axtarış zamanı istifadə ediləcək məlumatlar
      getSearchValue,
    });

  // Əvvəlcə axtarış nəticələrini, sonra status filtrini tətbiq edirik
  const visibleData = useMemo(
    () =>
      filteredData.filter(
        (product) =>
          // all seçilibsə, bütün məhsulları göstəririk
          filter === "all" ||
          // active seçilibsə, yalnız yayımda olanları göstəririk
          (filter === "active"
            ? product.isPublished
            : // Əks halda, yayımda olmayanları göstəririk
              !product.isPublished),
      ),

    // Bu dəyərlər dəyişdikdə filtr yenidən hesablanır
    [filteredData, filter],
  );

  // Məhsulların ümumi statistikasını hesablayırıq
  const counts = {
    // Bütün məhsulların sayı
    total: productDatas.length,

    // Yayımda olan məhsulların sayı
    active: productDatas.filter((product) => product.isPublished).length,

    // Yayımda olmayan məhsulların sayı
    inactive: productDatas.filter((product) => !product.isPublished).length,
  };

  return (
    <div className="space-y-5">
      {/* Ümumi, aktiv və deaktiv məhsul statistikasını göstəririk */}
      <DataStatsComponent counts={counts} />

      {/* Axtarış və status filtrinin idarəetmə paneli */}
      <DataToolbarComponent
        search={{
          // Axtarış inputunun hazırkı dəyəri
          value: searchQuery,

          // Input dəyişdikdə yeni dəyəri state-ə yazırıq
          onChange: setSearchQuery,

          // Axtarış əməliyyatını başladırıq
          onSubmit: handleSearch,

          // Input daxilində görünən məlumat
          placeholder: "Məhsul axtar...",
        }}
        filter={{
          // Hazırda seçilmiş status filtri
          value: filter,

          // Filtr dəyişdikdə state yenilənir
          onChange: setFilter,

          // Filtr seçimlərinin görünən adları
          labels: {
            active: "Yayımda",
            passive: "Yayımda deyil",
          },
        }}
        // Filtrdən sonra ekranda qalan məhsulların sayı
        resultCount={visibleData.length}
      />

      {/* Filtrdən keçmiş məhsulları cədvəldə göstəririk */}
      <DataTableComponent
        // Axtarış və ya status dəyişdikdə cədvəlin key-i yenilənir
        key={`${searchQuery}-${filter}`}
        // Cədvələ ötürülən məhsul siyahısı
        data={visibleData}
        // Cədvəlin sütunlarının konfiqurasiyası
        columns={productColumns}
        // Hər sətrin unikal identifikatoru
        getRowKey={(product) => product.id}
        // Bir səhifədə göstəriləcək məhsulların sayı
        pageSize={10}
      />
    </div>
  );
}
