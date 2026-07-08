import { dashboardData } from "../../data/mockDashboardData";

export default function InsightsList() {
  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
      <p className="text-lg font-semibold text-white mb-4">Insights</p>

      <ul className="space-y-2">
        {dashboardData.insights.map((insight, i) => (
          <li key={i} className="text-gray-300 text-sm">
            • {insight}
          </li>
        ))}
      </ul>
    </div>
  );
}