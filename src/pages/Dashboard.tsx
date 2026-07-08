import MainLayout from "../layouts/MainLayout";
import KPISection from "../components/dashboard/KPISection";
import MaterialBreakdownChart from "../components/dashboard/MaterialBreakdownChart";
import WasteTrendChart from "../components/dashboard/WasteTrendChart";
import InsightsList from "../components/dashboard/InsightsLists";

export default function Dashboard() {
  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">Circular Impact Dashboard</h1>

      <div className="space-y-6">
        <KPISection />

        <div className="grid md:grid-cols-2 gap-6">
          <MaterialBreakdownChart />
          <WasteTrendChart />
        </div>

        <InsightsList />
      </div>
    </MainLayout>
  );
}