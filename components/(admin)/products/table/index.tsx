"use client";

// React Hook-ları import edirik
import { useCallback, useMemo, useState } from "react";

import { showToast } from "@/components/shared/toast";
// Cədvəl və admin panelinin ümumi komponentləri
import DataTableComponent from "../../common/data_table";
import DataStatsComponent from "../../common/data_stats";
import DataToolbarComponent from "../../common/data_toolbar";
import { StatusFilter } from "../../common/status_filter";

// Məhsul cədvəlinin sütun konfiqurasiyası

// Axtarış üçün custom Hook
import useSearch from "@/hooks/use_search";
import { ProductAdminListItemDtoType } from "@/types/product";
import { getProductColumns } from "../product_columns";
import RemoveModalComponent from "../../common/remove_modal";
import { deleteDataProductAdmin } from "@/api/products_request";

// API-dən məhsulları əldə etmək üçün funksiya
// import { getDataProducts } from "@/api/get_requests";

export default function TableProductsComponent({
  productDatas,
}: {
  productDatas: ProductAdminListItemDtoType[];
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const [products, setProducts] = useState(productDatas);
  const [selected, setSelected] = useState<ProductAdminListItemDtoType | null>(
    null,
  );
  // Məhsulların hansı məlumatlara görə axtarılacağını müəyyən edirik
  const getSearchValue = useCallback(
    (product: ProductAdminListItemDtoType) =>
      [product.title].filter(Boolean).join(" "),
    [],
  );

  // Custom useSearch Hook vasitəsilə axtarış funksionallığını əldə edirik
  const { searchQuery, setSearchQuery, filteredData, handleSearch } =
    useSearch<ProductAdminListItemDtoType>({
      // Axtarış aparılacaq məhsul siyahısı
      data: products,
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


  // Zibil qutusu yalnız modalı açır
  const handleDelete = (product: ProductAdminListItemDtoType) =>
    setSelected(product);

  // "Bəli, sil" basılanda silinir
  const handleConfirmDelete = async () => {
    if (!selected) return;
    const { id } = selected;
    setSelected(null); // ikinci klikin qarşısını alır

    try {
      await deleteDataProductAdmin(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast("Məhsul silindi", undefined, "success");
    } catch {
      showToast("Məhsul silinmədi", undefined, "error");
    }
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
        columns={getProductColumns(handleDelete)}
        // Hər sətrin unikal identifikatoru
        getRowKey={(product) => product.id}
        // Bir səhifədə göstəriləcək məhsulların sayı
        pageSize={10}
      />
      {selected && (
        <RemoveModalComponent
          title="Məhsulu silmək istəyirsiniz?"
          description={`"${selected.title}" silinəcək. Bu əməliyyatı geri qaytarmaq mümkün olmayacaq.`}
          onClose={() => setSelected(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
}
