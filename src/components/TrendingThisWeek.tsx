"use client";

import Link from "@/components/TransitionLink";
import { useEffect, useState } from "react";
import { fetchPopularData } from "@/services/content";
import { useLiveCatalog } from "@/components/CatalogProvider";
import { STR, useLang } from "@/lib/i18n";
import { resolveTrending, type TrendingItem } from "@/lib/trending";

function Card({ item, rank }: { item: TrendingItem; rank: number }) {
  const lang = useLang();
  const s = STR[lang].catalog;

  return (
    <article className={`cat-card${item.id === "chatgpt" ? " trending-chatgpt" : ""}`}>
      <div className="visual">
        <span className="trending-rank">{rank}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={item.image.endsWith(".svg") ? "" : "trending-raster"}
          src={item.image}
          alt=""
          loading="lazy"
        />
      </div>
      <h3>{item.name}</h3>
      <p className="desc">{item.desc}</p>
      <div className="price">{item.price}</div>
      <Link className="add" prefetch={false} href={item.href}>{s.discover}</Link>
    </article>
  );
}

export default function TrendingThisWeek() {
  const lang = useLang();
  const s = STR[lang].catalog;
  const { catalog } = useLiveCatalog();
  const [ranking, setRanking] = useState<unknown>(null);
  const trending = resolveTrending(ranking, catalog);

  useEffect(() => {
    const controller = new AbortController();
    async function refresh() {
      try {
        const next = await fetchPopularData(controller.signal);
        if (!controller.signal.aborted) setRanking(next);
      } catch {
        if (!controller.signal.aborted) setRanking(null);
      }
    }
    void refresh();
    const timer = window.setInterval(() => void refresh(), 5 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(timer);
    };
  }, []);

  if (!trending?.items.length) return null;

  return (
    <section id="deals" className="catalog" aria-label={s.heading}>
      <h2>{s.heading}</h2>
      <div className="cat-grid deals-grid">
        {trending.items.map((item, index) => (
          <Card key={item.id} item={item} rank={index + 1} />
        ))}
      </div>
    </section>
  );
}
