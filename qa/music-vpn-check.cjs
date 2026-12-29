/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS loader tests TypeScript modules without installing a runner. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Module=require('node:module');
const ts=require('typescript');
const resolve=Module._resolveFilename;
Module._resolveFilename=function(request,parent,...rest){
 if(request.startsWith('@/'))request=path.resolve('src',request.slice(2));
 return resolve.call(this,request,parent,...rest);
};
for(const ext of ['.ts','.tsx'])require.extensions[ext]=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true,jsx:ts.JsxEmit.ReactJSX}}).outputText,file);

const { priceCatalog } = require('../src/lib/promotion.js');
const { buildCategoryPages } = require('../src/lib/categoryPages.ts');
const { telegramCheckoutHref } = require('../src/services/catalog.ts');
const { resolveCatalogSelection } = require('../src/services/order.ts');
const { renderToStaticMarkup } = require('react-dom/server');
const React = require('react');
const source = JSON.parse(fs.readFileSync('products.json', 'utf8'));
const cutoff = Date.parse('2026-12-31T17:30:00Z');
const cases = [
  ['spotify_random_region', '3_months', '20,000 Ks', '14,000 Ks'],
  ['spotify_random_region', '6_months', '35,000 Ks', '24,500 Ks'],
  ['express_vpn', '6_months', '28,000 Ks', '19,600 Ks'],
  ['express_vpn', '1_year', '45,000 Ks', '31,500 Ks'],
];
let query;
const catalog = priceCatalog(source, cutoff - 1);
const plans = () => buildCategoryPages(catalog).flatMap(category =>
  category.products.map(product => ({ product, slug: product.slug, category })));
const original = Module._load;
Module._load = function(name, ...rest) {
  if (name === 'next/navigation') return { useSearchParams: () => query };
  if (name === '@/components/CatalogProvider') return {
    useDetailProducts: plans, useLiveCatalog: () => ({catalog}),
  };
  return original.call(this, name, ...rest);
};
const Order = require('../src/components/WebsiteOrder.tsx').default;
Module._load = original;
function render(product, plan) {
  query = new URLSearchParams({ product, plan });
  return renderToStaticMarkup(React.createElement(Order));
}
assert.deepEqual(priceCatalog(catalog, cutoff - 1), catalog);
assert.deepEqual(priceCatalog(catalog, cutoff), source);
assert.deepEqual(priceCatalog(source, Date.parse('2026-12-28T17:29:59Z')), source);
assert.deepEqual(catalog.products.find(p=>p.id==='spotify_us'),source.products.find(p=>p.id==='spotify_us'));
for (const [product, id, regular, price] of cases) {
  const { plan } = resolveCatalogSelection(catalog, product, id);
  assert.equal(plan.price, price);
  assert.equal(plan.regularPrice, regular);
  assert.equal(plan.delivery, 'bot_auto');
  const link = telegramCheckoutHref(source.settings, product, id);
  assert(link.endsWith('start=buy-' + product + '-' + id));
  plan.stock = false;
  assert(!render(product, id).includes('Buy in Telegram'));
  plan.stock = true;
  const html = render(product, id);
  assert(html.includes(link) && html.includes(price) && html.includes(regular));
  assert(html.includes('30% OFF') && html.includes('Dec 31'));
  assert(!html.includes('name="screenshot"'));
  Object.assign(plan, resolveCatalogSelection(source, product, id).plan, { stock: true });
  delete plan.regularPrice;
  const restored = render(product, id);
  assert(!restored.includes('30% OFF') && restored.includes(regular));
}
const retired = ['spotify_individual','spotify_canada'];
for (const product of retired) {
  for (const plan of ['3_months','6_months']) {
    assert.equal(resolveCatalogSelection(source, product, plan), null);
    assert(render(product,plan).includes('This plan is unavailable.'));
  }
}
async function checkRequests() {
  const { onRequestPost } = await import('../functions/api/order.js');
  const { onRequestGet } = await import('../functions/products.json.js');
  const fetch = global.fetch;
  const now = Date.now;
  let requests = 0;
  try {
    global.fetch = async () => { requests++; throw Error('Unexpected request'); };
    for (const product of retired) {
      for (const id of ['3_months','6_months']) {
        const form = new FormData();
        form.set('product_id',product);
        form.set('plan_id',id);
        const request = new Request('https://fixture.invalid/api/order', {
          method:'POST', body:form, headers:{ Origin:'https://fixture.invalid' }
        });
        const response = await onRequestPost({request,env:{BOT_TOKEN:'fixture',ADMIN_CHAT_ID:'fixture'}});
        assert.equal(response.status,409);
      }
    }
    for (const [product, id] of [...cases,['express_phone','1_year'],['express_pc','6_months']]) {
      const form = new FormData();
      form.set('product_id',product);
      form.set('plan_id',id);
      const request = new Request('https://fixture.invalid/api/order',{
        method:'POST',body:form,headers:{Origin:'https://fixture.invalid'}
      });
      const response=await onRequestPost({request,env:{BOT_TOKEN:'fixture',ADMIN_CHAT_ID:'fixture'}});
      assert.equal(response.status,409);
      assert.match((await response.json()).error,/Do not pay twice/);
    }
    assert.equal(requests,0);
    for (const live of [true, false]) {
      global.fetch = async () => live ? Response.json(source) : new Response('offline',{status:503});
      for (const clock of [cutoff - 1,cutoff]) {
        Date.now = () => clock;
        const response = await onRequestGet({request:new Request('https://fixture.invalid/products.json'),
          env:{ASSETS:{fetch:async()=>Response.json(source)}}});
        assert.deepEqual(await response.json(),priceCatalog(source,clock));
      }
    }
  } finally {
    global.fetch=fetch;
    Date.now=now;
  }
  console.log('PASS: 4 offer links and expiry, live and fallback, stock, 4 retired links, stale forms and API rejection.');
}
checkRequests().catch(err=>{console.error(err);process.exitCode=1;});
