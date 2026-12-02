import MainLayout from "../layouts/MainLayout";
import SiteForm from "../components/estimator/SiteForm";
import MultiSiteList from "../components/estimator/MultiSiteList";
import EstimatorResults from "../components/estimator/EstimatorResults";
import { useMockEstimator } from "../hooks/useMockEstimator";

export default function Estimator() {
  const { sites, addSite, removeSite, clearSites } = useMockEstimator();

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Planning tool</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Multi-site waste estimator</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Build an indicative monthly waste profile across your locations. Estimates use
            transparent planning assumptions and are not a substitute for measured waste data.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <SiteForm onAddSite={addSite} />
          <MultiSiteList sites={sites} onRemoveSite={removeSite} onClear={clearSites} />
        </div>
        <div className="mt-6">
          <EstimatorResults sites={sites} />
        </div>
      </div>
    </MainLayout>
  );
}