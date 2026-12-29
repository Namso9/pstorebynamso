import type { ProductPlan } from "@/lib/categoryPages";

export default function PlanPrice({ plan }: { plan: ProductPlan }) {
  if (!plan.regularPrice) return <b>{plan.price}</b>;
  return <span className="offer-price">
    <span className="offer-flag">30% OFF</span>
    <del>{plan.regularPrice}</del>
    <b>{plan.price}</b>
    <small>Through Dec 31, Myanmar time</small>
  </span>;
}
