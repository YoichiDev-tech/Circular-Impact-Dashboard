import { dashboardData } from "../../data/mockDashboardData";

export default function WasteTrendChart() {
  const points = dashboardData.wasteTrend;

  const width = 400;
  const height = 120;
  const padding = 20;

  const max = Math.max(...points);

  const svgPoints = points
    .map((value, i) => {
      const x = padding + (i * (width - padding * 2)) / (points.length - 1);
      const y = height - padding - (value / max) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
      <p className="text-lg font-semibold text-white mb-4">Waste Trend</p>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
        <polyline
          fill="none"
          stroke="#22d3ee"
          strokeWidth="3"
          points={svgPoints}
        />
      </svg>
    </div>
  );
}