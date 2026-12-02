import type { SiteInput } from "../../utils/estimatorLogic";

export default function MultiSiteList({ sites, onRemoveSite, onClear }: {
  sites: SiteInput[];
  onRemoveSite: (index: number) => void;
  onClear: () => void;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5 shadow-xl">
      <div className="flex items-center justify-between gap-3">
        <div><h2 className="text-lg font-semibold">Your locations</h2><p className="mt-1 text-sm text-slate-400">{sites.length} location(s) included</p></div>
        {sites.length > 0 && <button type="button" onClick={onClear} className="text-sm text-slate-400 underline underline-offset-4 hover:text-white">Clear all</button>}
      </div>
      {sites.length === 0 ? <div className="mt-5 rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">No locations added yet. Add your first location to start the estimate.</div> :
        <ul className="mt-5 space-y-3">{sites.map((site, index) => <li key={site.name + index} className="flex items-start justify-between gap-4 rounded-xl bg-slate-950/80 p-4">
          <div className="min-w-0"><p className="font-medium text-white">{site.name}</p><p className="mt-1 text-xs text-slate-400">{site.employees.toLocaleString()} employees · {site.area.toLocaleString()} m²</p><span className="mt-2 inline-flex rounded-full bg-cyan-400/10 px-2.5 py-1 text-xs text-cyan-200">{site.wasteType}</span></div>
          <button type="button" onClick={() => onRemoveSite(index)} aria-label={`Remove ${site.name}`} className="shrink-0 text-sm text-rose-300 hover:text-rose-200">Remove</button>
        </li>)}</ul>}
    </section>
  );
}