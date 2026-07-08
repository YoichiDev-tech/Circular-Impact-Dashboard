import { dashboardData } from "../../data/mockDashboardData";

export default function MaterialBreakdownChart() {
  const data = dashboardData.materialBreakdown;

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
      <p className="text-lg font-semibold text-white mb-4">
        Material Breakdown
      </p>

      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-gray-300 text-sm mb-1">
              <span>{item.label}</span>
              <span>{item.value}%</span>
            </div>

            <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-400"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}