import SearchSection from "@/sections/(main)/search";
import NewProductsSection from "@/sections/shared/new_products_section";
import React from "react";

const SearchContainer = ({ query }: { query: string }) => {
  return (
    <>
      {/*1 Axtarilan mehsullar məhsullar a goz atin*/}
      <SearchSection query={query} />
      {/* Bölmələri vizual olaraq ayıran tam enli xətt */}
      <div className="full-bleed-line" />
      {/*2 Yeni məhsullar a goz atin*/}
      <NewProductsSection />
    </>
  );
};

export default SearchContainer;
