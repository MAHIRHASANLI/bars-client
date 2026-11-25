import { Dispatch, SetStateAction } from "react";

// Məhsulların sıralanma seçimlərini müəyyən edir.
const sortOptions = [
  { label: "Məşhur", value: "popular" },
  { label: "Qiymət: ucuzdan bahaya", value: "price-asc" },
  { label: "Qiymət: bahadan ucuza", value: "price-desc" },
];

type Props = {
  sortType: string;
  setSortType: Dispatch<SetStateAction<string>>;
};

const ProductSortComponent = ({
  sortType,
  setSortType,
}: Props) => {
  return (
    <select
      value={sortType}
      onChange={(e) => setSortType(e.target.value)}
      className="h-12 cursor-pointer rounded-sm border border-(--line-color) bg-white px-2 pr-4 text-sm outline-none max-[1000px]:order-1 max-[1000px]:w-full"
    >
      {sortOptions.map(({ label, value }) => (
        <option key={value} value={value}>
          {label}
        </option>
      ))}
    </select>
  );
};

export default ProductSortComponent;