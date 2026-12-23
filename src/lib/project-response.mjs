import { frameDocument } from './brands/archive.mjs';
import { brandPage } from './brands/pages.mjs';
import { projects } from '../../public/ui/data/projects.js';
import { siteName, summary } from './portfolio.mjs';
const hostedSlugs = projects.filter(p => p.hosted).map(p => p.slug);
const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function projectResponse(request) {
  const url = new URL(request.url);
  // Earlier /demo/ links redirect to the website, keeping the subpage and every query parameter.
  const [,kind,slug,...rest]=url.pathname.replace(/\/+$/,'').split('/');
  if(kind==='demo' && slug!=='frame-field' && hostedSlugs.includes(slug))
    return new Response(null,{status:308,headers:{Location:['/site',slug,...rest].join('/')+url.search}});
  const p = hostedSlugs.includes(slug) && brandPage(slug, rest.join('/'), url.searchParams, kind === 'demo');
  if (!p) return new Response('<h1>Page not found.</h1><a href="/work">Browse work</a>', {status:404,headers:{'Content-Type':'text/html; charset=utf-8'}});

  if(p.brand && p.kit==='frame-field')return frameDocument(url,p);
  const title=p.clean?e(p.title):e(p.title)+' | '+siteName;
  const desc=e(p.description||summary);
  // Brand pages load brands.css before the kit, so a brand's own site styles win over the shared .brand defaults.
  const css=(p.category&&['catalog','demos','intake','owner'].includes(p.category)?`<link rel="stylesheet" href="/ui/${p.category}.css">`:'')+(p.brand&&p.category!=='loom'?'<link rel="stylesheet" href="/ui/brands.css">':'')+(p.kit?`<link rel="stylesheet" href="/ui/kit-${p.kit}.css">`:'');
  const canonical=e(url.origin+url.pathname);
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="${p.theme||'#faf9f6'}"><title>${title}</title><meta name="description" content="${desc}">${p.noindex?'<meta name="robots" content="noindex, nofollow">':''}<link rel="canonical" href="${canonical}"><meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${e(url.origin+(p.image||'/assets/salon.webp'))}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${p.favicon?e(p.favicon):'/favicon.svg'}"><link rel="stylesheet" href="/ui/style.css">${css}${p.category==='loom'?'<script type="module" src="/ui/loom-lane.js"></script>':(p.brand?'<script type="module" src="/ui/business.js"></script>':'')+'<script type="module" src="/ui/main.js"></script>'}</head><body><main id="content">${p.body}</main></body></html>`;
  return new Response(html,{status:p.status||200,headers:{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}});
}
