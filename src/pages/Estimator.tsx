import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import SiteForm from "../components/estimator/SiteForm";
import MultiSiteList from "../components/estimator/MultiSiteList";
import EstimatorResults from "../components/estimator/EstimatorResults";

export default function Estimator() {
  const [sites, setSites] = useState<any[]>([]);

  function addSite(site: any) {
    setSites([...sites, site]);
  }

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-6">Multi-Site Waste Estimator</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <SiteForm onAddSite={addSite} />
        <MultiSiteList sites={sites} />
      </div>

      <div className="mt-6">
        <EstimatorResults sites={sites} />
      </div>
    </MainLayout>
  );
}