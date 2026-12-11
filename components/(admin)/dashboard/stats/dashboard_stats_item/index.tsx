import { IconType } from "react-icons";

export type DashboardStat = {
  title: string;
  value: string;
  icon: IconType;
  note: string;
  change?: string;
};

const DashboardStatsItemComponent = ({ title, value, icon: Icon, note, change }: DashboardStat) => {
  return (
    <div className="group cursor-pointer rounded-2xl border border-[#e4e7ec] bg-white p-6 transition-shadow duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-white/5">
  <div className="flex size-12 items-center justify-center rounded-xl bg-[#f2f4f7] text-[#1d2939] transition-colors duration-300 group-hover:bg-(--logo-color) group-hover:text-white dark:bg-gray-800 dark:text-white">
    <Icon size={24} />
  </div>

  <p className="mt-5 text-sm text-[#667085] dark:text-gray-400">{title}</p>

  <h3 className="mt-1 text-3xl font-bold text-[#1d2939] dark:text-white">
    {value}
  </h3>

  <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#667085] dark:text-gray-400">
    {change && (
      <span
        className={`rounded-full px-2.5 py-1 text-sm font-medium ${
          change.startsWith("-")
            ? "bg-red-50 text-red-600"
            : "bg-green-50 text-green-600"
        }`}
      >
        {change}
      </span>
    )}
    {note}
  </p>
</div>
  );
};

export default DashboardStatsItemComponent;
