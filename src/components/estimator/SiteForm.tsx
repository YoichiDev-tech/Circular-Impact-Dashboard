import { useState } from "react";
import { mockEstimatorData } from "../../data/mockEstimatorData";

interface Site {
  name: string;
  employees: number;
  area: number;
  wasteType: string;
}

export default function SiteForm({
  onAddSite,
}: {
  onAddSite: (site: Site) => void;
}) {
  const [site, setSite] = useState<Site>(mockEstimatorData.defaultSite);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setSite({ ...site, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onAddSite(site);
    setSite(mockEstimatorData.defaultSite);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 space-y-4"
    >
      <p className="text-lg font-semibold text-white">Add a Site</p>

      <input
        name="name"
        placeholder="Site name"
        value={site.name}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800 text-white"
      />

      <input
        name="employees"
        type="number"
        placeholder="Employees"
        value={site.employees}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800 text-white"
      />

      <input
        name="area"
        type="number"
        placeholder="Area (m²)"
        value={site.area}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800 text-white"
      />

      <select
        name="wasteType"
        value={site.wasteType}
        onChange={handleChange}
        className="w-full p-2 rounded bg-gray-800 text-white"
      >
        <option value="">Select waste type</option>
        {mockEstimatorData.wasteTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 rounded"
      >
        Add Site
      </button>
    </form>
  );
}