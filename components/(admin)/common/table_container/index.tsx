"use client";
import { HiOutlinePlus } from "react-icons/hi2";
import SectionHeading from "@/components/shared/section_heading_component_h2";
import { usePathname } from "next/navigation";
import ButtonAdminComponent from "../button";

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
  desc,
  addLabel = "Yeni əlavə et",
}) => {
  const pathname = usePathname();

  const pathSegments = pathname.split("/").filter(Boolean);

  const createUrl =
    pathSegments.length === 2 ? `/${pathSegments.join("/")}/create` : "";
  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3 ${className}`}
    >
      {/* Card Header */}
      <div className="flex flex-col gap-4 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <SectionHeading title={title} description={desc} />

        {createUrl && (
          <ButtonAdminComponent
            href={createUrl}
            icon={
              <HiOutlinePlus
                size={18}
                className="transition-transform duration-200 group-hover:rotate-90"
              />
            }
          >
            {addLabel}
          </ButtonAdminComponent>
        )}
      </div>

      {/* Card Body */}
      <div className="border-t border-gray-100 p-4 sm:p-6 dark:border-gray-800">
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default TableContainerComponent;
