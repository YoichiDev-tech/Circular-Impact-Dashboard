import { estimateWaste, estimateCO2Savings } from "../../utils/estimatorLogic";

export default function EstimatorResults({ sites }: { sites: any[] }) {
  const totalWaste = estimateWaste(sites);
  const co2Savings = estimateCO2Savings(sites);

  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
      <p className="text-lg font-semibold text-white mb-4">Estimated Impact</p>

      <div className="space-y-2 text-gray-300">
        <p><strong>Total Estimated Waste:</strong> {totalWaste} kg/month</p>
        <p><strong>Estimated CO₂ Savings:</strong> {co2Savings} kg/month</p>
      </div>
    </div>
  );
}