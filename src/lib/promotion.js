// The panel publishes regular prices. Recompute from that price on every read.
export function priceCatalog(catalog, now = Date.now()) {
  if (!Array.isArray(catalog?.products)) return catalog;
  return { ...catalog, products: catalog.products.map(product => {
    if (!Array.isArray(product?.plans)) return product;
    return { ...product, plans: product.plans.map(plan => {
      const offer = plan?.promotion;
      if (!offer || offer.percent !== 30 || !Number.isSafeInteger(offer.regular) ||
          offer.regular <= 0 || offer.regular % 10 || plan.contact) return plan;
      const normal = offer.regular.toLocaleString('en-US') + ' Ks';
      const sale = (offer.regular / 10 * 7).toLocaleString('en-US') + ' Ks';
      const wasDiscounted = plan.regularPrice === normal && plan.price === sale;
      if (!wasDiscounted && plan.price !== normal) return plan;
      if (Date.parse(offer.start) <= now && now < Date.parse(offer.end)) {
        return { ...plan, price: sale, regularPrice: normal };
      }
      if (!wasDiscounted) return plan;
      const restored = { ...plan, price: normal };
      delete restored.regularPrice;
      return restored;
    }) };
  }) };
}
