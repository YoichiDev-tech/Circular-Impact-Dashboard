import { useState, type FormEvent, type ChangeEvent } from "react";
import { mockEstimatorData } from "../../data/mockEstimatorData";
import type { SiteInput } from "../../utils/estimatorLogic";

const initialSite: SiteInput = { name: "", employees: 1, area: 1, wasteType: "" };

export default function SiteForm({ onAddSite }: { onAddSite: (site: SiteInput) => void }) {
  const [site, setSite] = useState<SiteInput>(initialSite);
  const [error, setError] = useState("");

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setSite((current) => ({
      ...current,
      [name]: name === "employees" || name === "area" ? Number(value) : value,
    }));
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!site.name.trim() || !site.wasteType || site.employees < 1 || site.area <= 0) {
      setError("Enter a site name, positive employee count and area, and choose a waste profile.");
      return;
    }
    onAddSite({ ...site, name: site.name.trim() });
    setSite(initialSite);
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl">
      <h2 className="text-lg font-semibold">Add a location</h2>
      <p className="mt-1 text-sm text-slate-400">Enter basic operating details to include a site in the estimate.</p>
      <div className="mt-5 space-y-4">
        <label className="block text-sm text-slate-300">Site name
          <input required name="name" value={site.name} onChange={handleChange} placeholder="e.g. Central warehouse" className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-white outline-none focus:border-cyan-400" />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm text-slate-300">Employees
            <input required min="1" max="100000" name="employees" type="number" value={site.employees} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-white outline-none focus:border-cyan-400" />
          </label>
          <label className="block text-sm text-slate-300">Area (m²)
            <input required min="1" max="10000000" name="area" type="number" value={site.area} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-white outline-none focus:border-cyan-400" />
          </label>
        </div>
        <label className="block text-sm text-slate-300">Waste profile
          <select required name="wasteType" value={site.wasteType} onChange={handleChange} className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-white outline-none focus:border-cyan-400">
            <option value="">Select a profile</option>
            {mockEstimatorData.wasteTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button type="submit" className="w-full rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Add location</button>
      </div>
    </form>
  );
}