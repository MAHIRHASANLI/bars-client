import Link from "next/link";
import { HiOutlinePlus } from "react-icons/hi2";
import SectionHeading from "@/components/shared/section_heading_component_h2";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string; // Additional custom classes for styling
  desc?: string; // Description text
  addLabel?: string; // Düymənin mətni
}

const TableContainerComponent: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
  addLabel = "Yeni əlavə et",
}) => {
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3 ${className}`}
    >
      {/* Card Header */}
      <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <SectionHeading title={title} description={desc} />

          <Link
            href=""
            className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-(--logo-color) px-5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:shadow-(--logo-color)/30 active:translate-y-0"
          >
            <HiOutlinePlus
              size={18}
              className="transition-transform duration-200 group-hover:rotate-90"
            />
            {addLabel}
          </Link>
      </div>

      {/* Card Body */}
      <div className="border-t border-gray-100 p-4 sm:p-6 dark:border-gray-800">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default TableContainerComponent;