import { dashboardData } from "../../data/mockDashboardData";

export default function KPISection() {
  const { co2Saved, recyclingRate, contaminationRate, circularityScore } =
    dashboardData.kpis;

  const items = [
    { label: "CO₂ Saved (kg)", value: co2Saved },
    { label: "Recycling Rate (%)", value: recyclingRate },
    { label: "Contamination Rate (%)", value: contaminationRate },
    { label: "Circularity Score", value: circularityScore },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20"
        >
          <p className="text-sm text-gray-300">{item.label}</p>
          <p className="text-2xl font-bold text-white">{item.value}</p>
        </div>
      ))}
    </div>
  );
}