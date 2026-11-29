// blog.js — blogu i PhronexusAI.
// Artikujt jane skedare .md te thjeshte ne dosjen content/blog/. Faqja e merr vetem ata qe jane gati.
//
// Formati i nje skedari:
//   ---
//   title: Titulli i artikullit
//   description: 1-2 fjali per Google (rreth 150 karaktere)
//   date: 2026-10-07            <- data e publikimit (YYYY-MM-DD). Nese eshte ne te ardhmen, artikulli del vetem atehere.
//   updated: 2026-10-20         <- opsionale
//   slug: adresa-e-artikullit   <- opsionale; ndryshe merret nga emri i skedarit
//   draft: true                 <- true = i fshehur. Hiqe ose vendose false kur je gati ta publikosh.
//   ---
//   Trupi ne Markdown: ## nenkrere, paragrafe, - lista, 1. lista, **te trasha**, *pjerrta*, [lidhje](https://...), ![imazh](/img/blog/emri.png)
//
// Nese dosja nuk ekziston ose s'ka asnje artikull te publikuar, /blog shfaq blog.html statik si me pare.
const fs = require('fs');
const path = require('path');

const BAZA = 'https://phronexusai.com';
// Ftesa ne fund te cdo artikulli. Perputhet me faqen kryesore; ndryshoje ketu nese ndryshon oferta.
const CTA_TITULLI = 'Try PhronexusAI free';
const CTA_TEKSTI = 'PhronexusAI is a cross-promotion network for SaaS and online businesses: your ad appears on complementary sites, shown to their existing visitors, and competitors are excluded automatically. Free plan, no credit card.';
const CTA_LIDHJA = '/login?tab=reg';

const config = { publicDir: path.join(__dirname, 'public'), contentDir: path.join(__dirname, 'content', 'blog') };
let cache = null;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ---------- Markdown i vogel (pa biblioteka), me ikasim te sigurt te HTML-se ----------
// Fillimisht nxirren kodi dhe lidhjet (qe te mos preken nga pjesa tjeter), pastaj ikasohet gjithcka tjeter.
function inline(raw, brendaLidhjes) {
  const mban = [];
  const ruaj = html => { mban.push(html); return '\u0001' + (mban.length - 1) + '\u0001'; };
  let s = String(raw).replace(/\u0001/g, '');
  s = s.replace(/`([^`]+)`/g, (m, k) => ruaj('<code>' + esc(k) + '</code>'));
  // Imazhe: ![pershkrimi](/img/blog/emri.png) — vetem adresa te brendshme (/...) ose https
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, alt, url) => {
    if (!/^(https:\/\/|\/)/i.test(url)) return '';
    return ruaj('<img src="' + esc(url) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">');
  });
  if (!brendaLidhjes) {
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, tekst, url) => {
      if (!/^(https?:\/\/|\/)/i.test(url)) return tekst; // vetem http(s) dhe lidhje te brendshme; "javascript:" etj. hidhen
      const jashtme = /^https?:\/\//i.test(url);
      return ruaj('<a href="' + esc(url) + '"' + (jashtme ? ' rel="noopener"' : '') + '>' + inline(tekst, true) + '</a>');
    });
  }
  s = esc(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>');
  return s.replace(/\u0001(\d+)\u0001/g, (m, i) => mban[Number(i)]);
}

function slugjifiko(tekst) {
  return String(tekst).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'seksion';
}

function markdownNeHtml(md) {
  const rreshta = String(md).replace(/\r\n?/g, '\n').split('\n');
  const n = rreshta.length, dalja = [], idPerdorur = {};
  const bosh = l => /^\s*$/.test(l);
  const ulRe = /^\s*[-*]\s+/, olRe = /^\s*\d+\.\s+/;
  let i = 0;
  while (i < n) {
    const l = rreshta[i];
    if (bosh(l)) { i++; continue; }
    if (/^```/.test(l)) {
      const kod = []; i++;
      while (i < n && !/^```/.test(rreshta[i])) { kod.push(rreshta[i]); i++; }
      i++;
      dalja.push('<pre><code>' + esc(kod.join('\n')) + '</code></pre>');
      continue;
    }
    let m = l.match(/^(#{1,4})\s+(.*)$/);
    if (m) {
      const nivel = m[1].length === 1 ? 2 : m[1].length; // H1 eshte titulli i artikullit; ne trup "#" behet H2
      const baza = slugjifiko(m[2]); idPerdorur[baza] = (idPerdorur[baza] || 0) + 1;
      const id = idPerdorur[baza] > 1 ? baza + '-' + idPerdorur[baza] : baza;
      dalja.push('<h' + nivel + ' id="' + id + '">' + inline(m[2].trim()) + '</h' + nivel + '>');
      i++; continue;
    }
    if (/^>\s?/.test(l)) {
      const q = [];
      while (i < n && /^>\s?/.test(rreshta[i])) { q.push(rreshta[i].replace(/^>\s?/, '')); i++; }
      dalja.push('<blockquote><p>' + inline(q.join(' ')) + '</p></blockquote>');
      continue;
    }
    if (ulRe.test(l) || olRe.test(l)) {
      const renditur = olRe.test(l), re = renditur ? olRe : ulRe, items = [];
      while (i < n && re.test(rreshta[i])) {
        let it = rreshta[i].replace(re, ''); i++;
        while (i < n && /^\s{2,}\S/.test(rreshta[i]) && !ulRe.test(rreshta[i]) && !olRe.test(rreshta[i])) { it += ' ' + rreshta[i].trim(); i++; }
        items.push('<li>' + inline(it) + '</li>');
      }
      dalja.push((renditur ? '<ol>' : '<ul>') + items.join('') + (renditur ? '</ol>' : '</ul>'));
      continue;
    }
    const p = [];
    while (i < n && !bosh(rreshta[i]) && !/^(#{1,4}\s|```|>\s?)/.test(rreshta[i]) && !ulRe.test(rreshta[i]) && !olRe.test(rreshta[i])) { p.push(rreshta[i].trim()); i++; }
    dalja.push('<p>' + inline(p.join(' ')) + '</p>');
  }
  return dalja.join('\n');
}

// ---------- Leximi i artikujve ----------
function dataEVlefshme(d) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d || '')) return false;
  const x = new Date(d + 'T00:00:00Z');
  return !isNaN(x) && x.toISOString().slice(0, 10) === d;
}

function lexoSkedarin(tekst, emriSkedarit) {
  const t = String(tekst).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const m = t.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n([\s\S]*))?$/);
  if (!m) return { gabim: 'pa front matter (---)' };
  const meta = {};
  m[1].split('\n').forEach(r => {
    const k = r.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (k) meta[k[1].toLowerCase()] = k[2].trim().replace(/^(["'])(.*)\1$/, '$2');
  });
  const trupi = (m[2] || '').trim();
  const slug = String(meta.slug || path.basename(emriSkedarit, '.md')).trim();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return { gabim: 'slug i pavlefshem: ' + slug };
  if (!meta.title) return { gabim: 'mungon title' };
  if (!dataEVlefshme(meta.date)) return { gabim: 'date e pavlefshme ose mungon (duhet YYYY-MM-DD)' };
  const html = markdownNeHtml(trupi);
  const tekstiPlote = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  const fjale = tekstiPlote ? tekstiPlote.split(' ').length : 0;
  return {
    slug,
    titulli: meta.title,
    pershkrimi: (meta.description || tekstiPlote.slice(0, 155)).trim(),
    data: meta.date,
    perditesuar: dataEVlefshme(meta.updated) ? meta.updated : meta.date,
    draft: /^(true|yes|po|1)$/i.test(meta.draft || ''),
    html,
    minuta: Math.max(1, Math.round(fjale / 200))
  };
}

function ngarko() {
  if (cache) return cache;
  let skedaret;
  try { skedaret = fs.readdirSync(config.contentDir).filter(f => /\.md$/i.test(f) && !f.startsWith('_')).sort(); }
  catch (e) { cache = []; return cache; } // dosja nuk ekziston: blog bosh
  const lista = [], pare = new Set();
  for (const f of skedaret) {
    try {
      const r = lexoSkedarin(fs.readFileSync(path.join(config.contentDir, f), 'utf8'), f);
      if (r.gabim) { console.error('blog: ' + f + ' u anashkalua (' + r.gabim + ')'); continue; }
      if (pare.has(r.slug)) { console.error('blog: ' + f + ' u anashkalua (slug i dyfishte: ' + r.slug + ')'); continue; }
      pare.add(r.slug); lista.push(r);
    } catch (e) { console.error('blog: ' + f + ' nuk u lexua:', e.message); }
  }
  lista.sort((a, b) => (a.data < b.data ? 1 : a.data > b.data ? -1 : a.slug.localeCompare(b.slug)));
  cache = lista;
  return cache;
}

// Vetem artikujt qe nuk jane draft dhe qe data e tyre ka ardhur (artikujt me date te ardhshme "planifikohen" vete).
function publikuar() {
  try {
    const sot = new Date().toISOString().slice(0, 10);
    return ngarko().filter(a => !a.draft && a.data <= sot);
  } catch (e) { console.error('blog:', e.message); return []; }
}

function sitemapRreshta() {
  return publikuar().map(a => '  <url><loc>' + BAZA + '/blog/' + a.slug + '</loc><lastmod>' + a.perditesuar + '</lastmod></url>');
}

// ---------- Faqet ----------
const MUAJT = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
function formatoData(d) { const [v, m, dt] = d.split('-').map(Number); return MUAJT[m - 1] + ' ' + dt + ', ' + v; }

const CSS_BLOG = [
  // Baza dhe tipografia (njesoj me faqen kryesore: Inter, ngjyrat e erreta)
  'body{background:#070c18;color:#e6edf3;font-family:Inter,-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}',
  // Koka
  '.bh{position:sticky;top:0;z-index:50;background:rgba(7,12,24,.86);backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.07)}',
  '.bh-in{max-width:1240px;margin:0 auto;padding:0 24px;height:68px;display:flex;align-items:center;gap:28px}',
  '.bh-brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700;letter-spacing:.06em;font-size:16px}.bh-brand img{border-radius:7px}.bh-brand b{color:#22d3ee;font-weight:700}',
  '.bh-nav{display:flex;gap:24px;margin-left:12px}.bh-nav a{color:#94a3b8;font-size:14.5px;text-decoration:none}.bh-nav a:hover,.bh-nav a.on{color:#fff}',
  '.bh-act{margin-left:auto;display:flex;align-items:center;gap:10px}',
  '.bh-login{color:#cbd5e1;font-size:14.5px;text-decoration:none;padding:9px 14px;border-radius:9px}.bh-login:hover{color:#fff;background:rgba(255,255,255,.05)}',
  '.bh-cta{background:#3b6ef0;color:#fff;font-weight:600;font-size:14.5px;text-decoration:none;padding:10px 18px;border-radius:9px;white-space:nowrap}.bh-cta:hover{background:#2f5fd6}',
  '.bh-brand span,.bh-login,.bh-cta{white-space:nowrap}',
  '@media(max-width:760px){.bh-nav{display:none}.bh-login{padding:9px 8px}}',
  '@media(max-width:420px){.bh-in{gap:10px;padding:0 16px}.bh-brand span{font-size:14px;letter-spacing:.04em}.bh-cta{padding:9px 12px;font-size:13.5px}.bh-login{font-size:13.5px}}',
  // Faqja e artikullit: permbajtja (720px, gjeresia me e mire per lexim) + permbajtja e faqes majtas + karta djathtas
  '.bwrap{max-width:1240px;margin:0 auto;padding:56px 24px 40px;display:grid;grid-template-columns:200px minmax(0,720px) 250px;gap:52px;justify-content:center}',
  '@media(max-width:1180px){.bwrap{grid-template-columns:minmax(0,720px);padding-top:36px}.btoc,.bside{display:none}}',
  '.btoc{position:sticky;top:100px;align-self:start;font-size:14px}.btoc p{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#64748b;margin:0 0 12px;font-family:monospace}',
  '.btoc a{display:block;color:#94a3b8;text-decoration:none;padding:7px 0 7px 12px;border-left:2px solid rgba(255,255,255,.08);line-height:1.4}.btoc a:hover{color:#fff;border-left-color:#3b6ef0}',
  '.bside{position:sticky;top:100px;align-self:start}',
  '.bcard{border:1px solid rgba(59,110,240,.4);background:linear-gradient(160deg,rgba(59,110,240,.16),rgba(34,211,238,.05));border-radius:16px;padding:22px}',
  '.bcard h4{margin:0 0 8px;font-size:18px;color:#fff;line-height:1.3}.bcard p{margin:0 0 16px;font-size:14.5px;line-height:1.6;color:#a9b4c2}',
  '.bcard a.bbtn{display:block;text-align:center}.bcard small{display:block;margin-top:10px;font-size:12.5px;color:#7d8794;text-align:center}',
  // Tipografia e artikullit
  '.bart{min-width:0}.bart .beye{margin:0 0 14px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-family:monospace}.bart .beye a{color:#22d3ee;text-decoration:none}',
  '.bart h1{font-size:clamp(32px,4.4vw,46px);line-height:1.12;letter-spacing:-.025em;margin:0 0 16px;color:#fff;font-weight:800}',
  '.bart p.bmeta{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;color:#8b949e;font-size:14px;margin:0 0 34px;padding-bottom:26px;border-bottom:1px solid rgba(255,255,255,.07)}.bmeta b{color:#cbd5e1;font-weight:600}',
  '.bart p,.bart li{font-size:18px;line-height:1.75;color:#c3ccd7}.bart p{margin:0 0 20px}',
  '.bart h2{font-size:clamp(24px,2.6vw,30px);line-height:1.25;letter-spacing:-.015em;margin:56px 0 16px;color:#fff;font-weight:750;scroll-margin-top:90px}',
  '.bart h3{font-size:21px;line-height:1.35;margin:34px 0 10px;color:#fff;font-weight:700;scroll-margin-top:90px}',
  '.bart strong{color:#fff;font-weight:650}.bart em{color:#dbe3ec}',
  '.bart a{color:#7aa2ff;text-decoration:underline;text-decoration-color:rgba(122,162,255,.4);text-underline-offset:3px}.bart a:hover{text-decoration-color:#7aa2ff}',
  '.bart ul,.bart ol{padding-left:22px;margin:0 0 22px}.bart li{margin:8px 0}.bart li::marker{color:#3b6ef0}',
  '.bart blockquote{border-left:3px solid #3b6ef0;margin:24px 0;padding:4px 20px;color:#dbe3ec}',
  '.bart code{background:#111a2e;padding:2px 6px;border-radius:5px;font-size:15px}.bart pre{background:#111a2e;padding:16px;border-radius:10px;overflow:auto}.bart pre code{padding:0;background:none}',
  '.bart img{display:block;max-width:100%;height:auto;margin:30px 0 10px;border-radius:14px;border:1px solid rgba(255,255,255,.08)}',
  '.bart p.bcap{font-size:14px;line-height:1.5;color:#7d8794;text-align:center;margin:0 0 30px}.bart p.bcap em{color:#7d8794}',
  '.bart p.bqa{background:linear-gradient(135deg,rgba(59,110,240,.15),rgba(34,211,238,.06));border:1px solid rgba(59,110,240,.38);border-radius:14px;padding:20px 24px;margin:0 0 30px}',
  '.bbtnp{margin:8px 0 28px!important}',
  'a.bbtn,.bart a.bbtn{display:inline-flex;align-items:center;gap:8px;background:#3b6ef0;color:#fff;text-decoration:none;font-weight:600;font-size:16px;padding:14px 24px;border-radius:10px;box-shadow:0 8px 24px rgba(59,110,240,.25)}a.bbtn:hover{background:#2f5fd6}',
  // Thirrja ne fund
  '.bend{margin:56px 0 0;padding:34px 30px;border-radius:18px;text-align:center;border:1px solid rgba(59,110,240,.4);background:radial-gradient(ellipse at top,rgba(59,110,240,.22),rgba(7,12,24,0) 70%),#0c1427}',
  '.bend h2{margin:0 0 10px!important;font-size:28px}.bend p{max-width:540px;margin:0 auto 22px!important;font-size:16px!important;color:#a9b4c2!important}.bend small{display:block;margin-top:12px;color:#7d8794;font-size:13px}',
  '.bmore{margin-top:48px}.bmore h2{font-size:18px!important;margin:0 0 10px!important}.bmore li{font-size:16px!important}',
  // Lista e blogut
  '.bpost{display:block;color:inherit}.bpost h3{margin:6px 0 8px;font-size:20px}.bpost .bm{font-size:13px;margin:0}.bpost .br{display:inline-block;margin-top:12px;color:#7aa2ff;font-weight:600}',
  // Fundi i faqes
  'footer{background:#050912}'
].join('');

const KOKA_BLOG = '<header class="bh"><div class="bh-in"><a class="bh-brand" href="/"><img src="/favicon-192.png" width="28" height="28" alt="PhronexusAI logo"><span>PHRONEXUS <b>AI</b></span></a>' +
  '<nav class="bh-nav"><a href="/how-it-works">How it works</a><a class="on" href="/blog">Blog</a><a href="/resources">Resources</a></nav>' +
  '<div class="bh-act"><a class="bh-login" href="/login">Log in</a><a class="bh-cta" href="/login?tab=reg">Sign up free</a></div></div></header>\n';

function faqe(o) {
  return '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(o.titulli) + '</title>\n' +
    '<meta name="description" content="' + esc(o.pershkrimi) + '">\n' +
    '<meta name="robots" content="' + (o.noindex ? 'noindex' : 'index,follow') + '">\n' +
    (o.canonical ? '<link rel="canonical" href="' + esc(o.canonical) + '">\n' : '') +
    (o.meta || '') +
    '<link rel="icon" type="image/png" href="/favicon-192.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">' +
    '<link rel="stylesheet" href="/css/site.css"><style>' + CSS_BLOG + '</style>' +
    (o.jsonld ? '\n<script type="application/ld+json">' + o.jsonld + '</script>' : '') +
    '</head><body>\n' +
    KOKA_BLOG +
    o.trupi +
    '\n<footer><div class="container"><div class="fbottom"><span>© ' + new Date().getUTCFullYear() + ' PhronexusAI. All rights reserved.</span><span><a href="/privacy" style="color:var(--mut)">Privacy</a> · <a href="/terms" style="color:var(--mut)">Terms</a> · <a href="/contact" style="color:var(--mut)">Contact</a> · <a href="/resources" style="color:var(--mut)">Resources</a></span></div></div></footer>\n</body></html>';
}

function renderListe(lista) {
  const kartat = lista.map(a =>
    '<a class="tile bpost" href="/blog/' + esc(a.slug) + '"><p class="bm mut">' + esc(formatoData(a.data)) + ' · ' + a.minuta + ' min read</p><h3>' + esc(a.titulli) +
    '</h3><p class="mut">' + esc(a.pershkrimi) + '</p><span class="br">Read article →</span></a>').join('\n');
  return faqe({
    titulli: 'Blog — How to Advertise Your Business for Free and Get More Customers',
    pershkrimi: 'Practical guides on free and low-cost advertising for online businesses and SaaS: how to get customers without an ad budget, with real data and examples.',
    canonical: BAZA + '/blog',
    trupi: '<section class="sec dark"><div class="container center"><p class="eyebrow">Blog</p><h1 style="font-size:36px;margin:0 0 16px;letter-spacing:-.02em;">PhronexusAI Blog</h1>' +
      '<p class="lead mut" style="max-width:600px;margin:0 auto;">Practical notes on SaaS growth without ad spend, cross-promotion strategy, and building PhronexusAI in public.</p></div></section>\n' +
      '<section class="sec light"><div class="container"><div class="grid g3">' + kartat + '</div></div></section>'
  });
}

// Pamja e artikullit: "Quick answer" si kuti, shenimet poshte imazheve si titra, dhe lidhja e vetme e trashe si buton.
function zbukuro(html) {
  return String(html)
    .replace(/<p><strong>(Quick answer|TL;DR|Key takeaways?):<\/strong>/i, '<p class="bqa"><strong>$1:</strong>')
    .replace(/<p><em>([^<]*)<\/em><\/p>/g, '<p class="bcap"><em>$1</em></p>')
    .replace(/<p><strong><a href="([^"]+)">([^<]+)<\/a><\/strong><\/p>/g, '<p class="bbtnp"><a class="bbtn" href="$1">$2</a></p>');
}

function renderArtikull(a, lista) {
  const url = BAZA + '/blog/' + a.slug;
  const toc = [];
  String(a.html).replace(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g, (m, id, t) => { toc.push({ id, tekst: t.replace(/<[^>]*>/g, '') }); return m; });
  const tjera = lista.filter(x => x.slug !== a.slug).slice(0, 2);
  const lidhje = tjera.length
    ? '<div class="bmore"><h2>More from the blog</h2><ul>' + tjera.map(x => '<li><a href="/blog/' + esc(x.slug) + '">' + esc(x.titulli) + '</a></li>').join('') + '</ul></div>'
    : '';
  const jsonld = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.titulli, description: a.pershkrimi,
    datePublished: a.data, dateModified: a.perditesuar, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: { '@type': 'Organization', name: 'PhronexusAI', url: BAZA }, publisher: { '@type': 'Organization', name: 'PhronexusAI', url: BAZA }
  }).replace(/</g, '\\u003c');
  return faqe({
    titulli: a.titulli + ' — PhronexusAI', pershkrimi: a.pershkrimi, canonical: url, jsonld,
    meta: '<meta property="og:type" content="article"><meta property="og:site_name" content="PhronexusAI"><meta property="og:title" content="' + esc(a.titulli) +
      '"><meta property="og:description" content="' + esc(a.pershkrimi) + '"><meta property="og:url" content="' + esc(url) + '"><meta property="article:published_time" content="' + esc(a.data) +
      '"><meta name="twitter:card" content="summary">\n',
    trupi: '<div class="bwrap">' +
      (toc.length ? '<aside class="btoc"><p>On this page</p>' + toc.map(t => '<a href="#' + t.id + '">' + t.tekst + '</a>').join('') + '</aside>' : '<aside class="btoc"></aside>') +
      '<article class="bart"><p class="beye"><a href="/blog">Blog</a></p><h1>' + esc(a.titulli) + '</h1>' +
      '<p class="bmeta"><span>By <b>PhronexusAI team</b></span><span>' + esc(formatoData(a.data)) + '</span><span>' + a.minuta + ' min read</span></p>\n' +
      zbukuro(a.html) +
      '\n<div class="bend"><h2>' + esc(CTA_TITULLI) + '</h2><p>' + esc(CTA_TEKSTI) + '</p><a class="bbtn" href="' + esc(CTA_LIDHJA) + '">Start free →</a><small>Free plan · No credit card · Setup in about 5 minutes</small></div>' + lidhje + '</article>' +
      '<aside class="bside"><div class="bcard"><h4>Grow without an ad budget</h4><p>Swap ads with complementary businesses that share your audience. Competitors are excluded automatically.</p>' +
      '<a class="bbtn" href="' + esc(CTA_LIDHJA) + '">Start free</a><small>Free plan · No credit card</small></div></aside></div>'
  });
}

function render404() {
  return faqe({
    titulli: 'Article not found — PhronexusAI', pershkrimi: 'This article does not exist.', noindex: true,
    trupi: '<section class="sec dark"><div class="container center"><p class="eyebrow">404</p><h1 style="font-size:36px;margin:0 0 16px;">Article not found</h1><p class="lead mut">It may have moved or not been published yet.</p><a class="btn cta lg" href="/blog">Back to the blog</a></div></section>'
  });
}

// ---------- Faqja /resources: liston te gjitha faqet publike + artikujt e blogut (qe asnje faqe te mos mbetet jetime) ----------
const BURIMET = [
  ['Guides', [
    ['/free-advertising-for-saas', 'How SaaS and online businesses can advertise for free', 'Practical ways to get new customers without paying for ads.'],
    ['/facebook-ads-alternative', 'Facebook Ads alternative', 'Get customers without Meta\'s rising costs and learning phase.'],
    ['/b2b-cross-promotion', 'B2B cross-promotion for websites and SaaS', 'How businesses that share an audience promote each other.'],
    ['/co-marketing-network', 'Co-marketing network', 'Partner with complementary businesses, never with competitors.'],
    ['/email-outreach', 'Free B2B email outreach to new businesses', 'Reach newly launched businesses that match your audience.']
  ]],
  ['Product', [
    ['/how-it-works', 'How PhronexusAI works', 'Auction and Balance, step by step.'],
    ['/ai-matching', 'AI matching', 'How partners are matched by audience fit.'],
    ['/formate-ai', 'AI ad formats', 'Ad formats and automatic optimization.'],
    ['/gjurmimi-analitika', 'Tracking and analytics', 'Impressions, clicks and results for every ad.'],
    ['/ekipet-rolet', 'Teams and roles', 'Work on one account with your team.'],
    ['/claude', 'PhronexusAI for Claude', 'Use PhronexusAI from Claude with the official connector.'],
    ['/apps', 'Apps', 'Other AI tools by PhronexusAI.'],
    ['/transcription', 'Audio and video transcription', 'Turn audio and video into text and SRT subtitles.']
  ]],
  ['Company', [
    ['/about', 'About us', 'Who we are and why we built PhronexusAI.'],
    ['/contact', 'Contact', 'Questions, support and partnerships.'],
    ['/privacy', 'Privacy policy', ''],
    ['/terms', 'Terms of service', ''],
    ['/refund', 'Refund policy', '']
  ]]
];

function renderBurimet(lista) {
  const grup = (titulli, rreshtat) => '<h2>' + esc(titulli) + '</h2><ul>' + rreshtat.map(r =>
    '<li><a href="' + esc(r[0]) + '">' + esc(r[1]) + '</a>' + (r[2] ? ' <span class="mut">— ' + esc(r[2]) + '</span>' : '') + '</li>').join('') + '</ul>';
  const blogu = lista.length ? grup('Blog', lista.map(a => ['/blog/' + a.slug, a.titulli, a.pershkrimi])) : '';
  return faqe({
    titulli: 'Resources — PhronexusAI',
    pershkrimi: 'Guides, product pages and articles about free advertising, cross-promotion and co-marketing for SaaS and online businesses.',
    canonical: BAZA + '/resources',
    trupi: '<article class="legal"><p class="eyebrow">Resources</p><h1>Resources</h1><p class="mut">Guides, product pages and articles about growing a business with cross-promotion, without paying for ads.</p>\n' +
      grup(BURIMET[0][0], BURIMET[0][1]) + blogu + grup(BURIMET[1][0], BURIMET[1][1]) + grup(BURIMET[2][0], BURIMET[2][1]) + '</article>'
  });
}

// ---------- Montimi ne Express ----------
module.exports = function montoBlogun(app, opsione) {
  const o = opsione || {};
  if (o.publicDir) config.publicDir = o.publicDir;
  if (o.contentDir) config.contentDir = o.contentDir;
  const koka = typeof o.koka === 'function' ? o.koka : (h => h); // GA/LinkedIn/UET + vizita, si te faqet e tjera
  cache = null;
  app.get('/blog', (req, res) => {
    const lista = publikuar();
    if (!lista.length) return res.sendFile(path.join(config.publicDir, 'blog.html'));
    res.type('html').send(koka(renderListe(lista)));
  });
  app.get('/resources', (req, res) => { res.type('html').send(koka(renderBurimet(publikuar()))); });
  app.get('/blog/:slug', (req, res) => {
    const lista = publikuar();
    const a = lista.find(x => x.slug === req.params.slug);
    if (!a) return res.status(404).type('html').send(render404());
    res.type('html').send(koka(renderArtikull(a, lista)));
  });
};
module.exports.publikuar = publikuar;
module.exports.sitemapRreshta = sitemapRreshta;
module.exports.renderBurimet = renderBurimet;
module.exports._test = { esc, inline, markdownNeHtml, lexoSkedarin, renderArtikull, renderListe, render404, formatoData, rivendos(o) { cache = null; if (o && o.contentDir) config.contentDir = o.contentDir; if (o && o.publicDir) config.publicDir = o.publicDir; } };
