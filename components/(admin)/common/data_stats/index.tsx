import {
  HiOutlineCheckCircle,
  HiOutlineTag,
  HiOutlineXCircle,
} from "react-icons/hi2";
import DashboardStatsItemComponent from "@/components/(admin)/dashboard/stats/dashboard_stats_item";

type StatLabel = {
  title: string;
  note: string;
};

type DataStatsProps = {
  counts: {
    total: number;
    active: number;
    inactive: number;
  };
  labels?: {
    total?: Partial<StatLabel>;
    active?: Partial<StatLabel>;
    inactive?: Partial<StatLabel>;
  };
};

const DataStatsComponent = ({ counts, labels }: DataStatsProps) => {
  const stats = [
    {
      title: labels?.total?.title ?? "Ümumi",
      note: labels?.total?.note ?? "Bütün qeydlər",
      value: String(counts.total),
      icon: HiOutlineTag,
    },
    {
      title: labels?.active?.title ?? "Aktiv",
      note: labels?.active?.note ?? "Saytda görünür",
      value: String(counts.active),
      icon: HiOutlineCheckCircle,
    },
    {
      title: labels?.inactive?.title ?? "Deaktiv",
      note: labels?.inactive?.note ?? "Gizlədilib",
      value: String(counts.inactive),
      icon: HiOutlineXCircle,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => (
        <DashboardStatsItemComponent key={stat.title} {...stat} />
      ))}
    </div>
  );
};

export default DataStatsComponent;