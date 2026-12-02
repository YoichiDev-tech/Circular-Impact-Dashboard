import { useEffect, useState } from "react";
import type { SiteInput } from "../utils/estimatorLogic";

const STORAGE_KEY = "circular-impact-estimator-sites";

export function useMockEstimator() {
  const [sites, setSites] = useState<SiteInput[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as SiteInput[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sites));
  }, [sites]);

  function addSite(site: SiteInput) {
    setSites((current) => [...current, site]);
  }

  function removeSite(index: number) {
    setSites((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  function clearSites() {
    setSites([]);
  }

  return { sites, addSite, removeSite, clearSites };
}