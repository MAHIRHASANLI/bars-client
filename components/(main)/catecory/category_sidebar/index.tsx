import { useState } from "react";
import CategoryFilterPanelComponent from "./category_filter_panel";
import { PriceRange } from "@/sections/(main)/category/category_campaign";
import { CategoryWithProductType } from "@/types/category";

const CategorySidebarComponent = ({
  category,
  setPriceRange,
}: {
  category: CategoryWithProductType;
  setPriceRange: React.Dispatch<React.SetStateAction<PriceRange>>;
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false); // yalnız mobile üçün

  // Alt kateqoriyadayıqsa parent-i, yoxsa özünü göstəririk
  const currentCategory = category.parent ?? category;

  return (
    <aside className="sticky top-4 self-start max-[1000px]:static max-[1000px]:self-stretch">
      <button
        type="button"
        onClick={() => setIsFilterOpen(true)}
        aria-expanded={isFilterOpen}
        className="hidden h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-sm border border-(--logo-color) bg-white text-sm font-medium text-(--logo-color) max-[1000px]:flex"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M4 7h16M7 12h10M10 17h4" />
        </svg>
        Filtr
      </button>

      <CategoryFilterPanelComponent
        setPriceRange={setPriceRange}
        isFilterOpen={isFilterOpen}
        setIsFilterOpen={setIsFilterOpen}
        currentCategory={currentCategory}
      />
    </aside>
  );
};

export default CategorySidebarComponent;