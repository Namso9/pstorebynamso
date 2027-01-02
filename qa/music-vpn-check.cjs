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
const manual = [
  ['spotify_random_region', '3_months_manual', '20,000 Ks'],
  ['spotify_random_region', '6_months_manual', '35,000 Ks'],
];
const cases = [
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
for (const [product, id, price] of manual) {
  const { plan } = resolveCatalogSelection(catalog, product, id);
  assert.equal(plan.price, price);
  assert.equal(plan.delivery, 'manual');
  assert.equal(plan.promotion, undefined);
  assert.notEqual(plan.stock, false);
  const link = telegramCheckoutHref(source.settings, product, id);
  const html = render(product, id);
  assert(link.endsWith('start=buy-' + product + '-' + id));
  assert(html.includes(link) && html.includes(price) && html.includes('Months - Premium plan') && !html.includes('Manual delivery'));
  assert(html.includes('name="screenshot"') && !html.includes('Automatic delivery'));
  assert(!html.includes('30% OFF') && !html.includes('name="customer_pw"'));
}
assert.equal(resolveCatalogSelection(source, 'coursera', '3_months').plan.desc, 'Ready Made Acc');
assert(render('coursera', '3_months').includes('3 Months - Ready Made Acc'));
const retired = ['spotify_individual','spotify_canada','spotify_random_region'];
for (const product of retired) {
  for (const plan of ['3_months','6_months']) {
    assert.equal(resolveCatalogSelection(source, product, plan)?.plan, undefined);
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
    for (const [product, id, price] of manual) {
      const label = 'Spotify Random Region - ' + id[0] + ' Months - Premium plan - ' + price;
      const form = new FormData();
      form.set('product_id',product);
      form.set('plan_id',id);
      form.set('product',label.replace(id[0] + ' Months', '12 Months'));
      form.set('payment','Fixture');
      form.set('contact_method','viber');
      form.set('contact','09000000000');
      form.set('screenshot',new Blob(['sample'], {type:'image/png'}),'fixture.png');
      const jobs = [];
      const submit = () => onRequestPost({
        request:new Request('https://fixture.invalid/api/order', {
          method:'POST',body:form,headers:{Origin:'https://fixture.invalid'}
        }),
        env:{BOT_TOKEN:'fixture', ADMIN_CHAT_ID:'fixture', PANEL_INGEST_URL:'https://fixture.invalid/panel',
             PANEL_INGEST_TOKEN:'fixture'},
        waitUntil:job=>jobs.push(job),
      });
      assert.equal((await submit()).status,409);
      assert.equal(requests,0);
      let caption, mirror;
      global.fetch = async (url, options) => {
        if (url === 'https://fixture.invalid/panel') {
          mirror=JSON.parse(options.body);
          return Response.json({ok:true,id:11});
        }
        if (url.endsWith('/sendPhoto')) {
          caption=options.body.get('caption');
          return Response.json({ok:true,result:{message_id:22,photo:[{file_id:'fixture'}]}});
        }
        if (url.endsWith('/editMessageReplyMarkup')) return Response.json({ok:true});
        return Response.json(source);
      };
      form.set('product',label);
      const response = await submit();
      assert.equal(response.status,200);
      assert((await response.json()).ok);
      await Promise.all(jobs);
      assert(caption.includes(label));
      assert.equal(mirror.product_id,product);
      assert.equal(mirror.plan_id,id);
      assert.equal(mirror.oos,false);
      global.fetch = async () => { requests++; throw Error('Unexpected request'); };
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
  console.log('PASS: 2 manual receipt orders, 2 auto offers and expiry, live and fallback, 6 retired links, stale forms and API rejection.');
}
checkRequests().catch(err=>{console.error(err);process.exitCode=1;});
