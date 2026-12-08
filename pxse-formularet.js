// pxse-formularet.js (PhronexusAI) — Marketingu → "Formularët e kontaktit" te admin-i.
// Server.js e therret pas pxse-importi.js: require('./pxse-formularet')(app, pool, iAdmin);
//
// Faza 1 (ky skedar): per cdo domain te nje CSV-je (p.sh. biznese.csv nga Common Crawl) gjen nese faqja ka
// mundesi dergimi mesazhi nga faqja (formular kontakti), PA email. Nuk dergon asgje.
//   1. Kur rreshti i CSV-se ka faqen /contact te arkivuar, ajo lexohet nga Common Crawl (falas, pa hapur faqen).
//   2. Perndryshe (ose kur arkivi s'jep pergjigje te qarte) hapet faqja e gjalle: kryesorja, pastaj faqja e kontaktit.
//      robots.txt respektohet, nje kerkese ne kohe per domain, pauze 1 sek midis faqeve te te njejtit domain.
//   3. Kodi (falas) vendos statusin; AI (OPENAI_API_KEY, model i lire) pyetet VETEM per formularet e paqarte.
// Statuset: forme | forme_jashtme | captcha | login | vetem_email | chat | pa_forme | robots | jo_aktive | i_paqarte
// Verifikimi i fundit behet nga ekstensioni ne momentin e dergimit (faza 2).
//
// Tabelat e reja (nuk prekin asnje tabele ekzistuese): pxse_formularet_ngarkimet, pxse_formularet.
const zlib = require('zlib');
const express = require('express');
const { pxseHostPublik } = require('./pxse-prova');

const PXFO_UA = 'Mozilla/5.0 (compatible; PhronexusAI-directory/1.0; +https://phronexusai.com)';
const PXFO_MODELI = process.env.PXFO_MODELI || 'gpt-4o-mini';
const PXFO_PARALEL = 6;      // domaine njekohesisht (secili domain: nje kerkese ne kohe)
const PXFO_GRUP = 30;        // rreshta ne nje hap; progresi ruhet pas cdo rreshti
const pxfoCelesi = () => String(process.env.OPENAI_API_KEY || '').trim();
const pritje = ms => new Promise(f => setTimeout(f, ms));

// ---------- CSV ----------
function pxfoLexoCsv(tekst) {
  const rreshta = []; let fusha = [], f = '', th = false;
  const s = String(tekst || '').replace(/^﻿/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (th) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else th = false; } else f += c; continue; }
    if (c === '"') th = true;
    else if (c === ',') { fusha.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; fusha.push(f); f = ''; if (fusha.some(x => x !== '')) rreshta.push(fusha); fusha = []; }
    else f += c;
  }
  fusha.push(f); if (fusha.some(x => x !== '')) rreshta.push(fusha);
  return rreshta;
}
function pxfoPastroDomain(d) {
  d = String(d || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').split(/[\/?#:]/)[0];
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) && d.length <= 253 ? d : null;
}

// ---------- Kerkesat ----------
async function pxfoMerr(url, opsione, ms, lloji) {
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, Object.assign({}, opsione, { signal: ctrl.signal }));
    const trupi = lloji === 'buf' ? Buffer.from(await r.arrayBuffer()) : lloji === 'json' ? await r.json().catch(() => null) : await r.text();
    return { status: r.status, ok: r.ok, trupi };
  } finally { clearTimeout(t); }
}
function pxfoDekodo(buf, ct) {
  let cs = ((String(ct || '').match(/charset=([^\s;]+)/i) || [])[1] || '').replace(/["']/g, '');
  if (!cs) cs = ((buf.slice(0, 4000).toString('latin1').match(/<meta[^>]+charset=["']?([a-z0-9_-]+)/i) || [])[1] || 'utf-8');
  try { return new TextDecoder(cs.toLowerCase()).decode(buf); } catch (e) { return buf.toString('utf8'); }
}
function pxfoShkoqChunked(b) {
  const p = []; let i = 0;
  while (i < b.length) {
    const fund = b.indexOf('\r\n', i); if (fund < 0) break;
    const n = parseInt(b.slice(i, fund).toString('latin1').split(';')[0].trim(), 16);
    if (!(n > 0)) break;
    p.push(b.slice(fund + 2, fund + 2 + n)); i = fund + 2 + n + 2;
  }
  return p.length ? Buffer.concat(p) : b;
}
function pxfoNgaWarc(buf) {
  let t; try { t = zlib.gunzipSync(buf); } catch (e) { t = buf; }
  const i = t.indexOf('\r\n\r\n'); if (i < 0) throw new Error('WARC i pavlefshem');
  const rest = t.slice(i + 4), j = rest.indexOf('\r\n\r\n'); if (j < 0) throw new Error('HTTP i pavlefshem');
  const hh = rest.slice(0, j).toString('latin1');
  let body = rest.slice(j + 4);
  const status = parseInt((hh.match(/^HTTP\/[\d.]+\s+(\d{3})/) || [])[1], 10) || 0;
  if (/^transfer-encoding:\s*chunked/im.test(hh)) body = pxfoShkoqChunked(body);
  const enc = (hh.match(/^content-encoding:\s*([^\r\n]+)/im) || [])[1] || '';
  try { if (/gzip/i.test(enc)) body = zlib.gunzipSync(body); else if (/br/i.test(enc)) body = zlib.brotliDecompressSync(body); else if (/deflate/i.test(enc)) body = zlib.inflateSync(body); } catch (e) {}
  const ct = (hh.match(/^content-type:([^\r\n]*)/im) || [])[1] || '';
  return { status, html: pxfoDekodo(body, ct) };
}
async function pxfoMerrWarc(fileName, offset, gjatesia) {
  if (!/^crawl-data\/[A-Za-z0-9._\/-]+\.warc\.gz$/.test(fileName) || !(offset >= 0) || !(gjatesia > 0 && gjatesia < 20000000)) throw new Error('WARC i pavlefshem');
  for (let prove = 0; prove < 3; prove++) {
    let r = null;
    try { r = await pxfoMerr('https://data.commoncrawl.org/' + fileName, { headers: { Range: 'bytes=' + offset + '-' + (offset + gjatesia - 1), 'User-Agent': 'PhronexusAI-directory/1.0' } }, 30000, 'buf'); }
    catch (e) { if (prove < 2) { await pritje(2000); continue; } throw new Error('Common Crawl: s\'u pergjigj'); }
    if (r.status === 206 || r.status === 200) return pxfoNgaWarc(r.trupi);
    if (r.status === 503 || r.status === 429) { await pritje(3000 * (prove + 1)); continue; }
    throw new Error('Common Crawl: HTTP ' + r.status);
  }
  throw new Error('Common Crawl: shume kerkesa');
}
// Faqe e gjalle: ridrejtimet ndiqen me dore (host publik ne cdo hap), vetem HTML, deri 2 MB
async function pxfoFaqe(url) {
  for (let hap = 0; hap < 5; hap++) {
    let u; try { u = new URL(url); } catch (e) { return { ok: false, status: 0 }; }
    if (!/^https?:$/.test(u.protocol) || !(await pxseHostPublik(u.hostname))) return { ok: false, status: 0 };
    try {
      const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 15000);
      try {
        const rr = await fetch(url, { redirect: 'manual', signal: ctrl.signal, headers: { 'User-Agent': PXFO_UA, Accept: 'text/html,application/xhtml+xml' } });
        if (rr.status >= 300 && rr.status < 400 && rr.headers.get('location')) { url = new URL(rr.headers.get('location'), url).toString(); try { await rr.body?.cancel(); } catch (e) {} continue; }
        const ct = rr.headers.get('content-type') || '';
        if (!rr.ok || !/html/i.test(ct)) { try { await rr.body?.cancel(); } catch (e) {} return { ok: false, status: rr.status, url }; }
        const buf = Buffer.from(await rr.arrayBuffer()).slice(0, 2000000);
        return { ok: true, status: rr.status, url, html: pxfoDekodo(buf, ct) };
      } finally { clearTimeout(t); }
    } catch (e) { return { ok: false, status: 0, url }; }
  }
  return { ok: false, status: 0, url };
}
async function pxfoRobots(baza) {
  let tx = '';
  try { const r = await pxfoMerr(baza + '/robots.txt', { headers: { 'User-Agent': PXFO_UA } }, 8000, 'text'); if (r.ok && r.trupi.length < 500000) tx = r.trupi; } catch (e) {}
  const rr = []; let tonat = false, grup = false;
  tx.split(/\r?\n/).forEach(l => {
    const m = l.replace(/#.*/, '').trim().match(/^([a-z-]+)\s*:\s*(.*)$/i); if (!m) return;
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === 'user-agent') { if (!grup) tonat = false; grup = true; if (v === '*' || /phronexus/i.test(v)) tonat = true; return; }
    grup = false;
    if (tonat && (k === 'disallow' || k === 'allow') && v) rr.push({ lejo: k === 'allow', p: v.replace(/\*$/, '') });
  });
  return path => {
    let m = null;
    rr.forEach(x => { const re = new RegExp('^' + x.p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$')); if (re.test(path) && (!m || x.p.length >= m.p.length)) m = x; });
    return !m || m.lejo;
  };
}
function pxfoLidhjetKontakt(html, baza, domaini) {
  const dalja = [];
  (String(html || '').match(/href=["'][^"'#]+["']/gi) || []).forEach(h => {
    const v = h.slice(6, -1);
    if (!/contact|kontakt|get-in-touch|getintouch|reach-us|talk-to|write-to-us/i.test(v)) return;
    try { const u = new URL(v, baza); const host = u.hostname.replace(/^www\./, ''); if ((host === domaini || host.endsWith('.' + domaini)) && /^https?:$/.test(u.protocol)) dalja.push(u.origin + u.pathname); } catch (e) {}
  });
  return Array.from(new Set(dalja));
}

// ---------- Klasifikimi me kod (falas) ----------
const PXFO_CAPTCHA = /g-recaptcha|recaptcha\/api|recaptcha\.net|grecaptcha|h-captcha|hcaptcha\.com|cf-turnstile|challenges\.cloudflare\.com\/turnstile|friendlycaptcha|frc-captcha|mtcaptcha|arkoselabs|funcaptcha/i;
const PXFO_NDERTUESIT = [
  ['HubSpot', /js\.hsforms\.net|hbspt\.forms\.create|hs-form-frame|forms\.hsforms\.com/i],
  ['Typeform', /embed\.typeform\.com|typeform\.com\/to\/|data-tf-widget|data-tf-live/i],
  ['Jotform', /jotform\.com\/|jotfor\.ms|form\.jotform/i],
  ['Tally', /tally\.so\/(embed|r)\//i],
  ['Google Forms', /docs\.google\.com\/forms/i],
  ['Formstack', /formstack\.com\/forms/i],
  ['Cognito Forms', /cognitoforms\.com/i],
  ['Wufoo', /wufoo\.com/i],
  ['Zoho Forms', /forms\.zohopublic|zfrmz\.com/i],
  ['Paperform', /paperform\.co/i],
  ['Fillout', /fillout\.com|forms\.fillout/i],
  ['Airtable', /airtable\.com\/embed\/shr/i],
  ['Pipedrive', /webforms\.pipedrive\.com/i],
  ['Marketo', /marketo\.com\/js\/forms2|mktoForm/i],
  ['Pardot', /go\.pardot\.com|pi\.pardot\.com/i]
];
const PXFO_CHAT = /widget\.intercom\.io|js\.intercomcdn|client\.crisp\.chat|js\.driftt\.com|embed\.tawk\.to|static\.zdassets\.com\/ekr|livechatinc\.com|tidio\.co|js\.hs-scripts\.com|code\.jivosite|olark\.com|freshchat|wchat\.freshchat/i;
const PXFO_LOGIN_TEKST = /(log ?in|sign ?in) to (contact|send|submit|message|reach|open a ticket|create a ticket)|please (log ?in|sign ?in) to|you must be (logged in|signed in)|login required/i;

function pxfoFormat(html) {
  const dalja = [];
  const re = /<form\b([^>]*)>([\s\S]*?)<\/form>/gi; let m;
  while ((m = re.exec(html)) && dalja.length < 20) {
    const att = m[1] || '', brenda = m[2] || '';
    const fushat = brenda.match(/<(input|textarea|select)\b[^>]*>/gi) || [];
    const tipet = fushat.map(f => {
      const tag = (f.match(/^<(\w+)/) || [])[1].toLowerCase();
      if (tag !== 'input') return tag;
      const t = ((f.match(/\btype=["']?([a-z-]+)/i) || [])[1] || 'text').toLowerCase();
      return t;
    });
    const tekstFushash = fushat.join(' ').toLowerCase() + ' ' + att.toLowerCase();
    const kaTextarea = tipet.includes('textarea') || /contenteditable/i.test(brenda);
    const kaEmail = tipet.includes('email') || /name=["']?[^"'\s>]*e-?mail|placeholder=["'][^"']*e-?mail|id=["']?[^"'\s>]*e-?mail/i.test(tekstFushash);
    const kaPassword = tipet.includes('password');
    const eshteKerkim = tipet.includes('search') || /role=["']search|name=["'](q|s|query|search)["']|action=["'][^"']*search/i.test(tekstFushash);
    const kaMesazh = /name=["']?[^"'\s>]*(message|msg|comment|inquiry|enquiry|details|description|question|nachricht)|placeholder=["'][^"']*(message|how can we help|tell us|your question)/i.test(tekstFushash);
    const tekstet = tipet.filter(t => ['text', 'email', 'tel', 'url', 'textarea', 'select'].includes(t)).length;
    const wp = /wpcf7|wpforms|gform_|elementor-form|ninja-forms|fluentform|formidable|contact-form/i.test(att + brenda);
    const capt = PXFO_CAPTCHA.test(brenda);
    dalja.push({ kaTextarea, kaEmail, kaPassword, eshteKerkim, kaMesazh, tekstet, wp, capt, copa: m[0].slice(0, 2500) });
  }
  return dalja;
}

function pxfoKlasifiko(html, urlFinal) {
  html = String(html || '');
  const r = { statusi: 'pa_forme', ndertuesi: null, ka_email: /mailto:[^"'\s>]+@/i.test(html), captcha: PXFO_CAPTCHA.test(html), chat: PXFO_CHAT.test(html), paqarte: [] };
  let path = '/'; try { path = new URL(urlFinal || 'https://x/').pathname.toLowerCase(); } catch (e) {}
  const teksti = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  if (/^\/(login|signin|sign-in|auth|account\/login|users\/sign_in)/.test(path) || PXFO_LOGIN_TEKST.test(teksti)) { r.statusi = 'login'; return r; }
  const format = pxfoFormat(html);
  const kontakti = format.filter(f => !f.eshteKerkim && !f.kaPassword && (f.kaTextarea || f.kaMesazh) && (f.kaEmail || f.tekstet >= 2));
  if (kontakti.length) { r.statusi = (kontakti.some(f => f.capt) || r.captcha) ? 'captcha' : 'forme'; return r; }
  for (const [emri, re] of PXFO_NDERTUESIT) if (re.test(html)) { r.ndertuesi = emri; r.statusi = r.captcha ? 'captcha' : 'forme_jashtme'; return r; }
  // Formulare qe s'jane qarte kontakt (p.sh. pa textarea, por me disa fusha): i shkojne AI-se
  r.paqarte = format.filter(f => !f.eshteKerkim && !f.kaPassword && f.tekstet >= 2 && !(f.tekstet === 1 && f.kaEmail)).map(f => f.copa).slice(0, 3);
  if (r.paqarte.length) { r.statusi = 'i_paqarte'; return r; }
  if (r.ka_email) { r.statusi = 'vetem_email'; return r; }
  if (r.chat) { r.statusi = 'chat'; return r; }
  return r;
}

async function pxfoPyetAI(copat, domaini) {
  if (!pxfoCelesi()) return null;
  const prompt = 'You check HTML forms from the website ' + domaini + '. Decide if ANY of these forms lets a visitor send a free-text message to the company (a contact / inquiry / support / partnership form). ' +
    'Newsletter signups (only email), search, login, checkout, demo booking without a message box, and job applications are NOT contact forms. ' +
    'Answer JSON only: {"kontakt": true|false, "login": true|false}. "login" = the form requires logging in first.\n\n' +
    copat.map((c, i) => 'FORM ' + (i + 1) + ':\n' + String(c).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ' ').slice(0, 2500)).join('\n\n');
  try {
    const r = await pxfoMerr('https://api.openai.com/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + pxfoCelesi() },
      body: JSON.stringify({ model: PXFO_MODELI, messages: [{ role: 'user', content: prompt }], response_format: { type: 'json_object' } }) }, 60000, 'json');
    if (!r.ok || !r.trupi) return null;
    const t = (((r.trupi.choices || [])[0] || {}).message || {}).content || '';
    return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
  } catch (e) { return null; }
}

// Studimi i nje domaini. Kthen { statusi, url_kontakt, burimi, ndertuesi, ka_email, ai }
async function pxfoStudio(rr) {
  const d = rr.domaini;
  let rez = null, url = null, burimi = null;
  // 1) Arkivi: vetem kur faqja e arkivuar eshte faqja e kontaktit
  if (rr.url && /\/(contact|kontakt|get-in-touch)/i.test(rr.url) && rr.warc_file && rr.warc_offset != null && rr.warc_gjatesia) {
    try {
      const w = await pxfoMerrWarc(rr.warc_file, Number(rr.warc_offset), Number(rr.warc_gjatesia));
      if (w.status >= 200 && w.status < 300 && w.html) { rez = pxfoKlasifiko(w.html, rr.url); url = rr.url; burimi = 'arkiv'; }
    } catch (e) {}
  }
  // 2) Faqja e gjalle, kur arkivi s'dha pergjigje te qarte
  if (!rez || ['pa_forme', 'vetem_email', 'chat', 'i_paqarte'].includes(rez.statusi)) {
    let baza = null, home = null, lejo = null, robotsNdalon = false;
    for (const b of ['https://' + d, 'https://www.' + d]) {
      lejo = await pxfoRobots(b);
      if (!lejo('/')) { robotsNdalon = true; break; }
      home = await pxfoFaqe(b + '/');
      if (home.ok) { baza = b; break; }
    }
    if (!baza) {
      if (!rez) return { statusi: robotsNdalon ? 'robots' : 'jo_aktive', url_kontakt: null, burimi: 'live', ndertuesi: null, ka_email: false, ai: false };
    } else {
      const lidhjet = pxfoLidhjetKontakt(home.html, home.url, d);
      ['/contact', '/contact-us'].forEach(x => lidhjet.push(baza + x));
      const pare = new Set(); let liveRez = null, liveUrl = null;
      for (const l of lidhjet) {
        if (pare.size >= 3) break;
        if (pare.has(l)) continue; pare.add(l);
        let p = '/'; try { p = new URL(l).pathname; } catch (e) {}
        if (!lejo(p)) continue;
        await pritje(1000);
        const g = await pxfoFaqe(l);
        if (!g.ok) continue;
        const k = pxfoKlasifiko(g.html, g.url);
        if (!liveRez || pxfoPesha(k.statusi) > pxfoPesha(liveRez.statusi)) { liveRez = k; liveUrl = g.url; }
        if (['forme', 'forme_jashtme', 'captcha', 'login'].includes(k.statusi)) break;
      }
      // Edhe faqja kryesore mund ta kete formularin
      const kh = pxfoKlasifiko(home.html, home.url);
      if (!liveRez || pxfoPesha(kh.statusi) > pxfoPesha(liveRez.statusi)) { liveRez = kh; liveUrl = home.url; }
      if (!rez || pxfoPesha(liveRez.statusi) >= pxfoPesha(rez.statusi)) { rez = liveRez; url = liveUrl; burimi = 'live'; }
    }
  }
  const dalja = { statusi: rez.statusi, url_kontakt: url, burimi, ndertuesi: rez.ndertuesi, ka_email: !!rez.ka_email, ai: false };
  // 3) AI vetem per formularet e paqarte
  if (rez.statusi === 'i_paqarte' && rez.paqarte.length) {
    const a = await pxfoPyetAI(rez.paqarte, d);
    if (a) { dalja.ai = true; dalja.statusi = a.login ? 'login' : a.kontakt ? (rez.captcha ? 'captcha' : 'forme') : (rez.ka_email ? 'vetem_email' : 'pa_forme'); }
  }
  return dalja;
}
// Sa "e dobishme" eshte nje pergjigje (zgjidhet me e mira midis faqeve)
function pxfoPesha(s) { return { forme: 9, forme_jashtme: 8, captcha: 7, login: 6, i_paqarte: 5, vetem_email: 4, chat: 3, pa_forme: 2, robots: 1, jo_aktive: 0 }[s] || 0; }

module.exports = function (app, pool, iAdmin) {
  let duke = false;
  (async () => {
    await pool.query(`CREATE TABLE IF NOT EXISTS pxse_formularet_ngarkimet (
      id SERIAL PRIMARY KEY, emri TEXT, total INT NOT NULL DEFAULT 0,
      gjendja TEXT NOT NULL DEFAULT 'duke', gabimi TEXT, ai_thirrje INT NOT NULL DEFAULT 0,
      krijuar_at TIMESTAMPTZ DEFAULT now(), perfunduar_at TIMESTAMPTZ)`);
    await pool.query(`CREATE TABLE IF NOT EXISTS pxse_formularet (
      id BIGSERIAL PRIMARY KEY,
      ngarkimi_id INT NOT NULL REFERENCES pxse_formularet_ngarkimet(id) ON DELETE CASCADE,
      domaini TEXT NOT NULL UNIQUE, b2b BOOLEAN,
      url TEXT, warc_file TEXT, warc_offset BIGINT, warc_gjatesia INT,
      gjendja TEXT NOT NULL DEFAULT 'pritje',
      statusi TEXT, url_kontakt TEXT, burimi TEXT, ndertuesi TEXT, ka_email BOOLEAN, ai BOOLEAN NOT NULL DEFAULT false,
      gabimi TEXT, kontrolluar_at TIMESTAMPTZ,
      dergimi TEXT, dergimi_at TIMESTAMPTZ, dergimi_shenim TEXT)`);
    await pool.query('CREATE INDEX IF NOT EXISTS idx_pxfo_ng ON pxse_formularet (ngarkimi_id, gjendja)');
    await pool.query('CREATE INDEX IF NOT EXISTS idx_pxfo_st ON pxse_formularet (statusi)');
    setTimeout(() => nis(), 30000).unref(); // pas rinisjes se serverit vazhdon aty ku mbeti
  })().catch(e => console.error('pxse formularet init:', e.message));

  async function nis() {
    if (duke) return; duke = true;
    try {
      for (;;) {
        const ng = (await pool.query("SELECT * FROM pxse_formularet_ngarkimet WHERE gjendja='duke' ORDER BY id LIMIT 1")).rows[0];
        if (!ng) break;
        const grupi = (await pool.query("SELECT * FROM pxse_formularet WHERE ngarkimi_id=$1 AND gjendja='pritje' ORDER BY id LIMIT $2", [ng.id, PXFO_GRUP])).rows;
        if (!grupi.length) { await pool.query("UPDATE pxse_formularet_ngarkimet SET gjendja='gati', perfunduar_at=now() WHERE id=$1 AND gjendja='duke'", [ng.id]); continue; }
        let i = 0;
        const punetor = async () => {
          for (;;) {
            const rr = grupi[i++]; if (!rr) return;
            const gj = (await pool.query('SELECT gjendja FROM pxse_formularet_ngarkimet WHERE id=$1', [ng.id])).rows[0];
            if (!gj || gj.gjendja !== 'duke') return;
            try {
              const s = await pxfoStudio(rr);
              await pool.query(`UPDATE pxse_formularet SET gjendja='bere', statusi=$2, url_kontakt=$3, burimi=$4, ndertuesi=$5, ka_email=$6, ai=$7, gabimi=NULL, kontrolluar_at=now() WHERE id=$1`,
                [rr.id, s.statusi, s.url_kontakt, s.burimi, s.ndertuesi, !!s.ka_email, !!s.ai]);
              if (s.ai) await pool.query('UPDATE pxse_formularet_ngarkimet SET ai_thirrje=ai_thirrje+1 WHERE id=$1', [ng.id]);
            } catch (e) {
              await pool.query("UPDATE pxse_formularet SET gjendja='gabim', gabimi=$2, kontrolluar_at=now() WHERE id=$1", [rr.id, String(e.message).slice(0, 300)]);
            }
          }
        };
        await Promise.all(Array.from({ length: PXFO_PARALEL }, punetor));
      }
    } catch (e) { console.error('pxse formularet:', e.message); }
    duke = false;
  }

  // Ngarkimi i CSV-se: kolonat domaini (detyrim); opsionale url, warc_filename, warc_record_offset, warc_record_length, b2b
  app.post('/api/admin/pxse/formularet/ngarko', iAdmin, express.text({ type: () => true, limit: '25mb' }), async (req, res) => {
    try {
      const rreshta = pxfoLexoCsv(req.body);
      if (rreshta.length < 2) return res.status(400).json({ error: 'CSV bosh.' });
      const koka = rreshta[0].map(x => String(x).trim().toLowerCase());
      const ix = k => koka.indexOf(k);
      const iD = ix('domaini') >= 0 ? ix('domaini') : ix('domain');
      if (iD < 0) return res.status(400).json({ error: 'Mungon kolona "domaini".' });
      const iU = ix('url'), iF = ix('warc_filename'), iO = ix('warc_record_offset'), iL = ix('warc_record_length'), iB = ix('b2b');
      const emri = String(req.query.emri || 'CSV').slice(0, 120);
      const ng = (await pool.query('INSERT INTO pxse_formularet_ngarkimet (emri) VALUES ($1) RETURNING id', [emri])).rows[0];
      let shtuar = 0, dyfish = 0;
      const vlerat = [];
      for (const r of rreshta.slice(1)) {
        const d = pxfoPastroDomain(r[iD]); if (!d) continue;
        vlerat.push([d, iB >= 0 ? String(r[iB]).trim() === '1' : null, iU >= 0 ? r[iU] || null : null, iF >= 0 ? r[iF] || null : null,
          iO >= 0 && r[iO] ? Number(r[iO]) : null, iL >= 0 && r[iL] ? Number(r[iL]) : null]);
      }
      for (let k = 0; k < vlerat.length; k += 500) {
        const pjesa = vlerat.slice(k, k + 500);
        const p = [], args = [];
        pjesa.forEach((v, j) => { p.push('($1,$' + (j * 6 + 2) + ',$' + (j * 6 + 3) + ',$' + (j * 6 + 4) + ',$' + (j * 6 + 5) + ',$' + (j * 6 + 6) + ',$' + (j * 6 + 7) + ')'); args.push(...v); });
        const r = await pool.query('INSERT INTO pxse_formularet (ngarkimi_id, domaini, b2b, url, warc_file, warc_offset, warc_gjatesia) VALUES ' + p.join(',') + ' ON CONFLICT (domaini) DO NOTHING', [ng.id, ...args]);
        shtuar += r.rowCount; dyfish += pjesa.length - r.rowCount;
      }
      await pool.query('UPDATE pxse_formularet_ngarkimet SET total=$2 WHERE id=$1', [ng.id, shtuar]);
      if (!shtuar) await pool.query("UPDATE pxse_formularet_ngarkimet SET gjendja='gati', perfunduar_at=now() WHERE id=$1", [ng.id]);
      nis();
      res.json({ ok: true, id: ng.id, shtuar, dyfish });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/admin/pxse/formularet', iAdmin, async (req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
      const ngarkimet = (await pool.query(`SELECT n.*, COUNT(f.id) FILTER (WHERE f.gjendja<>'pritje')::int AS bere
        FROM pxse_formularet_ngarkimet n LEFT JOIN pxse_formularet f ON f.ngarkimi_id=n.id GROUP BY n.id ORDER BY n.id DESC`)).rows;
      const statuset = (await pool.query(`SELECT COALESCE(statusi, CASE WHEN gjendja='gabim' THEN 'gabim' END) s, COUNT(*)::int n FROM pxse_formularet WHERE gjendja<>'pritje' GROUP BY 1`)).rows;
      const kushtet = [], args = [];
      if (req.query.statusi === 'gabim') kushtet.push("gjendja='gabim'");
      else if (req.query.statusi) { args.push(String(req.query.statusi)); kushtet.push('statusi=$' + args.length); }
      if (req.query.b2b === '1') kushtet.push('b2b IS TRUE');
      if (req.query.q) { args.push('%' + String(req.query.q).toLowerCase() + '%'); kushtet.push('domaini LIKE $' + args.length); }
      const ku = kushtet.length ? 'WHERE ' + kushtet.join(' AND ') : "WHERE gjendja<>'pritje'";
      const faqja = Math.max(0, parseInt(req.query.faqja, 10) || 0);
      const lista = (await pool.query(`SELECT domaini, b2b, statusi, gjendja, url_kontakt, burimi, ndertuesi, ka_email, ai, gabimi, kontrolluar_at FROM pxse_formularet ${ku}
        ORDER BY kontrolluar_at DESC NULLS LAST, id LIMIT 100 OFFSET ${faqja * 100}`, args)).rows;
      const totali = (await pool.query(`SELECT COUNT(*)::int n FROM pxse_formularet ${ku}`, args)).rows[0].n;
      res.json({ ok: true, ngarkimet, statuset, lista, totali, duke, ka_celes: !!pxfoCelesi() });
    } catch (e) { res.status(500).json({ error: e.message }); }
  });

  app.get('/api/admin/pxse/formularet.csv', iAdmin, async (req, res) => {
    try {
      const args = [], ku = [];
      if (req.query.statusi) { args.push(String(req.query.statusi)); ku.push('statusi=$1'); }
      const r = await pool.query(`SELECT domaini, statusi, url_kontakt, ndertuesi, b2b, burimi FROM pxse_formularet ${ku.length ? 'WHERE ' + ku.join(' AND ') : "WHERE gjendja='bere'"} ORDER BY domaini`, args);
      const q = v => { const s = v == null ? '' : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
      res.set('Content-Type', 'text/csv; charset=utf-8');
      res.set('Content-Disposition', 'attachment; filename="formularet' + (req.query.statusi ? '-' + String(req.query.statusi).replace(/[^a-z_]/g, '') : '') + '.csv"');
      res.send('domaini,statusi,url_kontakt,ndertuesi,b2b,burimi\n' + r.rows.map(x => [x.domaini, x.statusi, x.url_kontakt, x.ndertuesi, x.b2b ? 1 : 0, x.burimi].map(q).join(',')).join('\n'));
    } catch (e) { res.status(500).send(e.message); }
  });

  app.post('/api/admin/pxse/formularet/:id/ndalo', iAdmin, async (req, res) => {
    await pool.query("UPDATE pxse_formularet_ngarkimet SET gjendja='ndalur' WHERE id=$1 AND gjendja='duke'", [parseInt(req.params.id, 10)]).catch(() => {});
    res.json({ ok: true });
  });
  app.post('/api/admin/pxse/formularet/:id/vazhdo', iAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    await pool.query("UPDATE pxse_formularet SET gjendja='pritje', gabimi=NULL WHERE ngarkimi_id=$1 AND gjendja='gabim'", [id]).catch(() => {});
    await pool.query("UPDATE pxse_formularet_ngarkimet SET gjendja='duke', gabimi=NULL, perfunduar_at=NULL WHERE id=$1", [id]).catch(() => {});
    nis(); res.json({ ok: true });
  });
  app.delete('/api/admin/pxse/formularet/:id', iAdmin, async (req, res) => {
    await pool.query('DELETE FROM pxse_formularet_ngarkimet WHERE id=$1', [parseInt(req.params.id, 10)]).catch(() => {});
    res.json({ ok: true });
  });
};
module.exports.pxfoKlasifiko = pxfoKlasifiko; // per testim
