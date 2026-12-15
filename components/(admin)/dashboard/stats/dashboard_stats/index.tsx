"use client"
import { HiOutlineCube, HiOutlineShoppingBag, HiOutlineTag, HiOutlineUsers } from "react-icons/hi2";
import DashboardStatsItemComponent, { DashboardStat } from "@/components/(admin)/dashboard/stats/dashboard_stats_item";

const stats: DashboardStat[] = [
  { title: "Ümumi məhsullar", value: "1,248", icon: HiOutlineCube, change: "+12%", note: "ötən aya görə" },
  { title: "İstifadəçilər", value: "3,782", icon: HiOutlineUsers, change: "+8%", note: "ötən aya görə" },
  { title: "Sifarişlər", value: "5,359", icon: HiOutlineShoppingBag, change: "+15%", note: "ötən aya görə" },
  { title: "Kateqoriyalar", value: "24", icon: HiOutlineTag, note: "Ümumi kateqoriya sayı" },
];

const DashboardStatsComponent = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat,i) => (
        <DashboardStatsItemComponent key={stat.title} {...stat} index={i}/>
      ))}
    </div>
  );
};

export default DashboardStatsComponent;
