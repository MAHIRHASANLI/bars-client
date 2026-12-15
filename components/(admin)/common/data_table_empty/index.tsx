
import { HiOutlineCube } from "react-icons/hi2";

type TableEmptyProps = {
  colSpan: number;
  title?: string;
  description?: string;
};

export default function TableEmptyComponent({
  colSpan,
  title = "Məlumat tapılmadı",
  description = "Axtarış sözünü dəyişərək yenidən cəhd edin.",
}: TableEmptyProps) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-5 py-12 text-center">
        <div className="flex flex-col items-center">
          <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
            <HiOutlineCube className="size-6 text-gray-500" />
          </div>

          <h4 className="text-base font-semibold text-gray-800 dark:text-white">
            {title}
          </h4>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>
      </td>
    </tr>
  );
}
