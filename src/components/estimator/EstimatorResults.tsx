import { estimateCO2Savings, estimateDiversionRate, estimateWaste, type SiteInput } from "../../utils/estimatorLogic";

export default function EstimatorResults({ sites }: { sites: SiteInput[] }) {
  const totalWaste = estimateWaste(sites);
  const co2Savings = estimateCO2Savings(sites);
  const diversionRate = estimateDiversionRate(sites);
  const metrics = [
    { label: "Estimated waste", value: totalWaste.toLocaleString(), unit: "kg / month" },
    { label: "Indicative CO₂ benefit", value: co2Savings.toLocaleString(), unit: "kg CO₂e / month" },
    { label: "Estimated diversion", value: String(diversionRate), unit: "% of modelled waste" },
  ];

  return <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl">
    <h2 className="text-lg font-semibold">Estimated monthly impact</h2>
    <p className="mt-1 text-sm text-slate-400">Planning estimates based on employee count and selected waste profile.</p>
    <div className="mt-5 grid gap-3 sm:grid-cols-3">{metrics.map((metric) => <div key={metric.label} className="rounded-xl bg-slate-950 p-4"><p className="text-xs text-slate-400">{metric.label}</p><p className="mt-2 text-2xl font-bold text-white">{metric.value}</p><p className="mt-1 text-xs text-cyan-200">{metric.unit}</p></div>)}</div>
    <p className="mt-4 text-xs leading-5 text-slate-500">Model assumptions: 3–18 kg of waste per employee per month depending on profile; indicative diversion factors by material; 0.45 kg CO₂e per kg of modelled diverted waste. Validate all assumptions against measured site data before using results in customer or regulatory reporting.</p>
    {sites.length === 0 && <p className="mt-3 text-sm text-slate-400">Add a location to calculate an estimate.</p>}
  </section>;
}