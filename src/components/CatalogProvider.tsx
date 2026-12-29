'use client';
import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { staticCatalog } from '@/lib/static-catalog';
import { fetchCatalog } from '@/services/catalog';
import { buildCategoryPages } from '@/lib/categoryPages';

import { priceCatalog } from '../lib/promotion.js';

const CatalogContext = createContext({ catalog:staticCatalog, error:null as string | null, refreshing:false });
export function CatalogProvider({ children }: { children:React.ReactNode }) {
  const [source,setSource] = useState(staticCatalog);
  // Static pages render regular prices. Re-evaluate on hydration and at each
  // boundary even if the network is unavailable or the tab was suspended.
  const [now,setNow] = useState<number | null>(null);
  useEffect(() => {
    let timeout: number | undefined;
    const update = () => {
      window.clearTimeout(timeout);
      const clock = Date.now();
      setNow(clock);
      const boundaries = source.products.flatMap(p => p.plans.flatMap(plan =>
        "promotion" in plan && plan.promotion
          ? [Date.parse(plan.promotion.start), Date.parse(plan.promotion.end)] : []));
      const next = Math.min(...boundaries.filter(time => time > clock));
      if (Number.isFinite(next)) timeout = window.setTimeout(update, Math.min(next - clock, 2147483647));
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => { window.clearTimeout(timeout); document.removeEventListener("visibilitychange", update); };
  }, [source]);
  const catalog = useMemo(() => now === null ? source : priceCatalog(source, now), [source, now]);
  const [error,setError] = useState<string | null>(null);
  const current = useRef(JSON.stringify(staticCatalog));
  useEffect(() => {
    let controller:AbortController | null = null;
    const refresh = async () => {
      if (document.hidden || controller) return;
      controller = new AbortController();
      const request = controller;
      const timeout = window.setTimeout(() => request.abort(), 10000);
      try {
        const next = await fetchCatalog(request.signal);
        const serialized = JSON.stringify(next);
        if (serialized !== current.current) { current.current = serialized; setSource(next); }
        setError(null);
      } catch { if (!request.signal.aborted) setError('Live catalog unavailable. Showing the last loaded catalog.'); }
      finally { clearTimeout(timeout); if (controller === request) controller = null; }
    };
    void refresh();
    const timer = window.setInterval(() => void refresh(),5000);
    window.addEventListener('focus',refresh);
    document.addEventListener('visibilitychange',refresh);
    return () => { clearInterval(timer); controller?.abort(); window.removeEventListener('focus',refresh); document.removeEventListener('visibilitychange',refresh); };
  },[]);
  const value = useMemo(() => ({ catalog,error,refreshing:false }),[catalog,error]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}
export function useLiveCatalog() { return useContext(CatalogContext); }
export function useCategoryPages() {
  const {catalog} = useLiveCatalog();
  return useMemo(() => buildCategoryPages(catalog),[catalog]);
}
export function useDetailProducts() {
  const pages = useCategoryPages();
  return useMemo(() => pages.flatMap(category => category.products.map(product => ({product,slug:product.slug,category:{slug:category.slug,name:category.name}}))),[pages]);
}
