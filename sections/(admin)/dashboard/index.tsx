import MonthlySalesComponent from "@/components/(admin)/dashboard/monthly_sales";
import DashboardStatsComponent from "@/components/(admin)/dashboard/stats/dashboard_stats";

const DashboardSection = () => {
  return (
    <section className="flex flex-col gap-6">
      <DashboardStatsComponent />
      <MonthlySalesComponent />
    </section>
  );
};

export default DashboardSection;
