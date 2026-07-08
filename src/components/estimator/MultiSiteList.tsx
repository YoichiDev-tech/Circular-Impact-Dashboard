interface Site {
  name: string;
  employees: number;
  area: number;
  wasteType: string;
}

export default function MultiSiteList({ sites }: { sites: Site[] }) {
  return (
    <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
      <p className="text-lg font-semibold text-white mb-4">Sites Added</p>

      {sites.length === 0 && (
        <p className="text-gray-400 text-sm">No sites added yet.</p>
      )}

      <ul className="space-y-3">
        {sites.map((site, i) => (
          <li
            key={i}
            className="bg-gray-800 p-3 rounded text-gray-300 text-sm space-y-1"
          >
            <p><strong>Name:</strong> {site.name}</p>
            <p><strong>Employees:</strong> {site.employees}</p>
            <p><strong>Area:</strong> {site.area} m²</p>
            <p><strong>Waste Type:</strong> {site.wasteType}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}