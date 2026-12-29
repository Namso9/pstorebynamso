/**
 * Cloudflare Pages Function: GET /products.json — LIVE proxy.
 *
 * ဘာကြောင့်လဲ: ဒီ project က Cloudflare Pages မှာ manual deploy ဖြစ်နေလို့
 * panel/databot က products.json ကို GitHub ပေါ် commit လုပ်လည်း "Create
 * deployment" မနှိပ်မချင်း website မှာ မပေါ်ဘူး။ ဒီ function က products.json
 * ကို GitHub raw (main branch) ကနေ တိုက်ရိုက်ဆွဲပြီး serve လုပ်တာမို့ —
 * stock/price commit ဖြစ်တာနဲ့ စက္ကန့်အနည်းငယ်အတွင်း site မှာ live ဖြစ်တယ်၊
 * deploy ထပ်မလိုတော့ဘူး။ (ဒီ function ကိုယ်တိုင်အတွက် နောက်ဆုံးတစ်ခါ deploy လို)
 *
 * Fallback: GitHub မရရင် / JSON မမှန်ရင် build ထဲပါတဲ့ static products.json
 * ကို ပြန် serve — site ဘယ်တော့မှ data မဲ့မကျန်။
 */

const RAW_URL =
  'https://raw.githubusercontent.com/Namso9/pstorebynamso/main/products.json';

import { priceCatalog } from '../src/lib/promotion.js';
import {
  fetchLiveJson,
  freshFallbackResponse,
  freshJsonHeaders,
} from './_shared/live-json.js';

export async function onRequestGet({ request, env }) {
  try {
    const body = await fetchLiveJson(RAW_URL);
    return new Response(JSON.stringify(priceCatalog(JSON.parse(body))), {
      headers: freshJsonHeaders('X-Products-Source', 'github-live'),
    });
  } catch (e) {
    // fall through to the static copy
  }
  const fallback = await env.ASSETS.fetch(request);
  if (!fallback.ok) return freshFallbackResponse(fallback, 'X-Products-Source');
  return new Response(JSON.stringify(priceCatalog(await fallback.json())), {
    headers: freshJsonHeaders('X-Products-Source', 'static-fallback'),
  });
}

// `curl -I` (HEAD) also goes through the proxy — same headers, no body.
export async function onRequestHead(ctx) {
  const r = await onRequestGet(ctx);
  return new Response(null, { status: r.status, headers: r.headers });
}
