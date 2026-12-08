<!DOCTYPE html>
<html lang="sq">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PhronexusAI · Admin</title>
<link rel="stylesheet" href="/css/style.css">
<style>
.kerkesaTbl { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.kerkesaTr { display:grid; grid-template-columns:1.5fr 2fr auto; gap:12px; align-items:center; padding:12px 14px; border-bottom:1px solid #20262f; }
.kerkesaTr:last-child { border-bottom:none; }
.kerkesaIdent { display:flex; align-items:center; gap:10px; min-width:0; }
.kerkesaTxt { font-size:13px; line-height:1.4; }
.rekBizTbl { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.rekBizTr { display:flex; align-items:center; justify-content:space-between; padding:12px 14px; border-bottom:1px solid #20262f; cursor:pointer; }
.rekBizTr:last-child { border-bottom:none; }
.rekBizTr:hover { background:#131820; }
.rekNumri { color:var(--mut); font-size:13px; }
.rekTbl { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.rekThead, .rekTr { display:grid; grid-template-columns:2.2fr .9fr .7fr .8fr .8fr .9fr; align-items:center; gap:8px; padding:11px 14px; }
.rekThead { background:#0e1116; color:var(--mut); font-size:11px; text-transform:uppercase; letter-spacing:.05em; border-bottom:1px solid var(--line); }
.rekTr { border-bottom:1px solid #20262f; cursor:pointer; font-size:13px; }
.rekTr:last-child { border-bottom:none; }
.rekTr:hover { background:#131820; }
.rekTip2 { text-transform:uppercase; font-size:11px; color:#7aa2ff; }
.njToolbar { display:flex; gap:12px; align-items:center; margin:6px 0 10px; flex-wrap:wrap; }
.njFiltra { display:flex; gap:6px; }
.njFbtn { padding:6px 12px; border-radius:8px; border:1px solid var(--line); background:#0e1116; color:var(--txt); cursor:pointer; font-size:12px; font-family:inherit; }
.njFbtn.active { background:#3b82f6; color:#fff; border-color:#3b82f6; }
.njTblWrap { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.njTbl { max-height:320px; overflow-y:auto; }
.njThead, .njTr { display:grid; grid-template-columns:32px 2.2fr .8fr .7fr .8fr .8fr; align-items:center; gap:8px; padding:10px 12px; }
.njThead { position:sticky; top:0; background:#0e1116; color:var(--mut); font-size:11px; text-transform:uppercase; letter-spacing:.05em; border-bottom:1px solid var(--line); z-index:1; }
.njTr { border-bottom:1px solid #20262f; cursor:pointer; font-size:13px; }
.njTr:last-child { border-bottom:none; }
.njTr:hover { background:#131820; }
.njIdent { display:flex; align-items:center; gap:10px; min-width:0; }
.njBizLogo { width:34px; height:34px; border-radius:8px; object-fit:cover; flex:0 0 auto; }
.njBizLogoTxt { display:flex; align-items:center; justify-content:center; background:#1c2430; color:#7aa2ff; font-weight:700; font-size:14px; }
.njId2 { display:flex; flex-direction:column; min-width:0; }
.njBizNm { font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.njBizEm { font-size:11px; color:var(--mut); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.njBizTip { text-transform:uppercase; font-size:11px; color:#7aa2ff; }
.njChk { width:17px; height:17px; cursor:pointer; }
.njBizRresht { display:flex; align-items:center; gap:12px; padding:10px 12px; cursor:pointer; border-radius:8px; transition:.12s; }
.njBizRresht:hover { background:#131820; }
.njBizLogo { width:32px; height:32px; border-radius:8px; background:#1c2430; color:#7aa2ff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:14px; flex:0 0 auto; }
.njBizInfo { display:flex; flex-direction:column; }
.njBizNm { font-weight:600; font-size:14px; }
.njBizTip { font-size:12px; color:var(--mut); text-transform:uppercase; }
.njChk { width:18px; height:18px; cursor:pointer; flex:0 0 auto; }
.bizGrid { display:grid; grid-template-columns:repeat(auto-fill,minmax(240px,1fr)); gap:12px; align-content:start; }
.bizCard { display:flex; gap:12px; align-items:center; padding:14px; border:1px solid var(--line); border-radius:12px; background:#0e1116; cursor:pointer; transition:.15s; }
.bizCard:hover { border-color:var(--acc,#3b82f6); background:#131820; }
.bizLogo { width:44px; height:44px; border-radius:10px; object-fit:cover; flex:0 0 auto; }
.bizLogoTxt { display:flex; align-items:center; justify-content:center; background:#1c2430; color:#7aa2ff; font-weight:700; font-size:18px; }
.bizCardBody { min-width:0; flex:1; }
.bizCardName { font-weight:600; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.bizCardEmail { font-size:12px; color:var(--mut); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px; }
.bizCardStats { display:flex; gap:12px; margin-top:8px; font-size:12px; color:#8b93a7; }
.anavbar { border-bottom:1px solid var(--line); padding:8px 20px; }
.anav { display:flex; gap:6px; flex-wrap:wrap; }
.anav button { background:none; border:1px solid transparent; color:var(--mut); padding:7px 12px; border-radius:8px; cursor:pointer; font-size:14px; }
.anav button:hover { color:var(--txt); }
.anav button.active { background:#0e1116; color:var(--acc); border-color:var(--line); }
.subnav { display:block; width:100%; text-align:left; background:none; border:none; color:var(--txt); padding:10px; border-radius:8px; cursor:pointer; font-size:14px; margin-bottom:2px; }
.subnav:hover { background:#0e1116; }
.subnav.active { background:#0e1116; color:var(--acc); }
.bizrow { display:flex; align-items:center; gap:12px; padding:11px 10px; border-radius:10px; cursor:pointer; border-bottom:1px solid #20262f; }
.bizrow:hover { background:#0e1116; }
.circle { width:38px; height:38px; border-radius:50%; background:#0a1b2e; color:var(--acc); border:1px solid #1e3a5f; display:flex; align-items:center; justify-content:center; font-weight:600; flex:0 0 auto; }
.bizrow .bn { font-size:14px; font-weight:500; }
.bizrow .be { font-size:12px; color:var(--mut); }
.sect { margin-bottom:20px; }
.sect h3 { font-size:13px; text-transform:uppercase; letter-spacing:.06em; color:var(--mut); border-bottom:1px solid var(--line); padding-bottom:6px; margin:0 0 8px; }
.stats { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; }
.stat { background:#0e1116; border:1px solid var(--line); border-radius:10px; padding:12px 14px; }
.stat .v { font-size:22px; font-weight:700; color:var(--acc); }
.stat .l { font-size:12px; color:var(--mut); margin-top:2px; }
.back { background:none; border:none; color:var(--mut); cursor:pointer; font-size:14px; padding:0 0 12px; }
.drow { display:grid; grid-template-columns:180px 1fr; gap:14px; padding:9px 0; border-bottom:1px solid #20262f; font-size:14px; align-items:start; }
.drow .k { color:var(--mut); }
.drow .v { word-break:break-word; }
@media (max-width:700px){ .drow{ grid-template-columns:1fr; gap:2px; } .drow .k{ font-size:12px; } }
@media (max-width:700px){
.anav { overflow-x:auto; flex-wrap:nowrap; -webkit-overflow-scrolling:touch; }
.anav button { flex:0 0 auto; white-space:nowrap; }
/* style.css e fsheh .sidebar krejt ne celular (mendu per #mobDrawer te aplikacionit publik) —
   admin-i s'ka #mobDrawer te vetin, prandaj e kthejme dukshmerine ketu, si rresht horizontal. */
.sidebar{ display:block !important; width:100% !important; height:auto !important;
  position:static !important; border-right:none !important; border-bottom:1px solid var(--line);
  padding:8px !important; overflow:visible !important; }
.appwrap{ flex-direction:column !important; } /* sidebar sipër, main poshtë — jo krah-per-krah */
#bizNav, #njoftNav { display:flex; overflow-x:auto; gap:8px; -webkit-overflow-scrolling:touch; }
.subnav { width:auto; white-space:nowrap; flex:0 0 auto; margin-bottom:0; }
}
.kfilter{ display:flex; gap:12px; }
.kbtn{ flex:1; padding:14px; background:transparent; border:1px solid #2a313c; border-radius:10px;
color:#e6edf3; font-size:15px; font-weight:700; letter-spacing:.05em; cursor:pointer; font-family:inherit; }
.kbtn:hover{ border-color:#4a9eff; }
.kbtn.active{ border-color:#4a9eff; background:#4a9eff18; color:#4a9eff; }
.kcols{ display:flex; gap:16px; }
.kcol{ flex:1; }
.ksmall{ font-size:12px; color:#8b949e; margin-bottom:8px; }
.kinput{ width:100%; box-sizing:border-box; padding:9px 12px; background:#0e1116; border:1px solid #2a313c;
border-radius:8px; color:#e6edf3; font-size:14px; font-family:inherit; margin-bottom:8px; }
.kcarousel{ max-height:200px; overflow-y:auto; border:1px solid #2a313c; border-radius:10px; background:#0e1116; }
.kitem{ padding:10px 14px; border-bottom:1px solid #1c2230; cursor:pointer; font-size:14px; }
.kitem:last-child{ border-bottom:none; }
.kitem:hover{ background:#161b22; }
.kitem.sel{ background:#4a9eff22; color:#4a9eff; font-weight:600; }
.kitem.disabled{ opacity:.35; cursor:not-allowed; }
.ktabela{ border:1px solid #2a313c; border-radius:10px; overflow:hidden; }
.krow{ display:flex; align-items:center; padding:11px 14px; border-bottom:1px solid #1c2230; font-size:14px; }
.mktGridFushatat{ display:grid; grid-template-columns:1.6fr 1.6fr 1.4fr 1.4fr 1fr 1.5fr 1.2fr; gap:10px; padding:10px 12px; align-items:center; border-bottom:1px solid #1c2230; font-size:13px; }
.mktGridLog{ display:grid; grid-template-columns:1.3fr 1.8fr 1.4fr 1.4fr .8fr 2fr; gap:10px; padding:10px 12px; align-items:center; border-bottom:1px solid #1c2230; font-size:13px; }
.mktGridFushatat>span, .mktGridLog>span{ min-width:0; overflow-wrap:anywhere; }
.mktGridEm{ display:grid; grid-template-columns:1.2fr 2fr 1fr 1.3fr 1.2fr .8fr 1.3fr 1.3fr; gap:10px; padding:10px 12px; align-items:center; border-bottom:1px solid #1c2230; font-size:13px; }
.mktGridFushatat.mktHead, .mktGridLog.mktHead, .mktGridEm.mktHead{ background:#161b22; color:#8b949e; font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:.04em; position:sticky; top:0; }
.krow:last-child{ border-bottom:none; }
.krow.khead{ background:#161b22; color:#8b949e; font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:.04em; }
.kc1{ flex:1; }
.kc2{ width:70px; text-align:center; font-weight:700; color:#4a9eff; }
.kc3{ width:56px; text-align:center; font-size:13px; }
.khead .kc2{ color:#8b949e; font-weight:600; }
.kright{ text-align:right; }
/* Admin: sidebar-i i dashboard-it publik kolapson ne hover (56px->220px) — ketu
   duhet gjithmone i hapur, pa u mbyllur, pavaresisht ku shkon mausi. */
.sidebar{ width:220px !important; overflow-y:auto !important; }
@media (max-width:700px){ .sidebar{ width:100% !important; height:auto !important; } }
.sidebar .snItem .snLbl, .sidebar .snLbl{ opacity:1 !important; }
</style>
</head>
<body>
<header class="topbar">
<div class="logo">IMYR·ADMIN</div>
<div id="aright"></div>
</header>
<div class="anavbar hide" id="anavbar"><div class="anav" id="anav"></div></div>

<!-- LOGIN -->
<div class="wrap" id="loginBox">
<div class="card" style="max-width:380px;margin:40px auto;">
<h2 class="h">Admin — Hyr</h2>
<p class="small" style="margin:2px 0 8px;">Vetëm për administratorin.</p>
<label>Fjalëkalimi</label>
<input id="pass" type="password" placeholder="••••••">
<button class="primary" id="btn" onclick="hyr()">Hyr</button>
<div class="msg" id="msg"></div>
</div>
</div>

<!-- APP -->
<div id="app" class="hide"><div id="content"></div></div>

<script>
const $ = id => document.getElementById(id);
const SECTIONS = [
{ k:'bizneset', l:'Bizneset' },
{ k:'b1', l:'Kombinimet AI' }, { k:'b2', l:'Njoftime' },
{ k:'b4', l:'Përzgjedhjet' }, { k:'kufijte', l:'Kufijtë & faqja publike' }, { k:'mkt', l:'Marketingu' }, { k:'pxse', l:'Shërbimet falas' }, { k:'seo', l:'SEO' }
];
const SEO_SUB = [ { k:'reddit', l:'Reddit (Google Alerts)' } ];
let curSeoSub = 'reddit';
const MKT_SUB = [
{ k:'dergimet', l:'Dërgimet' }, { k:'analitika', l:'Analitika' }, { k:'emailet', l:'Email-et' }, { k:'terejat', l:'Biznese të reja' }, { k:'backlinket', l:'Backlinke (eksperiment)' }, { k:'lista', l:'Lista e platformave' }, { k:'formularet', l:'Formularët e kontaktit' }
];
let curMktSub = 'dergimet';
const NJOFT_SUB = [
{ k:'kerkesa', l:'Kërkesat nga asistenti virtual' },
{ k:'pritje', l:'Lista e pritjes — Teams & Roles' },
{ k:'dergo', l:'Dërgo njoftim' },
{ k:'ndryshime', l:'Çfarë të re (publik)' },
{ k:'email', l:'Dërgo Email' },
{ k:'suport', l:'Suport' }
];
let curNjoftSub = 'kerkesa';
const BIZ_SUB = [
{ k:'bizneset', l:'Llogaritë' },
{ k:'balancat', l:'Balancat' },
{ k:'r2', l:'Ankandet' }, { k:'r3', l:'Reklamat' }, { k:'r4', l:'Rreshti 4' }
];
let curSec = 'bizneset', curBizSub = 'bizneset';

// ---- LOGIN ----
async function hyr(){
$('btn').disabled=true; $('msg').textContent='';
try{
const r=await(await fetch('/api/admin/hyr',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({password:$('pass').value})})).json();
if(r.error){ $('msg').className='msg err'; $('msg').textContent=r.error; $('btn').disabled=false; return; }
showApp();
}catch(e){ $('msg').className='msg err'; $('msg').textContent='Gabim: '+e.message; }
$('btn').disabled=false;
}
async function dil(){ await fetch('/api/admin/dil',{method:'POST'}); location.reload(); }
function showApp(){
$('loginBox').classList.add('hide');
$('app').classList.remove('hide');
$('anavbar').classList.remove('hide');
$('aright').innerHTML='<button class="btn ghost" onclick="dil()">Log out</button>';
renderNav(); selectSection('bizneset');
lpKujtesat(); setInterval(()=>lpKujtesat(),30*60*1000); // kujtesat për ripostim (Lista e platformave)
}
function renderNav(){
const n=$('anav'); n.innerHTML='';
SECTIONS.forEach(s=>{
const b=document.createElement('button');
b.textContent=s.l; if(s.k===curSec) b.className='active';
b.onclick=()=>selectSection(s.k);
n.appendChild(b);
});
}
function selectSection(k){ curSec=k; renderNav(); renderContent(); }
function renderContent(){
const c=$('content');
if(curSec==='bizneset'){ renderBizneset(c); return; }
if(curSec==='b1'){ renderKombinimet(c); return; }
if(curSec==='b2'){ renderNjoftime(c); return; }
if(curSec==='b4'){ renderPerzgjedhjet(c); return; }
if(curSec==='kufijte'){ renderKufijte(c); return; }
if(curSec==='mkt'){ renderMarketingu(c); return; }
if(curSec==='pxse'){ if(window.pxseRenderAdmin) pxseRenderAdmin(c); return; } // /js/pxse-admin.js
if(curSec==='seo'){ renderSeo(c); return; }
const lbl=(SECTIONS.find(s=>s.k===curSec)||{}).l||'';
c.innerHTML='<div class="wrap"><h2 class="h">'+lbl+'</h2><p class="small" style="margin-top:8px;">Së shpejti.</p></div>';
}

// ================= KUFIJTE E PLANEVE (pxse-kufijte.js) =================
async function renderKufijte(c){
  c.innerHTML='<div class="wrap" style="max-width:640px;">'+
    '<h2 class="h">Kufijtë e planeve</h2>'+
    '<p class="small" style="margin:2px 0 16px;">Vlejnë menjëherë pas ruajtjes (brenda 30 sekondave). Dita numërohet sipas orës së Berlinit.</p>'+
    '<div id="kfForma"><p class="small">Po ngarkoj…</p></div></div>';
  let r;
  try{ r=await(await fetch('/api/admin/pxse/kufijte')).json(); }catch(e){ $('kfForma').innerHTML='<p class="small">Gabim gjatë ngarkimit.</p>'; return; }
  if(!r||!r.ok){ $('kfForma').innerHTML='<p class="small">'+esc((r&&r.error)||'Gabim.')+'</p>'; return; }
  const k=r.kufijte||{};
  const fusha=(id,lbl,shp,v)=>'<div style="margin-bottom:14px;"><label class="small" style="display:block;font-weight:600;margin-bottom:4px;">'+lbl+'</label>'+
    '<input id="'+id+'" type="number" min="0" value="'+esc(String(v==null?'':v))+'" style="width:160px;padding:8px;background:#0e1116;border:1px solid var(--line);border-radius:8px;color:var(--txt);">'+
    '<div class="small mut" style="margin-top:4px;">'+shp+'</div></div>';
  $('kfForma').innerHTML=
    '<div style="border:1px solid var(--line);border-radius:10px;padding:16px;margin-bottom:14px;"><b>Ankandi</b><div style="height:10px"></div>'+
      fusha('kfKand','Kandidatë sipas AI-së',"Sa biznese me vlerësimin AI më të lartë për klientët e host-it marrin pjesë në çdo garë.",k.kandidate_ankand)+
      fusha('kfPrag','Pragu AI (0–1000)',"Përveç tyre, hyn kushdo me vlerësim AI mbi këtë prag.",k.prag_ai)+
    '</div>'+
    '<div style="border:1px solid var(--line);border-radius:10px;padding:16px;margin-bottom:14px;"><b>Pjesëmarrje në ditë, për secilën pishinë (Ankand dhe Balancë veç e veç)</b><div style="height:10px"></div>'+
      fusha('kfFalas','Plani falas',"Pas këtij numri, biznesi s'merr më pjesë në atë pishinë deri nesër. Te Balanca, vazhdon të japë derisa të barazohet me ato që mori sot, pastaj snippet-i dhe reklamat e tij ndalen deri nesër.",k.falas_dite)+
      fusha('kfPagese','Plani me pagesë',"Kufiri ditor për planin me pagesë.",k.pagese_dite)+
    '</div>'+
    '<button class="btn" onclick="kfRuaj()">Ruaj</button> <span class="small" id="kfMsg" style="margin-left:8px;"></span>'+
    '<div style="border:1px solid var(--line);border-radius:10px;padding:16px;margin-top:22px;"><b>Faqja publike — dërgimi i email-eve</b><div style="height:10px"></div>'+
      '<label style="display:flex;gap:10px;align-items:center;cursor:pointer;"><input type="checkbox" id="kfNumrat" '+(k.shfaq_numrat?'checked':'')+' onchange="kfNumrat(this)" style="width:auto;margin:0;">'+
      '<span>Shfaq numrin e bizneseve për çdo kategori dhe shtet</span></label>'+
      '<div class="small mut" style="margin-top:6px;">I fikur: te faqja publike shfaqen vetëm emrat e kategorive dhe shteteve, pa numra. Ndryshimi vlen menjëherë (brenda 30 sekondave).</div>'+
      '<span class="small" id="kfNumMsg"></span></div>';
}
async function kfNumrat(el){
  const m=$('kfNumMsg'); m.style.color=''; m.textContent='Po ruaj…'; el.disabled=true;
  try{
    const r=await(await fetch('/api/admin/pxse/kufijte/numrat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({shfaq:el.checked})})).json();
    if(!r.ok){ m.style.color='#e5484d'; m.textContent=r.error||'Gabim.'; el.checked=!el.checked; }
    else { m.style.color='#3fb950'; m.textContent=r.shfaq_numrat?'✓ Numrat shfaqen.':'✓ Numrat janë fshehur.'; }
  }catch(e){ m.style.color='#e5484d'; m.textContent='Gabim: '+e.message; el.checked=!el.checked; }
  el.disabled=false;
}
async function kfRuaj(){
  const m=$('kfMsg'); m.style.color=''; m.textContent='Po ruaj…';
  const body={ kandidate_ankand:$('kfKand').value, prag_ai:$('kfPrag').value, falas_dite:$('kfFalas').value, pagese_dite:$('kfPagese').value };
  try{
    const r=await(await fetch('/api/admin/pxse/kufijte',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})).json();
    if(!r.ok){ m.style.color='#e5484d'; m.textContent=r.error||'Gabim.'; return; }
    m.style.color='#3fb950'; m.textContent='✓ U ruajt.';
  }catch(e){ m.style.color='#e5484d'; m.textContent='Gabim: '+e.message; }
}

// ================= NJOFTIME (manuale nga admin) =================
var njBizneset = [];
// ================= SUPORT (kerkesa nga faqja "Ndihme & Suport") =================
async function renderSuportKerkesat(c){
  c.innerHTML='<div class="wrap" style="max-width:760px;">'+
    '<h2 class="h">Kërkesat e Suportit</h2>'+
    '<p class="small" style="margin:2px 0 16px;">Mesazhe që klientët kanë dërguar nga "Ndihmë & Suport".</p>'+
    '<div id="suportLista"><p class="small">Po ngarkoj…</p></div>'+
  '</div>';
  let r;
  try{ r=await(await fetch('/api/admin/suport-kerkesat')).json(); }catch(e){ $('suportLista').innerHTML='<p class="small">Gabim.</p>'; return; }
  const rows=r.kerkesat||[];
  const el=$('suportLista');
  if(!rows.length){ el.innerHTML='<p class="small mut">S\'ka kërkesa ende.</p>'; return; }
  el.innerHTML=rows.map(function(x){
    const eRe = x.statusi==='e_re';
    return '<div style="border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin-bottom:10px;'+(eRe?'border-left:3px solid #3b82f6;':'opacity:.7;')+'">'+
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">'+
        '<div><b>'+esc(x.subjekti||'(pa subjekt)')+'</b>'+
        '<div class="small mut">'+esc(x.biznes_emri||'')+' · '+esc(x.biznes_email||'')+' · '+new Date(x.created_at).toLocaleString('sq-AL')+'</div></div>'+
        (eRe ? '<button class="njBtn" onclick="suportShenoLexuar('+x.id+')">Shëno si të lexuar</button>' : '<span class="small mut">✓ Lexuar</span>')+
      '</div>'+
      '<p class="small" style="margin-top:10px;white-space:pre-wrap;">'+esc(x.mesazhi)+'</p>'+
    '</div>';
  }).join('');
}
async function suportShenoLexuar(id){
  try{ await fetch('/api/admin/suport-kerkesat/'+id+'/lexuar',{method:'POST'}); }catch(e){}
  renderSuportKerkesat($('content'));
}

function renderNjoftime(c){
c.innerHTML=
'<div class="appwrap">'+
'<aside class="sidebar"><div id="njoftNav"></div></aside>'+
'<main class="main" id="njoftMain"></main>'+
'</div>';
renderNjoftNav(); renderNjoftMain();
}
function renderNjoftNav(){
const n=$('njoftNav'); n.innerHTML='';
NJOFT_SUB.forEach(s=>{
const b=document.createElement('button');
b.className='subnav'+(s.k===curNjoftSub?' active':'');
b.textContent=s.l; b.onclick=()=>{ curNjoftSub=s.k; renderNjoftNav(); renderNjoftMain(); };
n.appendChild(b);
});
}
function renderNjoftMain(){
const m=$('njoftMain');
if(curNjoftSub==='kerkesa'){ renderNjoftKerkesa(m); return; }
if(curNjoftSub==='pritje'){ renderNjoftPritje(m); return; }
if(curNjoftSub==='dergo'){ renderNjoftDergo(m); return; }
if(curNjoftSub==='ndryshime'){ renderNjoftNdryshime(m); return; }
if(curNjoftSub==='email'){ renderNjoftEmail(m); return; }
if(curNjoftSub==='suport'){ renderSuportKerkesat(m); return; }
}
function renderNjoftKerkesa(m){
m.innerHTML=
'<h2 class="h">Kërkesat nga asistenti virtual</h2>'+
'<p class="small" style="margin:2px 0 12px;">Klientët që kërkuan të kontaktojnë ekipin përmes chat-it.</p>'+
'<div id="kerkesatLista"><p class="small">Po ngarkoj…</p></div>';
ngarkoKerkesat();
}
function renderNjoftPritje(m){
m.innerHTML=
'<h2 class="h">Lista e pritjes — Teams & Roles</h2>'+
'<p class="small" style="margin:2px 0 12px;">Klientët që u regjistruan interesin për veçorinë "Teams & Roles".</p>'+
'<div id="pritjeLista"><p class="small">Po ngarkoj…</p></div>';
ngarkoListenPritjes();
}
async function renderNjoftDergo(m){
m.innerHTML=
'<h2 class="h">Dërgo njoftim</h2>'+
'<p class="small" style="margin:2px 0 18px;">Zgjidh një ose disa biznese dhe dërgo një njoftim te ikona e ziles së tyre.</p>'+
'<label>Titulli *</label><input id="njTit" placeholder="Titulli i njoftimit">'+
'<label style="margin-top:12px;">Teksti</label><textarea id="njTek" placeholder="Përmbajtja e njoftimit" style="min-height:90px;"></textarea>'+
'<label style="margin-top:12px;">Buton (opsional)</label>'+
'<div style="display:flex;gap:10px;">'+
'<input id="njBtnLbl" placeholder="Teksti i butonit (p.sh. Rregullo)" style="flex:1;">'+
'<select id="njBtnVep" style="flex:1;background:#0e1116;color:var(--txt);border:1px solid var(--line);border-radius:8px;padding:8px;">'+
'<option value="">— pa buton —</option>'+
'<option value="reklamat">My Ads</option>'+
'<option value="snippetet">Hapësira e reklamave</option>'+
'<option value="konvertimi">Konvertimet</option>'+
'<option value="creatives">Krijo reklamë</option>'+
'</select>'+
'</div>'+
'<p class="small mut" style="margin-top:4px;">Nëse vendos buton, njoftimi qëndron derisa përdoruesi ta klikojë. Pa buton, largohet kur e lexon.</p>'+
'<label style="margin-top:16px;">Zgjidh bizneset *</label>'+
'<div class="njToolbar">'+
'<input class="kinput" id="njKerkim" placeholder="Kërko me emër…" oninput="njSetKerkim(this.value)">'+
'<div class="njFiltra">'+
'<button class="njFbtn active" onclick="njSetTip(\'\',this)">Të gjitha</button>'+
'<button class="njFbtn" onclick="njSetTip(\'b2b\',this)">B2B</button>'+
'<button class="njFbtn" onclick="njSetTip(\'b2c\',this)">B2C</button>'+
'<button class="njFbtn" onclick="njSetTip(\'b2b2c\',this)">B2B2C</button>'+
'</div>'+
'</div>'+
'<div class="njTblWrap"><div class="njTbl">'+
'<div class="njThead"><span></span><span>Biznesi</span><span>Tipi</span><span>Pikët</span><span>Sjellë</span><span>Marrë</span></div>'+
'<div id="njLista"><p class="small" style="padding:14px;">Po ngarkoj…</p></div>'+
'</div></div>'+
'<button class="primary" style="margin-top:16px;" onclick="njDergo(this)">Dërgo njoftimin</button>'+
'<span class="small" id="njStat" style="margin-left:10px;"></span>'+
'<h3 style="margin:30px 0 6px;">Njoftimet e dërguara</h3>'+
'<p class="small mut" style="margin:0 0 10px;">Një njoftim zhduket nga zilja 10 minuta pasi klienti e sheh, ose kur klikon butonin. "Hiq" e largon menjëherë.</p>'+
'<div id="njDerguara"><p class="small">Po ngarkoj…</p></div>';
njNgarkoDerguara();
try{
njBizneset = await(await fetch('/api/admin/njoftime/bizneset')).json();
njRenderLista();
}catch(e){ $('njLista').innerHTML='<p class="small" style="padding:14px;">Gabim.</p>'; }
}
let emailZgjedhurit = new Set();
let emailModaliteti = 'zero'; // 'zero' ose 'shabllon'
let emailShablloniZgjedhur = null; // '7dite' ose '3muaj'
async function renderNjoftEmail(m){
m.innerHTML=
'<h2 class="h">Dërgo Email</h2>'+
'<p class="small" style="margin:2px 0 18px;">Dërgo email real (Gmail/Workspace) te një ose disa biznese.</p>'+
'<div style="display:flex;gap:20px;flex-wrap:wrap;margin-bottom:20px;">'+
  '<div class="card" style="flex:1;min-width:280px;cursor:pointer;" id="emailKutiaZero" onclick="emailZgjidhModalitet(\'zero\')">'+
    '<h3 class="h" style="font-size:15px;margin:0 0 10px;">✏️ Nga zero</h3>'+
    '<div id="emailFormaZero"></div>'+
  '</div>'+
'</div>'+
'<h3 class="h" style="font-size:15px;margin:0 0 10px;">Zgjidh marrësit</h3>'+
'<div id="emailBiznesetCarousel" style="display:flex;gap:10px;overflow-x:auto;padding:6px 2px 14px;"><p class="small">Po ngarkoj…</p></div>'+
'<button class="primary" style="max-width:260px;" onclick="emailDergoManual(this)">Dërgo email-in</button>'+
'<span class="small" id="emailStat" style="margin-left:10px;"></span>';
emailZgjedhurit = new Set(); emailModaliteti='zero'; emailShablloniZgjedhur=null;
emailRenderFormaZero();
emailRenderShabllonet();
try{
  const r = await (await fetch('/api/admin/email/bizneset')).json();
  const el = $('emailBiznesetCarousel');
  const rows = r.bizneset||[];
  if(!rows.length){ el.innerHTML='<p class="small mut">Ende s\'ka biznese me email.</p>'; return; }
  el.innerHTML = rows.map(b=>
    '<div id="emailBiz'+b.id+'" onclick="emailToggleBiz('+b.id+')" style="flex:0 0 auto;width:110px;padding:10px;border-radius:10px;border:1px solid var(--line);cursor:pointer;text-align:center;">'+
      '<div style="width:36px;height:36px;border-radius:50%;background:var(--acc);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;margin:0 auto 6px;overflow:hidden;">'+
        (b.logo_url ? '<img src="'+esc(b.logo_url)+'" style="width:100%;height:100%;object-fit:cover;">' : esc((b.emri||'?').charAt(0).toUpperCase()))+
      '</div>'+
      '<div class="small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(b.emri||'')+'</div>'+
    '</div>'
  ).join('');
}catch(e){ $('emailBiznesetCarousel').innerHTML='<p class="small">Gabim.</p>'; }
}
function emailRenderFormaZero(){
const el=$('emailFormaZero'); if(!el) return;
const aktiv = emailModaliteti==='zero';
const kaPermbajtje = !!(window.emailPermbajtjaHTML && window.emailPermbajtjaHTML.trim());
el.innerHTML =
'<label class="small">Titulli</label><input id="emailSubjZero" placeholder="Titulli i email-it" onfocus="emailZgjidhModalitet(\'zero\')">'+
'<label class="small" style="margin-top:8px;">Përmbajtja</label>'+
'<button type="button" class="btn" style="width:100%;margin-top:4px;" onclick="event.stopPropagation();emailZgjidhModalitet(\'zero\');emailHapRedaktues();">'+
  (kaPermbajtje ? '✓ Redakto përmbajtjen (e krijuar)' : '✏️ Hap redaktuesin')+
'</button>';
$('emailKutiaZero').style.borderColor = aktiv ? 'var(--acc)' : 'var(--line)';
}
var emailGjsEditor = null;
function emailHapRedaktues(){
  var overlay = document.createElement('div');
  overlay.id = 'emailGjsOverlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:10000;display:flex;align-items:center;justify-content:center;';
  overlay.innerHTML =
    '<div style="width:min(1100px,96vw);height:min(720px,92vh);background:#12151b;border-radius:12px;overflow:hidden;display:flex;flex-direction:column;">'+
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid var(--line);">'+
        '<span style="font-weight:600;">Redakto email-in</span>'+
        '<div>'+
          '<button class="primary" style="margin-right:8px;" onclick="emailRuajRedaktimin()">💾 Ruaj</button>'+
          '<button class="btn" onclick="emailMbyllRedaktues()">✕ Mbyll</button>'+
        '</div>'+
      '</div>'+
      '<div id="emailGjsMount" style="flex:1;min-height:0;"></div>'+
    '</div>';
  document.body.appendChild(overlay);
  emailNgarkoGrapes();
}
function emailMbyllRedaktues(){
  if(emailGjsEditor){ try{ emailGjsEditor.destroy(); }catch(e){} emailGjsEditor=null; }
  var ov=$('emailGjsOverlay'); if(ov) ov.remove();
}
function emailNgarkoGrapes(){
  function fillimi(){
    var mount=$('emailGjsMount'); if(!mount) return;
    emailGjsEditor = grapesjs.init({
      container: mount,
      height: '100%',
      fromElement: false,
      storageManager: false,
      plugins: ['grapesjs-preset-newsletter'],
      pluginsOpts: { 'grapesjs-preset-newsletter': {} },
      components: window.emailPermbajtjaHTML || '<div style="padding:20px;font-family:sans-serif;"><h2>Titulli</h2><p>Shkruaj përmbajtjen këtu…</p></div>'
    });
  }
  if(window.grapesjs && window.__gjsNewsletterLoaded){ fillimi(); return; }
  var link=document.createElement('link');
  link.rel='stylesheet';
  link.href='https://unpkg.com/grapesjs/dist/css/grapes.min.css';
  document.head.appendChild(link);
  var link2=document.createElement('link');
  link2.rel='stylesheet';
  link2.href='https://unpkg.com/grapesjs-preset-newsletter/dist/grapesjs-preset-newsletter.min.css';
  document.head.appendChild(link2);
  var script=document.createElement('script');
  script.src='https://unpkg.com/grapesjs';
  script.onload=function(){
    var script2=document.createElement('script');
    script2.src='https://unpkg.com/grapesjs-preset-newsletter';
    script2.onload=function(){ window.__gjsNewsletterLoaded=true; fillimi(); };
    script2.onerror=function(){ var m=$('emailGjsMount'); if(m) m.innerHTML='<p class="small" style="padding:20px;">Gabim: s\'u ngarkua shtojca "newsletter".</p>'; };
    document.head.appendChild(script2);
  };
  script.onerror=function(){ var m=$('emailGjsMount'); if(m) m.innerHTML='<p class="small" style="padding:20px;">Gabim: s\'u ngarkua redaktuesi.</p>'; };
  document.head.appendChild(script);
}
function emailRuajRedaktimin(){
  if(!emailGjsEditor) return;
  var html = emailGjsEditor.getHtml();
  var css = emailGjsEditor.getCss();
  window.emailPermbajtjaHTML = '<style>'+css+'</style>'+html;
  emailMbyllRedaktues();
  emailRenderFormaZero();
}
function emailRenderShabllonet(){
const el=$('emailShabllonet'); if(!el) return;
const opsionet=[];
el.innerHTML = opsionet.map(o=>{
  const sel = emailModaliteti==='shabllon' && emailShablloniZgjedhur===o.k;
  return '<button onclick="emailZgjidhShabllon(\''+o.k+'\')" style="text-align:left;padding:12px;border-radius:10px;border:1px solid '+(sel?o.ngjyra:'var(--line)')+';background:'+(sel?o.ngjyra+'18':'transparent')+';color:var(--txt);cursor:pointer;font-family:inherit;">'+esc(o.l)+'</button>';
}).join('');
}
function emailZgjidhModalitet(m){ if(emailModaliteti===m && !emailShablloniZgjedhur) return; emailModaliteti=m; if(m==='zero') emailShablloniZgjedhur=null; emailRenderFormaZero(); emailRenderShabllonet(); }
function emailZgjidhShabllon(k){ emailModaliteti='shabllon'; emailShablloniZgjedhur=k; emailRenderFormaZero(); emailRenderShabllonet(); }
function emailToggleBiz(id){
const el=$('emailBiz'+id); if(!el) return;
if(emailZgjedhurit.has(id)){ emailZgjedhurit.delete(id); el.style.borderColor='var(--line)'; el.style.background='transparent'; }
else{ emailZgjedhurit.add(id); el.style.borderColor='var(--acc)'; el.style.background='rgba(59,110,240,.1)'; }
}
async function emailDergoManual(btn){
const stat=$('emailStat');
if(!emailZgjedhurit.size){ stat.textContent='Zgjidh të paktën 1 biznes.'; return; }
const trupi = { biznes_ids: Array.from(emailZgjedhurit) };
if(emailModaliteti==='shabllon'){
  if(!emailShablloniZgjedhur){ stat.textContent='Zgjidh një shabllon.'; return; }
  trupi.shabllon = emailShablloniZgjedhur;
} else {
  trupi.subjekti = ($('emailSubjZero')||{}).value||'';
  trupi.permbajtja_html = window.emailPermbajtjaHTML || '';
  if(!trupi.subjekti.trim()){ stat.textContent='Shkruaj titullin.'; return; }
  if(!trupi.permbajtja_html.trim()){ stat.textContent='Hap redaktuesin dhe shto përmbajtje.'; return; }
}
btn.disabled=true; stat.textContent='Po dërgoj…';
try{
  const r = await (await fetch('/api/admin/email/dergo-manual',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(trupi)})).json();
  if(r.error){ stat.textContent=r.error; btn.disabled=false; return; }
  stat.innerHTML='✓ U dërguan '+r.dergu+' email-e'+(r.deshtuar?(', '+r.deshtuar+' dështuan'):'')+'.'+
    ((r.gabimet&&r.gabimet.length) ? '<br><span style="color:var(--err);">'+esc(r.gabimet.join(' · '))+'</span>' : '');
}catch(e){ stat.textContent='Gabim: '+e.message; }
btn.disabled=false;
}
function renderNjoftNdryshime(m){
m.innerHTML=
'<h2 class="h">Çfarë të re (publik)</h2>'+
'<p class="small" style="margin:2px 0 18px;">I ndryshëm nga njoftimi individual — ky shfaqet te widget-i global (ikona e re, jo zilja), i dukshëm për çdo klient, pa zgjedhje biznesesh. Për ndryshime të vogla të platformës, jo veçori të reja të mëdha.</p>'+
'<label>Titulli *</label><input id="ndrTit" placeholder="p.sh. Insights u shtua">'+
'<label style="margin-top:12px;">Teksti</label><textarea id="ndrTek" placeholder="Përshkrim i shkurtër" style="min-height:70px;"></textarea>'+
'<button class="primary" style="margin-top:16px;" onclick="ndrAdminDergo(this)">Dërgo te widget</button>'+
'<span class="small" id="ndrStat" style="margin-left:10px;"></span>'+
'<div id="ndrLista" style="margin-top:16px;"></div>';
ndrNgarkoListen();
}

var _pritjeRows = [], _pritjePagina = 0;
const PRITJE_PER_FAQE = 5;

async function ngarkoListenPritjes(){
const el=$('pritjeLista'); if(!el) return;
try{
_pritjeRows=await(await fetch('/api/admin/lista-pritjes')).json();
_pritjePagina = 0;
pritjeRenderFaqen();
}catch(e){ el.innerHTML='<p class="small">Gabim.</p>'; }
}

function pritjeRenderFaqen(){
const el=$('pritjeLista'); if(!el) return;
if(!_pritjeRows.length){ el.innerHTML='<p class="small mut">S\'ka regjistrime ende.</p>'; return; }

const fillimi = _pritjePagina * PRITJE_PER_FAQE;
const rows = _pritjeRows.slice(fillimi, fillimi + PRITJE_PER_FAQE);
const totalFaqe = Math.ceil(_pritjeRows.length / PRITJE_PER_FAQE);

el.innerHTML='<div class="kerkesaTbl">'+rows.map(r=>{
const ini=((r.biznesi||'?').trim().charAt(0)||'?').toUpperCase();
const logo=r.logo_url?'<img src="'+esc(r.logo_url)+'" class="njBizLogo">':'<span class="njBizLogo njBizLogoTxt">'+esc(ini)+'</span>';
const data=new Date(r.krijuar_at).toLocaleDateString('sq-AL');
return '<div class="kerkesaTr">'+
'<div class="kerkesaIdent">'+logo+'<div><div class="njBizNm">'+esc(r.biznesi||'—')+'</div><div class="njBizEm">'+esc(r.email||'—')+'</div></div></div>'+
'<span class="small mut">'+data+'</span>'+
'</div>';
}).join('')+'</div>'+
(totalFaqe>1 ?
'<div style="display:flex;justify-content:center;align-items:center;gap:14px;margin-top:12px;">'+
'<button class="btn ghost" onclick="pritjeFaqja(-1)" '+(_pritjePagina===0?'disabled':'')+'>← Mbrapa</button>'+
'<span class="small mut">'+(_pritjePagina+1)+' / '+totalFaqe+'</span>'+
'<button class="btn ghost" onclick="pritjeFaqja(1)" '+(_pritjePagina>=totalFaqe-1?'disabled':'')+'>Para →</button>'+
'</div>' : '');
}

function pritjeFaqja(drejtimi){
const totalFaqe = Math.ceil(_pritjeRows.length / PRITJE_PER_FAQE);
_pritjePagina = Math.max(0, Math.min(totalFaqe-1, _pritjePagina + drejtimi));
pritjeRenderFaqen();
}

var _njKerkim='', _njTip='';
function njSetKerkim(v){ _njKerkim=(v||'').toLowerCase().trim(); njRenderLista(); }
function njSetTip(t, btn){
_njTip=t;
document.querySelectorAll('.njFbtn').forEach(x=>x.classList.remove('active'));
if(btn) btn.classList.add('active');
njRenderLista();
}
function njRenderLista(){
const el=$('njLista'); if(!el) return;
const f=(njBizneset||[]).filter(b=>{
const okEmri=!_njKerkim||(b.emri||'').toLowerCase().includes(_njKerkim);
const okTip=!_njTip||(b.tipi||'')===_njTip;
return okEmri && okTip;
});
if(!f.length){ el.innerHTML='<p class="small" style="padding:14px;">S\'ka biznese që përputhen.</p>'; return; }
el.innerHTML = f.map(b=>{
const ini=((b.emri||'?').trim().charAt(0)||'?').toUpperCase();
const logo = b.logo_url ? '<img src="'+esc(b.logo_url)+'" class="njBizLogo">' : '<span class="njBizLogo njBizLogoTxt">'+esc(ini)+'</span>';
return '<label class="njTr">'+
'<input type="checkbox" class="njChk" value="'+b.id+'">'+
'<span class="njIdent">'+logo+'<span class="njId2"><span class="njBizNm">'+esc(b.emri||('#'+b.id))+'</span><span class="njBizEm">'+esc(b.email||'—')+'</span></span></span>'+
'<span class="njBizTip">'+esc(b.tipi||'—')+'</span>'+
'<span>'+(b.pike_profili||0)+'</span>'+
'<span>'+(b.shfaqje_dhene||0)+'</span>'+
'<span>'+(b.shfaqje_marre||0)+'</span>'+
'</label>';
}).join('');
}
async function njDergo(btn){
const titulli=($('njTit')||{}).value||'';
const teksti=($('njTek')||{}).value||'';
const veprim=($('njBtnVep')||{}).value||'';
const veprim_label=($('njBtnLbl')||{}).value||'';
const ids=Array.prototype.map.call(document.querySelectorAll('.njChk:checked'),x=>parseInt(x.value,10));
const stat=$('njStat');
if(!titulli.trim()){ if(stat){stat.textContent='Vendos titullin.';} return; }
if(!ids.length){ if(stat){stat.textContent='Zgjidh të paktën një biznes.';} return; }
btn.disabled=true;
try{
const r=await(await fetch('/api/admin/njoftime/dergo',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({biznes_ids:ids, titulli, teksti, veprim, veprim_label})})).json();
if(r.error){ if(stat)stat.textContent=r.error; btn.disabled=false; return; }
if(stat)stat.textContent='✓ U dërgua te '+r.derguar+' biznese.';
njNgarkoDerguara();
$('njTit').value=''; $('njTek').value=''; $('njBtnLbl').value='';
document.querySelectorAll('.njChk:checked').forEach(x=>x.checked=false);
}catch(e){ if(stat)stat.textContent='Gabim: '+e.message; }
btn.disabled=false;
}

// Lista e njoftimeve manuale te derguara + "Hiq"
async function njNgarkoDerguara(){
const el=$('njDerguara'); if(!el) return;
try{
const r=await(await fetch('/api/admin/njoftime/derguara')).json();
const L=r.njoftimet||[];
if(!L.length){ el.innerHTML='<p class="small mut">Asnjë njoftim i dërguar ende.</p>'; return; }
el.innerHTML='<div style="border:1px solid var(--line);border-radius:10px;overflow:hidden;">'+L.map(function(n){
var gj = n.plotesuar ? '<span style="color:#3fb950;">✓ U plotësua</span>' : (n.pare_at ? '<span style="color:#d29922;">👁 Parë '+dt(n.pare_at)+'</span>' : '<span class="mut">Pa u parë</span>');
return '<div style="display:flex;gap:12px;align-items:flex-start;padding:10px 12px;border-bottom:1px solid var(--line);">'+
'<div style="flex:1;min-width:0;"><div><b>'+esc(n.emri)+'</b> · '+esc(n.titulli)+(n.veprim_label?' <span class="small mut">[buton: '+esc(n.veprim_label)+']</span>':'')+'</div>'+
'<div class="small mut" style="margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(n.teksti||'')+'</div>'+
'<div class="small" style="margin-top:4px;">Dërguar '+dt(n.krijuar_at)+' · '+gj+'</div></div>'+
'<button class="btn ghost" style="padding:4px 10px;font-size:12px;flex:0 0 auto;" onclick="njHiq('+n.id+',this)">Hiq</button></div>';
}).join('')+'</div>';
}catch(e){ el.innerHTML='<p class="small">Gabim: '+esc(e.message)+'</p>'; }
}
async function njHiq(id, btn){
if(!confirm('Ta heq këtë njoftim nga zilja e klientit?')) return;
if(btn) btn.disabled=true;
try{ await fetch('/api/admin/njoftime/'+id,{method:'DELETE'}); }catch(e){}
njNgarkoDerguara();
}

// ── "Çfarë të re" (widget publik, jo lidhur me biznes) ──
async function ndrAdminDergo(btn){
const titull=($('ndrTit')||{}).value||'';
const teksti=($('ndrTek')||{}).value||'';
const stat=$('ndrStat');
if(!titull.trim()){ if(stat){stat.textContent='Vendos titullin.';} return; }
btn.disabled=true;
try{
const r=await(await fetch('/api/admin/ndryshime/dergo',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({titull, teksti})})).json();
if(r.error){ if(stat)stat.textContent=r.error; btn.disabled=false; return; }
if(stat)stat.textContent='✓ U dërgua te widget-i.';
$('ndrTit').value=''; $('ndrTek').value='';
ndrNgarkoListen();
}catch(e){ if(stat)stat.textContent='Gabim: '+e.message; }
btn.disabled=false;
}
async function ndrNgarkoListen(){
const el=$('ndrLista'); if(!el) return;
el.innerHTML='<p class="small mut">Po ngarkoj…</p>';
let r;
try{ r=await(await fetch('/api/admin/ndryshime/lista')).json(); }catch(e){ el.innerHTML='<p class="small">Gabim.</p>'; return; }
const rows=r.ndryshimet||[];
if(!rows.length){ el.innerHTML='<p class="small mut">Ende s\'ke dërguar asnjë.</p>'; return; }
el.innerHTML=rows.map(function(x){
  return '<div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line);'+(x.aktiv?'':'opacity:.5;')+'">'+
    '<div style="flex:1;"><b>'+esc(x.titull)+'</b>'+(x.aktiv?'':' <span class="small mut">(skaduar)</span>')+
    '<div class="small mut">'+esc(x.teksti||'')+' · '+new Date(x.krijuar_at).toLocaleDateString('sq-AL')+'</div></div>'+
    '<button class="btn" style="padding:5px 10px;" onclick="ndrFshi('+x.id+')">Fshi</button>'+
  '</div>';
}).join('');
}
async function ndrFshi(id){
if(!confirm('Fshi këtë njoftim "Çfarë të re"?')) return;
try{ await fetch('/api/admin/ndryshime/'+id,{method:'DELETE'}); }catch(e){}
ndrNgarkoListen();
}

async function ngarkoKerkesat(){
const el=$('kerkesatLista'); if(!el) return;
try{
const rows=await(await fetch('/api/admin/kerkesat-suport')).json();
if(!rows.length){ el.innerHTML='<p class="small mut">S\'ka kërkesa.</p>'; return; }
el.innerHTML='<div class="kerkesaTbl">'+rows.map(r=>{
const ini=((r.emri||'?').trim().charAt(0)||'?').toUpperCase();
const logo=r.logo_url?'<img src="'+esc(r.logo_url)+'" class="njBizLogo">':'<span class="njBizLogo njBizLogoTxt">'+esc(ini)+'</span>';
const stil=r.trajtuar?'opacity:.5;':'';
return '<div class="kerkesaTr" style="'+stil+'">'+
'<div class="kerkesaIdent">'+logo+'<div><div class="njBizNm">'+esc(r.emri||'—')+'</div><div class="njBizEm">'+esc(r.email||'—')+'</div></div></div>'+
'<div class="kerkesaTxt">'+esc(r.shqetesimi)+'</div>'+
(r.trajtuar?'<span class="small mut">✓ Trajtuar</span>':'<button class="btn" onclick="trajtoKerkesen('+r.id+')">Shëno si e trajtuar</button>')+
'</div>';
}).join('')+'</div>';
}catch(e){ el.innerHTML='<p class="small">Gabim.</p>'; }
}
async function trajtoKerkesen(id){
try{
await fetch('/api/admin/kerkesat-suport/'+id+'/trajto',{method:'POST'});
ngarkoKerkesat();
}catch(e){}
}

// ================= KOMBINIMET AI =================
var kFiltri=null, kA=null, kB=null, kBizneset=[];
function renderKombinimet(c){
c.innerHTML=
'<div class="wrap" style="max-width:1040px;">'+
'<h2 class="h">Kombinimet AI</h2>'+
'<p class="small" style="margin:2px 0 18px;">Zgjidh një tip. Tabela poshtë tregon të gjitha kombinimet e asaj kategorie. Zgjidh dy biznese për të parë vetëm atë çift.</p>'+
'<div style="margin-bottom:16px;"><button class="btn" onclick="kNisEkzistueset(this)">Nis kombinimin për bizneset ekzistuese</button> <span class="small" id="kNisStat"></span></div>'+
'<div class="kfilter">'+
'<button class="kbtn" data-t="b2b" onclick="kSetFiltri(\'b2b\')">B2B</button>'+
'<button class="kbtn" data-t="b2c" onclick="kSetFiltri(\'b2c\')">B2C</button>'+
'<button class="kbtn" data-t="b2b2c" onclick="kSetFiltri(\'b2b2c\')">B2B2C</button>'+
'</div>'+
'<div id="kZgjedhesit" style="margin-top:18px;">'+
'<div class="kcols">'+
'<div class="kcol">'+
'<div class="ksmall">Biznesi A</div>'+
'<input class="kinput" id="kKerkimA" placeholder="Kërko…" oninput="kFiltroLista(\'A\',this.value)">'+
'<div class="kcarousel" id="kListaA"><p class="small" style="padding:10px;">Zgjidh një tip lart.</p></div>'+
'</div>'+
'<div class="kcol">'+
'<div class="ksmall">Biznesi B</div>'+
'<input class="kinput" id="kKerkimB" placeholder="Kërko…" oninput="kFiltroLista(\'B\',this.value)">'+
'<div class="kcarousel" id="kListaB"><p class="small" style="padding:10px;">Zgjidh një tip lart.</p></div>'+
'</div>'+
'</div>'+
'<button class="btn ghost" style="margin-top:10px;" onclick="kPastro()">Pastro zgjedhjen</button>'+
'</div>'+
'<div class="ktabela" style="margin-top:20px;">'+
'<div class="krow khead"><span class="kc1">Biznesi A</span><span class="kc2">A→B</span><span class="kc2">B→A</span><span class="kc1 kright">Biznesi B</span></div>'+
'<div id="kRows"><p class="small" style="padding:14px;">Zgjidh një tip lart për të parë kombinimet.</p></div>'+
'</div>'+
'</div>';
kFiltri=null; kA=null; kB=null;
}
async function kNisEkzistueset(btn){
if(btn) btn.disabled=true;
const st=$('kNisStat'); if(st) st.textContent='Po nis…';
try{
const r=await(await fetch('/api/admin/kombinim/nis',{method:'POST'})).json();
if(st) st.textContent = r.error ? ('Gabim: '+r.error) : ('U nis për '+r.nisur+' biznese. Prit pak, pastaj zgjidh tipin për të parë pikët.');
}catch(e){ if(st) st.textContent='Gabim.'; }
if(btn) btn.disabled=false;
}
function kSetFiltri(t){
kFiltri=t; kA=null; kB=null;
document.querySelectorAll('.kbtn').forEach(b=>b.classList.toggle('active', b.getAttribute('data-t')===t));
kNgarkoBizneset();
}
async function kNgarkoBizneset(){
$('kListaA').innerHTML='<p class="small" style="padding:10px;">Po ngarkoj…</p>';
$('kListaB').innerHTML=''; $('kRows').innerHTML='<p class="small" style="padding:14px;">Po ngarkoj…</p>';
try{
const rows=await(await fetch('/api/admin/kombinim/bizneset')).json();
kBizneset=(rows||[]).filter(b=>{
if(kFiltri==='b2b') return b.tipi==='b2b' || b.tipi==='b2b2c';
if(kFiltri==='b2c') return b.tipi==='b2c' || b.tipi==='b2b2c';
if(kFiltri==='b2b2c') return true;
return true;
});
kFiltroLista('A',''); kFiltroLista('B','');
kRenderTabela();
}catch(e){ $('kListaA').innerHTML='<p class="small" style="padding:10px;">Gabim.</p>'; }
}
function kFiltroLista(cili, kerkim){
const q=(kerkim||'').toLowerCase().trim();
const lista=kBizneset.filter(b=>!q || (b.emri||'').toLowerCase().includes(q));
const el=$(cili==='A'?'kListaA':'kListaB');
const zgjedhur=cili==='A'?kA:kB;
const tjetri=cili==='A'?kB:kA;
if(!lista.length){ el.innerHTML='<p class="small" style="padding:10px;">Asnjë biznes.</p>'; return; }
el.innerHTML='';
lista.forEach(b=>{
const eZene=(b.id===tjetri);
const d=document.createElement('div');
d.className='kitem'+(zgjedhur===b.id?' sel':'')+(eZene?' disabled':'');
d.textContent=b.emri;
if(!eZene) d.onclick=()=>kZgjidh(cili, b.id);
el.appendChild(d);
});
}
function kZgjidh(cili, id){
if(cili==='A'){ kA=(kA===id?null:id); } else { kB=(kB===id?null:id); }
kFiltroLista('A', ($('kKerkimA')||{}).value||'');
kFiltroLista('B', ($('kKerkimB')||{}).value||'');
kRenderTabela();
}
function kPastro(){ kA=null; kB=null; kFiltroLista('A',''); kFiltroLista('B',''); kRenderTabela(); }
function kEmri(id){ const b=kBizneset.find(x=>x.id===id); return b?b.emri:('#'+id); }
async function kRenderTabela(){
const el=$('kRows'); if(!el) return;
if(kA && kB){
el.innerHTML='<p class="small" style="padding:14px;">Po ngarkoj…</p>';
const r=await kCift(kA,kB);
el.innerHTML=kRreshti(kA,kB,r.a_per_b,r.b_per_a);
return;
}
const b=kBizneset;
if(b.length<2){ el.innerHTML='<p class="small" style="padding:14px;">S\'ka mjaftueshëm biznese në këtë kategori.</p>'; return; }
let h='';
for(let i=0;i<b.length;i++){
for(let j=i+1;j<b.length;j++){
h+=kRreshti(b[i].id,b[j].id,null,null,true);
}
}
el.innerHTML=h;
for(let i=0;i<b.length;i++){
for(let j=i+1;j<b.length;j++){
kCift(b[i].id,b[j].id).then(r=>{
const ab=document.getElementById('sc_'+b[i].id+'_'+b[j].id+'_ab');
const ba=document.getElementById('sc_'+b[i].id+'_'+b[j].id+'_ba');
if(ab) ab.textContent=(r.a_per_b==null?'—':r.a_per_b);
if(ba) ba.textContent=(r.b_per_a==null?'—':r.b_per_a);
}).catch(()=>{});
}
}
}
function kRreshti(aId,bId,ab,ba,meId){
const idAB = meId?(' id="sc_'+aId+'_'+bId+'_ab"'):'';
const idBA = meId?(' id="sc_'+aId+'_'+bId+'_ba"'):'';
return '<div class="krow">'+
'<span class="kc1">'+kEmri(aId)+'</span>'+
'<span class="kc2"'+idAB+'>'+(ab==null?'—':ab)+'</span>'+
'<span class="kc2"'+idBA+'>'+(ba==null?'—':ba)+'</span>'+
'<span class="kc1 kright">'+kEmri(bId)+'</span>'+
'</div>';
}
async function kCift(a,b){
try{ return await(await fetch('/api/admin/kombinim/cift?a='+a+'&b='+b)).json(); }
catch(e){ return {a_per_b:null,b_per_a:null}; }
}

// ---- SEKSIONI BIZNESET: menu majtas + permbajtja djathtas ----
function renderBizneset(c){
c.innerHTML=
'<div class="appwrap">'+
'<aside class="sidebar"><div id="bizNav"></div></aside>'+
'<main class="main" id="bizMain"></main>'+
'</div>';
renderBizNav(); renderBizMain();
}
function renderBizNav(){
const n=$('bizNav'); n.innerHTML='';
BIZ_SUB.forEach(s=>{
const b=document.createElement('button');
b.className='subnav'+(s.k===curBizSub?' active':'');
b.textContent=s.l; b.onclick=()=>{ curBizSub=s.k; renderBizNav(); renderBizMain(); };
n.appendChild(b);
});
}
function renderBizMain(){
const m=$('bizMain');
if(_balTimer && curBizSub!=='balancat'){ clearInterval(_balTimer); _balTimer=null; } // ndalo rifreskimin kur largohesh
if(curBizSub==='bizneset'){ loadBizList(m); return; }
if(curBizSub==='balancat'){ renderBalancat(m); return; }
if(curBizSub==='r2'){ renderAnkandet(m); return; }
if(curBizSub==='r3'){ renderReklamat(m); return; }
const lbl=(BIZ_SUB.find(s=>s.k===curBizSub)||{}).l||'';
m.innerHTML='<h2 class="h">'+lbl+'</h2><p class="small" style="margin-top:8px;">Së shpejti.</p>';
}

// ============ BALANCAT — "male/kodra" per bizneset ne logjiken Balance ============
var BAL_NGJYRA=['#4a9eff','#f85149','#3fb950','#e3b341','#a371f7','#39c5cf','#f778ba','#ffa657','#56d4dd','#bc8cff','#7ee787','#ff9bce'];
var _balTimer=null;
async function renderBalancat(m){
m.innerHTML='<h2 class="h">Balancat</h2>'+
'<p class="small" style="margin:4px 0 16px;">Çdo kolonë = 1 biznes në logjikën Balance. Sipër boshtit = ka marrë më shumë se ka dhënë; poshtë = ka dhënë më shumë se ka marrë. Qëllimi: gjithçka të rrafshohet te boshti.</p>'+
'<div id="balGrafiku"></div>'+
'<div id="balLegjenda" style="margin-top:20px;"></div>'+
'<div style="margin-top:40px;">'+
  '<h3 class="h" style="font-size:16px;">Detajet e vendimeve</h3>'+
  '<p class="small mut" style="margin:2px 0 12px;">Kliko një biznes për të parë ku ka fituar si i vetëm dhe ku ka marrë pjesë në barazim.</p>'+
  '<div id="balDetajeLista"><p class="small">Po ngarkoj…</p></div>'+
'</div>';
await balNgarko();
await balNgarkoDetajet();
if(_balTimer) clearInterval(_balTimer);
_balTimer=setInterval(balNgarko, 5000);
}
async function balNgarko(){
const el=$('balGrafiku'); if(!el) return;
try{
const lista=await(await fetch('/api/admin/balancat')).json();
balRenderGrafik(lista);
balRenderLegjende(lista);
}catch(e){}
}
var BAL_QELIZA_PER_ANE=20; // te pakten 20 poshte X, njesoj siper per simetri — te krijuara qe ne fillim
function balRenderGrafik(lista){
const el=$('balGrafiku'); if(!el) return;
if(!lista.length){ el.innerHTML='<div style="padding:40px;text-align:center;" class="small mut">Ende s\'ka biznese në logjikën Balance.</div>'; return; }
const n=lista.length;
const RRESHTA = BAL_QELIZA_PER_ANE*2+1; // +20 ... 0 ... -20
// NJE madhesi e vetme per gjeresi DHE lartesi — katror i vertete, gjithmone barabrinjes.
// Ngushtohet vetë me çdo shkallë të re biznesi; pas minimumit të lexueshëm, s'ngushtohet
// më shumë — scroll horizontal (i pakufizuar) merr përsipër.
const SHKALLA_SIPAS_N = n<=5?36 : n<=10?26 : n<=20?19 : n<=40?13 : n<=80?9 : n<=150?6 : n<=400?4 : n<=1000?3 : 2;
const LARTESIA_MAX = 460; // gjithe grafiku duhet te shihet pa scroll VERTIKAL, GJITHMONE, sido qe te jete n
const KUFIRI_LARTESISE = Math.max(2, Math.floor(LARTESIA_MAX / RRESHTA));
const MADH = Math.min(SHKALLA_SIPAS_N, KUFIRI_LARTESISE); // me i vogli fiton — te dyja kushtet respektohen njekohesisht
const LARTESIA = RRESHTA*MADH;
let h='<div style="display:flex;">';
h+='<div style="flex:0 0 40px;position:relative;height:'+LARTESIA+'px;">';
for(let yy=5; yy<=BAL_QELIZA_PER_ANE; yy+=5){
h+='<div class="small mut" style="position:absolute;right:6px;top:'+((BAL_QELIZA_PER_ANE-yy)*MADH)+'px;transform:translateY(-50%);">'+yy+'</div>';
h+='<div class="small mut" style="position:absolute;right:6px;top:'+((BAL_QELIZA_PER_ANE+yy)*MADH)+'px;transform:translateY(-50%);">-'+yy+'</div>';
}
h+='<div class="small mut" style="position:absolute;right:6px;top:'+(BAL_QELIZA_PER_ANE*MADH)+'px;transform:translateY(-50%);">0</div>';
h+='</div>';
h+='<div style="position:relative;height:'+LARTESIA+'px;border:1px solid var(--line);border-radius:10px;background:#0e1116;overflow-x:auto;overflow-y:hidden;flex:1;">'+
'<div style="position:absolute;left:0;right:0;top:'+(BAL_QELIZA_PER_ANE*MADH+MADH/2)+'px;height:1px;background:rgba(255,255,255,.35);z-index:0;"></div>'+
'<div style="display:flex;height:100%;padding:0 16px;position:relative;z-index:1;">';
lista.forEach(function(b,i){
const ngjyra=BAL_NGJYRA[i%BAL_NGJYRA.length];
const neto=b.neto;
h+='<div title="'+esc(b.emri)+' ('+(neto>0?'+':'')+neto+' real views · loads: '+b.dhene_ngarkime+' given / '+b.marra_ngarkime+' received)" style="display:flex;flex-direction:column;width:'+MADH+'px;flex:0 0 auto;">';
for(let r=0; r<RRESHTA; r++){
const niveli = BAL_QELIZA_PER_ANE - r;
if(niveli===0){
const sferaD=Math.round(MADH*0.55);
h+='<div style="width:'+MADH+'px;height:'+MADH+'px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex:0 0 auto;">'+
'<div style="width:'+sferaD+'px;height:'+sferaD+'px;border-radius:50%;background:'+ngjyra+';"></div></div>';
continue;
}
let stil;
if(niveli>0){
const mbushur = niveli<=neto;
stil = mbushur ? ('background:'+ngjyra+';') : 'background:transparent;';
} else {
const eshteGropa = neto<0 && niveli>=neto;
stil = eshteGropa ? 'background:transparent;' : 'background:#4a9eff;';
}
h+='<div style="width:'+MADH+'px;height:'+MADH+'px;box-sizing:border-box;border:1px solid rgba(255,255,255,.08);flex:0 0 auto;'+stil+'"></div>';
}
h+='</div>';
});
h+='</div></div></div>';
el.innerHTML=h;
}
function balRenderLegjende(lista){
const el=$('balLegjenda'); if(!el) return;
if(!lista.length){ el.innerHTML=''; return; }
el.innerHTML='<div style="display:flex;flex-wrap:wrap;gap:10px;">'+lista.map(function(b,i){
const ngjyra=BAL_NGJYRA[i%BAL_NGJYRA.length];
return '<div style="display:flex;align-items:center;gap:6px;font-size:13px;">'+
'<span style="width:12px;height:12px;border-radius:3px;background:'+ngjyra+';display:inline-block;flex:0 0 auto;"></span>'+
esc(b.emri)+' <span class="mut">('+(b.neto>0?'+':'')+b.neto+' views · loads '+b.dhene_ngarkime+'/'+b.marra_ngarkime+')</span></div>';
}).join('')+'</div>';
}

// ============ PERZGJEDHJET (Faza 3 — historiku Ankand vs Balance) ============
var pzBizId = null; // ID e biznesit aktualisht te selektuar ne karusel
var PZ_QELIZA = 10;  // 10 lart (Balance) + 10 posht (Ankand)
var PZ_MADH = 14;    // madhesia e nje qelize (px)

async function renderPerzgjedhjet(c){
c.innerHTML='<div style="max-width:1100px;margin:0 auto;">'+
'<h2 class="h">Përzgjedhjet</h2>'+
'<p class="small" style="margin:4px 0 16px;">Historiku i Fazës 3 (sistemi Automatik): cila pishinë — Ankand apo Balancë — fiton hapësirën e ofruar, dhe cilët biznese konkurruan.</p>'+
'<div style="display:flex;gap:40px;align-items:flex-start;flex-wrap:wrap;">'+
  '<div id="pzGrafiku" style="flex:0 0 120px;"></div>'+
  '<div id="pzKarusel" style="flex:1;min-width:340px;"></div>'+
'</div>'+
'<div id="pzDetaje" style="margin-top:34px;"><p class="small mut">Zgjidh një biznes nga lista për të parë detajet.</p></div>'+
'</div>';
await pzNgarkoBorxhin();
await pzNgarkoListen();
}

async function pzNgarkoBorxhin(){
const el=$('pzGrafiku'); if(!el) return;
try{
const b=await(await fetch('/api/admin/automatik/borxhi')).json();
pzRenderGrafikBorxhi(b.borxhi_neto||0, b.kufiri||10);
}catch(e){ el.innerHTML='<p class="small">Gabim.</p>'; }
}
function pzRenderGrafikBorxhi(borxhiNeto, kufiri){
const el=$('pzGrafiku'); if(!el) return;
const magnituda = Math.min(PZ_QELIZA, Math.abs(borxhiNeto));
const RRESHTA = PZ_QELIZA*2+1;
const LARTESIA = RRESHTA*PZ_MADH;
let h='<div style="display:flex;flex-direction:column;align-items:center;">';
h+='<div class="small mut" style="margin-bottom:6px;">Balancë</div>';
h+='<div style="position:relative;width:'+PZ_MADH+'px;height:'+LARTESIA+'px;border:1px solid var(--line);border-radius:8px;background:#0e1116;overflow:hidden;">';
h+='<div style="position:absolute;left:0;right:0;top:'+(PZ_QELIZA*PZ_MADH+PZ_MADH/2)+'px;height:1px;background:#22c55e;z-index:1;"></div>';
for(let r=0;r<RRESHTA;r++){
const niveli = PZ_QELIZA - r; // +10 ... 0 ... -10
let stil='background:transparent;';
// RREGULLI I SAKTE: VETEM njera ane mbushet, sipas SHENJES reale te borxhiNeto —
// jo te dyja simetrikisht (magnituda vete s'ka shenje, Math.abs e ka fshire).
if(borxhiNeto>0 && niveli>0){ // borxhiNeto POZITIV → Ankandi i detyrohet Balances → mbush VETEM siper (Balance)
  if(niveli<=magnituda) stil='background:#ef4444;';
} else if(borxhiNeto<0 && niveli<0){ // borxhiNeto NEGATIV → Balanca i detyrohet Ankandit → mbush VETEM poshte (Ankand)
  if(Math.abs(niveli)<=magnituda) stil='background:#4a9eff;';
}
h+='<div style="width:'+PZ_MADH+'px;height:'+PZ_MADH+'px;box-sizing:border-box;border-bottom:1px solid rgba(255,255,255,.06);'+stil+'"></div>';
}
h+='</div>';
h+='<div class="small mut" style="margin-top:6px;">Ankand</div>';
const zbritjaLive = (borxhiNeto<0) ? (0.4*Math.pow(Math.abs(borxhiNeto),2)+Math.abs(borxhiNeto)) : 0;
h+='<div class="small mut" style="margin-top:10px;text-align:center;">Neto: <b style="color:var(--txt);">'+borxhiNeto+'</b><br>Kufiri absolut: '+kufiri+(zbritjaLive>0?('<br><span style="color:#f0883e;">Korrigjim fleksibel aktual: -'+zbritjaLive.toFixed(1)+' pikë (nga Ankand)</span>'):'')+'</div>';
h+='</div>';
el.innerHTML=h;
}

async function pzNgarkoListen(){
const el=$('pzKarusel'); if(!el) return;
el.innerHTML='<p class="small mut">Po ngarkoj…</p>';
try{
const lista=await(await fetch('/api/admin/automatik/lista')).json();
pzRenderKaruselin(lista);
}catch(e){ el.innerHTML='<p class="small">Gabim gjatë ngarkimit.</p>'; }
}
function pzRenderKaruselin(lista){
const el=$('pzKarusel'); if(!el) return;
if(!lista.length){ el.innerHTML='<p class="small mut">S\'ka biznese.</p>'; return; }
el.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;max-height:340px;overflow-y:auto;padding:2px;">'+
lista.map(function(b){
const sel = (pzBizId===b.id);
return '<div onclick="pzZgjidhBiznesin('+b.id+')" style="cursor:pointer;padding:11px 14px;border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;background:'+(sel?'rgba(59,130,246,0.12)':'transparent')+';border:1px solid '+(sel?'var(--acc)':'var(--line)')+';">'+
'<span style="font-weight:'+(sel?'600':'400')+';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">'+esc(b.emri||('#'+b.id))+'</span>'+
'<span class="small mut" style="white-space:nowrap;flex:0 0 auto;">'+b.shfaqje_totale+' &nbsp;·&nbsp; A:'+b.ankand_fitore+' B:'+b.balance_fitore+'</span>'+
'</div>';
}).join('')+
'</div>';
}

async function pzZgjidhBiznesin(id){
pzBizId=id;
// rifresko highlight-in ne karusel pa ringarkuar listen e plote
document.querySelectorAll('#pzKarusel > div > div').forEach(function(d){ d.style.background='transparent'; d.style.border='1px solid transparent'; });
const el=$('pzDetaje'); if(el) el.innerHTML='<p class="small mut">Po ngarkoj…</p>';
try{
const r=await(await fetch('/api/admin/automatik/'+id)).json();
pzRenderDetajet(r);
}catch(e){ if(el) el.innerHTML='<p class="small">Gabim gjatë ngarkimit.</p>'; }
// rindezo listen qe te theksohet zgjedhja e re
await pzNgarkoListen();
}

function pzRenderDetajet(r){
const el=$('pzDetaje'); if(!el) return;
function ndertoRreshtat(kandidatet, ngjyraFitor, lloji, fusha){
  // fusha: 'mesatare' -> perdor pesha/pika_perzgjedhje/etj; 'fundit' -> perdor _fundit
  const f = fusha==='fundit' ? '_fundit' : '';
  const koloneShtese = lloji==='ankand'
    ? '<span class="kc3">AI</span><span class="kc3">Profil</span><span class="kc3">Ndihma</span>'
    : '<span class="kc3">AI</span><span class="kc3">Deficit</span><span class="kc3">Dhënë</span><span class="kc3">Marrë</span>';
  const gridKolonat = lloji==='ankand'
    ? 'grid-template-columns:2fr 1fr 1fr 0.8fr 0.8fr 0.8fr 0.8fr;'
    : 'grid-template-columns:2fr 1fr 1fr 0.8fr 0.8fr 0.7fr 0.7fr 0.8fr;';
  let h='<div class="ktabela" style="overflow-x:auto;width:100%;">'+
  '<div class="krow khead" style="'+gridKolonat+'min-width:640px;">'+
    '<span class="kc1">Biznesi</span><span class="kc3">Peshë</span><span class="kc3">Pikë përzgj.</span>'+koloneShtese+'<span class="kc3">Fitoi</span></div>'+
  kandidatet.map(function(k){
    const fitoi = fusha==='fundit' ? k.fitore_fundit : (k.fitore>0);
    const stilFitor = fitoi ? ('background:'+ngjyraFitor+';font-weight:600;') : '';
    const shteseVlerat = lloji==='ankand'
      ? '<span class="kc3">'+(k['ai_skori'+f]??'—')+'</span><span class="kc3">'+(k['pike_profili'+f]??'—')+'</span><span class="kc3">'+(k['ndihma'+f]??'—')+'</span>'
      : '<span class="kc3">'+(k['ai_skori'+f]??'—')+'</span><span class="kc3">'+(k['deficit'+f]??'—')+'</span><span class="kc3">'+(k['dhene'+f]??'—')+'</span><span class="kc3">'+(k['marra'+f]??'—')+'</span>';
    const fitoiTekst = fusha==='fundit' ? (fitoi?'Po':'—') : k.fitore;
    return '<div class="krow" style="'+gridKolonat+'min-width:640px;padding:9px 10px;'+stilFitor+'">'+
    '<span class="kc1" style="font-weight:600;">'+esc(k.emri||('#'+k.biznes_id))+'</span>'+
    '<span class="kc3">'+k['pesha'+f]+'</span>'+
    '<span class="kc3">'+k['pika_perzgjedhje'+f]+'</span>'+
    shteseVlerat+
    '<span class="kc3" style="color:var(--good);font-weight:700;">'+fitoiTekst+'</span>'+
    '</div>';
  }).join('')+
  '</div>';
  return h;
}
function tabela(titull, fitoreGjithsej, pikaTotaleFundit, kandidatet, ngjyraFitor, lloji, zbritje){
let h='<div style="margin-bottom:26px;">'+
'<div style="font-weight:700;font-size:15px;margin-bottom:6px;">'+titull+'</div>'+
'<div class="small mut" style="margin-bottom:2px;">Ka fituar gjithsej: <b style="color:var(--txt);">'+fitoreGjithsej+'</b> herë</div>'+
'<div class="small mut" style="margin-bottom:2px;">Shuma e pikëve (përzgjedhja e fundit): <b style="color:var(--txt);">'+(pikaTotaleFundit!=null?pikaTotaleFundit:'—')+'</b></div>'+
(zbritje!=null ? (
  '<div class="small mut" style="margin-bottom:2px;color:#f0883e;">− Zbritje kufiri fleksibel (borxh ndaj Balance): <b>'+zbritje+'</b> pikë</div>'+
  '<div class="small mut" style="margin-bottom:10px;">Shuma finale (pas zbritjes): <b style="color:var(--txt);">'+(pikaTotaleFundit!=null?Math.max(0,pikaTotaleFundit-zbritje).toFixed(2):'—')+'</b></div>'
) : '<div style="margin-bottom:10px;"></div>');
if(!kandidatet.length){
h+='<p class="small mut">Ende s\'ka të dhëna.</p></div>';
return h;
}
const idToggle = 'pzFundit_'+lloji;
h+='<div class="small mut" style="margin:0 0 6px;">Mesatare historike:</div>';
h+=ndertoRreshtat(kandidatet, ngjyraFitor, lloji, 'mesatare');
h+='<button class="btn" style="font-size:12px;padding:5px 12px;margin:10px 0 8px;" onclick="pzToggleFundit(\''+idToggle+'\')">Shiko VETËM përzgjedhjen e fundit</button>';
h+='<div id="'+idToggle+'" class="hide"><div class="small mut" style="margin:0 0 6px;">Vetëm përzgjedhja e fundit:</div>'+
   ndertoRreshtat(kandidatet, ngjyraFitor, lloji, 'fundit')+'</div>';
h+='</div>';
return h;
}
let h='<div class="small mut" style="margin-bottom:14px;">Shfaqje totale të ofruara nga ky biznes: <b style="color:var(--txt);">'+r.shfaqje_totale+'</b></div>';
h+=tabela('Ankand', r.ankand.fitore_gjithsej, r.ankand.pika_totale_fundit, r.ankand.kandidatet, 'rgba(74,158,255,0.15)', 'ankand', r.ankand.zbritje_kufiri_fleksibel);
h+=tabela('Balancë', r.balance.fitore_gjithsej, r.balance.pika_totale_fundit, r.balance.kandidatet, 'rgba(239,68,68,0.15)', 'barazi');
el.innerHTML=h;
}
function pzToggleFundit(idToggle){
const box=$(idToggle); if(!box) return;
box.classList.toggle('hide');
}
// (pzToggleDetaje u hoq — zevendesuar nga pzToggleFundit, me e thjeshte)


// Ngarkohet NJE HERE (jo ne interval — qe hapja/mbyllja te ruhet)
async function balNgarkoDetajet(){
const el=$('balDetajeLista'); if(!el) return;
try{
const resp=await fetch('/api/admin/balancet-lista');
if(!resp.ok){
  el.innerHTML='<p class="small" style="color:var(--err);">Endpoint-i s\'u gjet ose dështoi (HTTP '+resp.status+'). Rifresko serverin dhe provo prapë.</p>';
  return;
}
const lista=await resp.json();
if(lista && lista.error){
  el.innerHTML='<p class="small" style="color:var(--err);">Gabim serveri: '+esc(lista.error)+'</p>';
  return;
}
if(!Array.isArray(lista)){
  el.innerHTML='<p class="small" style="color:var(--err);">Përgjigje e papritur nga serveri.</p>';
  return;
}
if(!lista.length){ el.innerHTML='<p class="small mut">S\'ka biznese në Balance.</p>'; return; }
el.innerHTML=lista.map(function(b){
return '<div style="border:1px solid var(--line);border-radius:8px;margin-bottom:8px;overflow:hidden;">'+
'<div onclick="balToggleBiz('+b.id+')" style="padding:11px 14px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;background:#0e1116;">'+
'<span style="font-weight:600;">'+esc(b.emri||'—')+'</span>'+
'<span class="small mut">Fitore vetëm: <b style="color:var(--txt);">'+b.fitore_vetem+'</b> · Barazim: <b style="color:var(--txt);">'+b.fitore_barazim+'</b>/'+b.pjesemarrje_barazim+' &nbsp; <span id="balArr'+b.id+'">▸</span></span>'+
'</div>'+
'<div id="balBiz'+b.id+'" class="hide" style="padding:12px 14px;border-top:1px solid #20262f;background:#0a0d12;">Po ngarkoj…</div>'+
'</div>';
}).join('');
}catch(e){ el.innerHTML='<p class="small" style="color:var(--err);">Gabim rrjeti: '+esc(e.message)+'</p>'; }
}
async function balToggleBiz(id){
const box=$('balBiz'+id), arr=$('balArr'+id);
if(!box) return;
if(!box.classList.contains('hide')){
box.classList.add('hide');
if(arr) arr.textContent='▸';
return;
}
box.classList.remove('hide');
if(arr) arr.textContent='▾';
// Nese eshte ngarkuar njehere, s'e ringarkon
if(box.getAttribute('data-loaded')==='1') return;
try{
const r=await(await fetch('/api/admin/balancet/'+id)).json();
let h='';
// ═ Tabela 1 — Kush fitoi TE KY HOST si i vetem (AGREGUAR sipas reklamuesit) ═
h+='<div style="margin-bottom:18px;">'+
'<div style="font-weight:600;font-size:13px;margin-bottom:6px;color:var(--acc);">Fitore si i vetëm — kush mori shfaqje ('+r.vetem.length+' reklamues)</div>';
if(!r.vetem.length){
h+='<p class="small mut">Ende s\'ka fitore si i vetëm te ky host.</p>';
} else {
h+='<div class="ktabela">'+
'<div class="krow khead"><span class="kc1">Reklamues</span><span class="kc3">Shfaqje</span><span class="kc3">E fundit</span></div>'+
r.vetem.map(function(v){
return '<div class="krow"><span class="kc1">'+esc(v.reklamues_emri||('#'+v.reklamues_id))+'</span>'+
'<span class="kc3" style="font-weight:600;color:var(--acc);">'+v.shfaqje+'</span>'+
'<span class="kc3" style="font-size:11px;">'+dt(v.last_at)+'</span></div>';
}).join('')+
'</div>';
}
h+='</div>';
// ═ Tabela 2 — Skenaret e barazimit TE KY HOST (AGREGUAR sipas setit te kandidateve) ═
h+='<div>'+
'<div style="font-weight:600;font-size:13px;margin-bottom:6px;color:var(--acc);">Skenarët e barazimit ('+r.skenaret.length+')</div>';
if(!r.skenaret.length){
h+='<p class="small mut">Ende s\'ka barazime te ky host.</p>';
} else {
h+=r.skenaret.map(function(s){
return '<div class="ktabela" style="margin-bottom:12px;">'+
'<div class="krow khead"><span class="kc1">Ndodhi <b style="color:var(--txt);">'+s.ndodhi_here+'</b> herë · E fundit '+dt(s.last_at)+'</span></div>'+
'<div class="krow khead"><span class="kc1">Reklamues</span><span class="kc3">AI (i fundit)</span><span class="kc3">Fitore</span></div>'+
s.kandidatet.map(function(k){
var kaFitore = k.fitore > 0;
var stil = kaFitore ? 'background:#0a2540;font-weight:600;' : '';
return '<div class="krow" style="'+stil+'">'+
'<span class="kc1">'+esc(k.reklamues_emri||('#'+k.reklamues_id))+'</span>'+
'<span class="kc3">'+(k.ai_skori_latest!=null?k.ai_skori_latest:'—')+'</span>'+
'<span class="kc3" style="color:var(--good);">'+k.fitore+'</span>'+
'</div>';
}).join('')+
'</div>';
}).join('');
}
h+='</div>';
box.innerHTML=h;
box.setAttribute('data-loaded','1');
}catch(e){ box.innerHTML='<p class="small">Gabim gjatë ngarkimit.</p>'; }
}

// ============ ANKANDET ============
var ankBizneset=[];
async function renderAnkandet(m){
m.innerHTML='<h2 class="h">Ankandet</h2>'+
'<p class="small" style="margin:2px 0 14px;">Kliko një biznes për të parë sa herë faqja e tij (si host) ka kërkuar reklamë, cilat reklama garuan, peshat e tyre, dhe sa herë secila fitoi.</p>'+
'<input class="kinput" id="ankKerkim" placeholder="Kërko biznes…" oninput="ankFiltro(this.value)" style="max-width:360px;">'+
'<div id="ankLista" style="margin-top:12px;"><p class="small">Po ngarkoj…</p></div>'+
'<div id="ankDetaje" style="margin-top:18px;"></div>';
try{
ankBizneset=await(await fetch('/api/admin/bizneset')).json();
ankRenderLista(ankBizneset);
}catch(e){ $('ankLista').innerHTML='<p class="small">Gabim.</p>'; }
}

// ============ REKLAMAT (lista e bizneseve → reklamat e secilit) ============
var _rekBiz=[];
async function renderReklamat(m){
m.innerHTML='<h2 class="h">Reklamat</h2>'+
'<input class="kinput" id="rekKerkim" placeholder="Kërko biznes me emër…" oninput="rekFiltro(this.value)" style="max-width:360px;margin:6px 0 12px;">'+
'<div id="rekBizLista"><p class="small">Po ngarkoj…</p></div>';
try{
_rekBiz=await(await fetch('/api/admin/bizneset')).json();
rekRenderBiz(_rekBiz);
}catch(e){ $('rekBizLista').innerHTML='<p class="small">Gabim.</p>'; }
}
function rekFiltro(q){
q=(q||'').toLowerCase().trim();
rekRenderBiz(_rekBiz.filter(b=>!q||(b.emri||'').toLowerCase().includes(q)));
}
function rekRenderBiz(rows){
const el=$('rekBizLista'); if(!el) return;
if(!rows.length){ el.innerHTML='<p class="small">S\'ka biznese.</p>'; return; }
el.innerHTML='<div class="rekBizTbl">'+rows.map(b=>{
const ini=((b.emri||'?').trim().charAt(0)||'?').toUpperCase();
const logo=b.logo_url?'<img src="'+esc(b.logo_url)+'" class="njBizLogo">':'<span class="njBizLogo njBizLogoTxt">'+esc(ini)+'</span>';
return '<div class="rekBizTr" onclick="hapReklamatBiz('+b.id+',\''+esc((b.emri||'').replace(/\x27/g,""))+'\')">'+
'<span class="njIdent">'+logo+'<span class="njId2"><span class="njBizNm">'+esc(b.emri||'—')+'</span><span class="njBizEm">'+esc(b.email||'—')+'</span></span></span>'+
'<span class="rekNumri" id="rekNr'+b.id+'">…</span>'+
'</div>';
}).join('')+'</div>';
rows.forEach(b=>{
fetch('/api/admin/biznes/'+b.id+'/reklamat').then(r=>r.json()).then(a=>{
const el=$('rekNr'+b.id); if(el) el.textContent=(a.length||0)+' reklama';
}).catch(()=>{});
});
}
async function hapReklamatBiz(id, emri){
const m=$('bizMain');
m.innerHTML='<button class="back" onclick="renderReklamat($(\'bizMain\'))">← Reklamat</button>'+
'<h2 class="h">'+esc(emri)+' — Reklamat</h2><div id="rekLista"><p class="small">Po ngarkoj…</p></div>';
try{
const a=await(await fetch('/api/admin/biznes/'+id+'/reklamat')).json();
const el=$('rekLista');
if(!a.length){ el.innerHTML='<p class="small">S\'ka reklama.</p>'; return; }
el.innerHTML='<div class="rekTbl">'+
'<div class="rekThead"><span>Reklama</span><span>Formati</span><span>Pikët</span><span>Shikime</span><span>Klikime</span><span>Konvertime</span></div>'+
a.map(r=>
'<div class="rekTr" onclick="alert(\'Detajet vijnë së shpejti.\')">'+
'<span class="njBizNm">'+esc(r.emri)+'</span>'+
'<span class="rekTip2">'+esc(r.lloji)+'</span>'+
'<span>'+r.pike+'</span>'+
'<span>'+r.shikime+'</span>'+
'<span>'+(r.klikime||0)+'</span>'+
'<span>'+r.konvertime+'</span>'+
'</div>').join('')+'</div>';
}catch(e){ $('rekLista').innerHTML='<p class="small">Gabim.</p>'; }
}
function ankFiltro(q){
q=(q||'').toLowerCase().trim();
ankRenderLista(ankBizneset.filter(b=>!q||(b.emri||'').toLowerCase().includes(q)||(b.email||'').toLowerCase().includes(q)));
}
function ankRenderLista(lista){
const el=$('ankLista'); if(!el) return;
if(!lista.length){ el.innerHTML='<p class="small">Asnjë biznes.</p>'; return; }
el.innerHTML='<div class="ktabela">'+lista.map(b=>
'<div class="krow" style="cursor:pointer;" onclick="ankHap('+b.id+')"><span class="kc1">'+
(b.emri||'(pa emër)')+'</span><span class="small">'+(b.email||'')+'</span></div>'
).join('')+'</div>';
}
function fmt(n){ if(n==null) return '—'; const x=Math.round(n*10)/10; return x; }
async function ankHap(id){
const d=$('ankDetaje'); if(!d) return;
d.innerHTML='<p class="small">Po ngarkoj…</p>';
try{
let konvHtml='';
try{
const kv=await(await fetch('/api/admin/konvertimet/'+id)).json();
if(kv && kv.total!=null){
konvHtml='<div class="ktabela" style="margin-bottom:16px;">'+
'<div class="krow khead"><span class="kc1">URL-t e konvertimit: '+kv.total+' — të lidhura: '+kv.lidhur+'/'+kv.total+'</span></div>';
(kv.urlat||[]).forEach(u=>{
const st = u.track_active ? '<span style="color:var(--good);">● I lidhur</span>' : '<span style="color:var(--mut);">○ Pa lidhur</span>';
konvHtml+='<div class="krow"><span class="kc1">'+esc(u.url)+'</span><span class="kc3">'+st+'</span></div>';
});
konvHtml+='</div>';
}
}catch(e){}
const r=await(await fetch('/api/admin/ankandet/'+id)).json();
if(r.error){ d.innerHTML=konvHtml+'<p class="small">'+r.error+'</p>'; return; }
const snips = r.snippetet || [];
const pg = r.pergjithshem || null;
if(!snips.length && !pg){ d.innerHTML=konvHtml+'<div style="font-weight:600;margin:6px 0 12px;">'+(r.emri||'')+'</div><p class="small">Ende s\'ka ankande të regjistruara për këtë biznes.</p>'; return; }
let h=konvHtml+'<div style="font-weight:600;margin:6px 0 12px;">'+(r.emri||'')+'</div>';
function tabela(titull, kerkesa, kandidatet){
let t='<div class="ktabela" style="margin-bottom:16px;">'+
'<div class="krow khead"><span class="kc1">'+esc(titull)+' — kërkesa për reklamë: '+kerkesa+'</span></div>'+
'<div class="krow khead"><span class="kc1">Reklamuesi</span><span class="kc3">AI</span><span class="kc3">Profili</span><span class="kc3">Ndihma</span><span class="kc3">Zbritur</span><span class="kc3">Peshë</span><span class="kc3">Fitore</span></div>';
if(!kandidatet.length){
t+='<div class="krow"><span class="small">Ende s\'ka ankande.</span></div>';
} else {
kandidatet.forEach(k=>{
const zbritur = (k.ndihma_bruto!=null && k.ndihma!=null) ? (Math.round((k.ndihma_bruto-k.ndihma)*10)/10) : null;
t+='<div class="krow"><span class="kc1">'+(k.emri||('#'+k.reklamues_id))+'</span>'+
'<span class="kc3">'+fmt(k.ai)+'</span>'+
'<span class="kc3">'+fmt(k.profili)+'</span>'+
'<span class="kc3">'+fmt(k.ndihma)+'</span>'+
'<span class="kc3">'+fmt(zbritur)+'</span>'+
'<span class="kc3" style="font-weight:600;">'+fmt(k.pesha)+'</span>'+
'<span class="kc3">'+k.fitore+'</span></div>';
});
}
t+='</div>';
return t;
}
if(pg){ h+='<div style="color:#4a9eff;font-size:13px;font-weight:600;margin-bottom:6px;">CIKLI I PËRGJITHSHËM (të gjithë snippet-et)</div>'+tabela('Të gjithë', pg.kerkesa, pg.kandidatet); }
if(snips.length){ h+='<div style="color:var(--mut);font-size:13px;font-weight:600;margin:18px 0 6px;">SIPAS SNIPPET-IT</div>'; }
snips.forEach(sn=>{ h+=tabela(sn.emri, sn.kerkesa, sn.kandidatet); });
d.innerHTML=h;
}catch(e){ d.innerHTML='<p class="small">Gabim.</p>'; }
}
var _bizList=[];
async function loadBizList(m){
m.innerHTML='<h2 class="h">Bizneset</h2>'+
'<div id="vizTregues" style="margin:10px 0 14px;"></div>'+
'<div id="hyrjetBurimi" style="margin:0 0 14px;"></div>'+
'<input class="kinput" id="bizKerkim" placeholder="Kërko biznes me emër…" oninput="bizFiltro(this.value)" style="max-width:360px;margin-top:10px;">'+
'<div id="bizGrid" class="bizGrid" style="margin-top:14px;"><p class="small">Po ngarkoj…</p></div>';
vizNgarko(); hyrjetNgarko();
try{
_bizList=await(await fetch('/api/admin/bizneset')).json();
bizRenderGrid(_bizList, m);
}catch(e){ const el=$('bizGrid'); if(el) el.innerHTML='<p class="small">Gabim gjatë ngarkimit.</p>'; }
}
// ── Vizitorët pa login në faqen kryesore (një shfletues = një vizitor në ditë) ──
async function vizNgarko(){
const v=$('vizTregues'); if(!v) return;
let d=null;
try{ const r=await fetch('/api/admin/pxse/vizitat?dite=14&_='+Date.now(),{cache:'no-store'}); d=await r.json(); if(!r.ok||!d||d.error) throw new Error((d&&d.error)||('HTTP '+r.status)); }
catch(e){ v.innerHTML='<p class="small" style="color:#e5484d;">Vizitorët: '+(/404/.test(e.message)?'zëvendëso pxse-admin-analitika.js dhe prit deploy-in.':String(e.message).replace(/</g,'&lt;'))+'</p>'; return; }
const dt=d.ditet||[], sot=dt[dt.length-1]||{te_rinj:0,unike:0,kthyer:0}, dje=dt[dt.length-2]||{te_rinj:0,unike:0};
const nr=x=>Number(x||0).toLocaleString('sq-AL');
const kub=(vl,tx,tt,ndr)=>'<div style="flex:1 1 150px;border:1px solid #2a313c;border-radius:10px;padding:10px 12px;" title="'+tt+'"><div style="font-size:22px;font-weight:700;">'+vl+'</div><div class="small">'+tx+(ndr!=null?' <span style="color:#8b949e;">· dje '+nr(ndr)+'</span>':'')+'</div></div>';
const shuma7=dt.slice(-7).reduce((a,x)=>a+x.te_rinj,0);
const mx=Math.max(1,...dt.map(x=>x.unike));
const grafik='<div style="display:flex;align-items:flex-end;gap:4px;height:70px;margin-top:10px;">'+dt.map(x=>{
const hU=Math.round(x.unike/mx*60), hR=Math.round(x.te_rinj/mx*60);
return '<div title="'+x.dita+': '+x.te_rinj+' të rinj, '+x.unike+' unikë" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:70px;">'+
'<div style="height:'+Math.max(0,hU-hR)+'px;background:#2f81f74d;border-radius:3px 3px 0 0;"></div><div style="height:'+hR+'px;background:#2f81f7;border-radius:'+(hU>hR?'0':'3px 3px')+' 0 0;"></div><div style="height:2px;background:#2a313c;"></div></div>'; }).join('')+'</div>'+
'<div style="display:flex;justify-content:space-between;" class="small"><span>'+(dt[0]?dt[0].dita.slice(5):'')+'</span><span>sot</span></div>';
v.innerHTML='<div class="small" style="margin:0 0 6px;font-weight:600;">Vizitorët pa login në faqet publike (të gjitha) · sot</div>'+
'<div style="display:flex;gap:8px;flex-wrap:wrap;">'+
kub(nr(sot.te_rinj),'vizitorë të rinj','Shfletues që hapin faqen për herë të parë',dje.te_rinj)+
kub(nr(sot.unike),'vizitorë unikë','Çdo shfletues numërohet një herë në ditë, sado herë që hyn',dje.unike)+
kub(nr(sot.kthyer),'u kthyen','Shfletues që kishin ardhur edhe më parë')+
kub(nr(shuma7),'të rinj në 7 ditë','Shuma e vizitorëve të rinj në 7 ditët e fundit')+'</div>'+
grafik+
'<p class="small" style="margin:6px 0 0;color:#8b949e;">Blu e fortë = të rinj, blu e lehtë = u kthyen. Kush është i loguar nuk numërohet. I njëjti person me telefon dhe kompjuter, ose në dritare private, numërohet veç.'+(d.fillimi?' Numërimi nisi më '+d.fillimi+'.':' Numërimi nis me vizitën e parë pas këtij ndryshimi.')+'</p>';
}
// ── Nga erdhën vizitorët e rinj (vetëm hera e parë e shfletuesit, pa login) ──
async function hyrjetNgarko(){
const v=$('hyrjetBurimi'); if(!v) return;
let d=null;
try{ const r=await fetch('/api/admin/pxse/hyrjet?dite=7&_='+Date.now(),{cache:'no-store'}); d=await r.json(); if(!r.ok||!d||d.error) throw new Error((d&&d.error)||('HTTP '+r.status)); }
catch(e){ v.innerHTML='<p class="small" style="color:#e5484d;">Burimi i vizitorëve: '+(/404/.test(e.message)?'zëvendëso pxse-admin-analitika.js dhe prit deploy-in.':esc(e.message))+'</p>'; return; }
const nr=x=>Number(x||0).toLocaleString('sq-AL');
const ora=t=>{ try{ return new Date(t).toLocaleString('sq-AL',{timeZone:'Europe/Berlin',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}); }catch(e){ return ''; } };
const th='style="text-align:left;padding:6px 8px;border-bottom:1px solid #2a313c;color:#8b949e;font-weight:600;"', td='style="padding:6px 8px;border-bottom:1px solid #1d232c;vertical-align:top;"';
const permb=(d.permb||[]).map(x=>'<tr><td '+td+'>'+esc(x.burimi)+'</td><td '+td+'>'+nr(x.vizitore)+'</td><td '+td+'>'+nr(x.njerez)+(x.vizitore?' <span style="color:#8b949e;">('+Math.round(x.njerez/x.vizitore*100)+'%)</span>':'')+'</td></tr>').join('');
const lista=(d.lista||[]).map(x=>'<tr><td '+td+'>'+ora(x.koha)+'</td><td '+td+'>'+esc(x.burimi)+(x.ref_faqja&&x.ref_faqja!=='/'?'<div class="small" style="color:#8b949e;">'+esc(x.ref_faqja)+'</div>':'')+(x.utm_campaign?'<div class="small" style="color:#8b949e;">'+esc(x.utm_campaign)+'</div>':'')+'</td><td '+td+'>'+esc(x.faqja||'/')+'</td><td '+td+'>'+esc(x.pajisja||'')+' · '+esc(x.shfletuesi||'')+'<div class="small" style="color:#8b949e;">'+esc(x.gjuha||'')+(x.ekrani?' · '+esc(x.ekrani):'')+'</div></td><td '+td+' title="'+(x.nderveproi?'Bëri scroll, klik, prekje ose shtypi tast':'Asnjë veprim: mund të jetë robot, ose njeri që u largua menjëherë')+'">'+(x.nderveproi?'<span style="color:#3fb950;">✓ njeri</span>':'<span style="color:#8b949e;">— pa veprim</span>')+'</td></tr>').join('');
v.innerHTML='<div class="small" style="margin:0 0 6px;font-weight:600;">Nga erdhën vizitorët e rinj · 7 ditët e fundit</div>'+
(permb?'<div style="overflow-x:auto;"><table style="border-collapse:collapse;font-size:13px;min-width:320px;"><tr><th '+th+'>Burimi</th><th '+th+'>Të rinj</th><th '+th+'>Bënë veprim</th></tr>'+permb+'</table></div>':'<p class="small">Ende asnjë vizitor i ri i regjistruar.</p>')+
(lista?'<details style="margin-top:8px;"><summary class="small" style="cursor:pointer;">Të fundit (60) · ora e Berlinit</summary><div style="overflow-x:auto;"><table style="border-collapse:collapse;font-size:13px;min-width:640px;margin-top:6px;"><tr><th '+th+'>Koha</th><th '+th+'>Burimi</th><th '+th+'>Faqja e parë</th><th '+th+'>Pajisja</th><th '+th+'>Njeri?</th></tr>'+lista+'</table></div></details>':'')+
'<p class="small" style="margin:6px 0 0;color:#8b949e;">"direct" = shfletuesi nuk dërgoi nga erdhi (email, aplikacione, adresë e shkruar). "Bënë veprim" = scroll, klik, prekje ose tast: robotët zakonisht s\'bëjnë asnjë. Robotët e njohur nuk numërohen fare.'+(d.fillimi?' Matja nisi më '+d.fillimi+'.':' Matja nis me vizitorin e parë pas këtij ndryshimi.')+'</p>';
}
function bizFiltro(q){
q=(q||'').toLowerCase().trim();
const f=_bizList.filter(b=>!q||(b.emri||'').toLowerCase().includes(q));
bizRenderGrid(f, $('bizMain'));
}
function bizRenderGrid(rows, m){
const el=$('bizGrid'); if(!el) return; el.innerHTML='';
if(!rows.length){ el.innerHTML='<p class="small">S\'ka biznese.</p>'; return; }
rows.forEach(b=>{
const ini=((b.emri||'?').trim().charAt(0)||'?').toUpperCase();
const logo = b.logo_url
? '<img src="'+esc(b.logo_url)+'" class="bizLogo">'
: '<div class="bizLogo bizLogoTxt">'+esc(ini)+'</div>';
const d=document.createElement('div'); d.className='bizCard';
d.innerHTML=
logo+
'<div class="bizCardBody">'+
'<div class="bizCardName">'+esc(b.emri||'—')+'</div>'+
'<div class="bizCardEmail">'+esc(b.email||'—')+'</div>'+
'<div class="bizCardStats">'+
'<span title="Shfaqje të marra">▲ '+(b.shfaqje_marre||0)+'</span>'+
'<span title="Shfaqje të dhëna">▼ '+(b.shfaqje_dhene||0)+'</span>'+
'</div>'+
'</div>';
d.onclick=()=>loadBizDetail(b.id, m);
el.appendChild(d);
});
}
async function loadBizDetail(id, m, logjika){
logjika = logjika || 'ankand';
m.innerHTML='<p class="small">Po ngarkoj…</p>';
try{
const r=await(await fetch('/api/admin/biznes/'+id+'?logjika='+logjika)).json();
if(r.error){ m.innerHTML='<button class="back" onclick="renderBizMain()">← Bizneset</button><p class="small">'+r.error+'</p>'; return; }
const b=r.biznes, s=r.statistika, ch=r.checklist||{};
const reklamat = r.reklamat||[];
const toggleHtml =
  '<div style="display:flex;gap:8px;margin:14px 0 18px;">'+
    '<button onclick="loadBizDetail('+id+',document.getElementById(\'bizMain\'),\'ankand\')" style="flex:1;padding:10px;border-radius:8px;cursor:pointer;font-weight:600;border:1px solid '+(b.ankand_krijuar?'#3fb950':'#f85149')+';background:'+(logjika==='ankand'?(b.ankand_krijuar?'rgba(63,185,80,.15)':'rgba(248,81,73,.15)'):'transparent')+';color:'+(b.ankand_krijuar?'#3fb950':'#f85149')+';">Ankand'+(b.ankand_krijuar?' ✓':' ✕')+'</button>'+
    '<button onclick="loadBizDetail('+id+',document.getElementById(\'bizMain\'),\'barazi\')" style="flex:1;padding:10px;border-radius:8px;cursor:pointer;font-weight:600;border:1px solid '+(b.balance_krijuar?'#3fb950':'#f85149')+';background:'+(logjika==='barazi'?(b.balance_krijuar?'rgba(63,185,80,.15)':'rgba(248,81,73,.15)'):'transparent')+';color:'+(b.balance_krijuar?'#3fb950':'#f85149')+';">Balance'+(b.balance_krijuar?' ✓':' ✕')+'</button>'+
  '</div>';
if(!r.eKetijPishina){
  m.innerHTML='<button class="back" onclick="renderBizMain()">← Bizneset</button>'+
    '<h2 class="h">'+esc(b.emri)+'</h2>'+toggleHtml+
    '<div class="sect"><p class="small mut">No '+(logjika==='ankand'?'Ankand':'Balance')+' account for this business.</p></div>'+
    aktSeksioni(id)+
    '<div class="sect"><h3>Të dhënat e regjistrimit</h3>'+
    row2('Email', esc(b.email||'—'))+row2('Faqja', esc(b.website||'—'))+row2('Plani', esc(b.plani||'—'))+
    row2('Regjistruar', dt(b.created_at))+
    (r.burimi ? row2('Burimi', '📧 Email — <b>'+esc(r.burimi.shabllon_emri||'shabllon')+'</b>') : '')+
    (r.claude ? row2('Claude', '🤖 '+(r.claude.claude_burim?'<b>U regjistrua nga Claude</b> · ':'')+'lidhur me Claude më '+dt(r.claude.claude_lidhur_at)) : '')+
    '</div>'+bizZonaRrezik(b);
  aktNgarko(id);
  return;
}
const reklamatHTML = reklamat.length
  ? '<table style="width:100%;border-collapse:collapse;">'+reklamat.map(function(rk){
      return '<tr><td style="padding:3px 8px 3px 0;color:#e6edf3;">'+esc(rk.emri||'(no name)')+'</td>'+
        '<td style="padding:3px 0;color:#8b949e;">'+esc(rk.lloji||'—')+'</td>'+
        '<td style="padding:3px 0 3px 8px;color:'+(rk.auto_krijuar?'#4a9eff':'#3fb950')+';font-size:11px;">'+(rk.auto_krijuar?'automatic':'manual')+'</td></tr>';
    }).join('')+'</table>'
  : 'No ads created yet.';
const CH_PIKAT=[
  {k:'llogaria', label:'Business', detaje:()=>'Website: '+esc(b.website||'—')+'<br>Type: '+esc(b.tipi||'—')},
  {k:'pershkrimi', label:'Description', detaje:()=>'Summary: '+esc(b.permbledhje||b.pershkrimi||'—')+'<br>Category: '+esc(b.kategoria_kryesore||'—')+'<br>Other categories: '+esc(b.kategori_dytesore||'—')+'<br>Subcategories: '+esc(b.nenkategorite||'—')},
  {k:'lidhja', label:'Snippet connection', detaje:()=>'Connected: '+(b.snippet_active?'Yes':'No')+'<br>URL: '+esc(b.origjina||b.kandidat_url||'—')},
  {k:'reklama', label:'Ad created', detaje:()=>reklamatHTML},
  {k:'konvertimi', label:'Conversion tracking', detaje:()=>'Tracking active: '+(b.track_active?'Yes':'No')}
];
function chPikaHTML(p){
  const st=ch[p.k]||{plotesuar:false,menyra:'manual'};
  const eshteAuto = st.plotesuar && st.menyra==='automatik';
  const ngjyra = !st.plotesuar ? '#8b949e' : (eshteAuto ? '#4a9eff' : '#3fb950');
  const shenja = !st.plotesuar ? '○' : (eshteAuto ? '●' : '✓');
  const etiketaMenyra = !st.plotesuar ? 'Not completed' : (eshteAuto ? 'Completed automatically' : 'Completed manually');
  return '<div class="chPika" style="border:1px solid #30363d;border-radius:8px;margin-bottom:6px;overflow:hidden;">'+
    '<div onclick="chToggle(this)" style="padding:8px 12px;cursor:pointer;display:flex;align-items:center;gap:10px;background:#161b22;">'+
      '<span style="color:'+ngjyra+';font-size:16px;">'+shenja+'</span>'+
      '<span style="flex:1;font-size:13px;color:#e6edf3;">'+esc(p.label)+'</span>'+
      '<span style="font-size:11px;color:'+ngjyra+';">'+etiketaMenyra+'</span>'+
    '</div>'+
    '<div class="chDetaje hide" style="padding:10px 14px;font-size:12px;color:#8b949e;background:#0e1116;border-top:1px solid #30363d;">'+p.detaje()+'</div>'+
  '</div>';
}
window.chToggle=function(el){
  const box=el.nextElementSibling;
  if(box) box.classList.toggle('hide');
};
const promovimetHTML = (r.promovimet||[]).length
  ? '<table style="width:100%;border-collapse:collapse;">'+r.promovimet.map(function(p){
      return '<tr><td style="padding:3px 8px 3px 0;color:#e6edf3;">'+esc((p.teksti||'(no text)').slice(0,40))+'</td>'+
        '<td style="padding:3px 0;color:'+(p.aktiv&&!p.pauzuar?'#3fb950':'#8b949e')+';font-size:11px;">'+(p.aktiv&&!p.pauzuar?'active':(p.pauzuar?'paused':'inactive'))+'</td>'+
        '<td style="padding:3px 0 3px 8px;color:'+(p.auto_krijuar?'#4a9eff':'#3fb950')+';font-size:11px;">'+(p.auto_krijuar?'automatic':'manual')+'</td></tr>';
    }).join('')+'</table>'
  : 'No ads created yet for this pool.';
const snippetetHTML = (r.snippetet||[]).length
  ? '<table style="width:100%;border-collapse:collapse;">'+r.snippetet.map(function(sn){
      return '<tr><td style="padding:3px 8px 3px 0;color:#e6edf3;">'+esc(sn.emri||('Space '+sn.id))+'</td>'+
        '<td style="padding:3px 0;color:'+(sn.snippet_active&&!sn.pauzuar?'#3fb950':'#8b949e')+';font-size:11px;">'+(sn.snippet_active&&!sn.pauzuar?'connected':(sn.pauzuar?'paused':'not connected'))+'</td></tr>';
    }).join('')+'</table>'
  : 'No spaces created yet.';
const sp = r.statPool||{};
m.innerHTML=
'<button class="back" onclick="renderBizMain()">← Bizneset</button>'+
'<h2 class="h">'+esc(b.emri)+'</h2>'+
toggleHtml+
aktSeksioni(id)+
'<div class="sect"><h3>Setup checklist</h3>'+
CH_PIKAT.map(chPikaHTML).join('')+
'</div>'+
'<div class="sect"><h3>Spaces ('+(r.snippetet||[]).length+')</h3>'+snippetetHTML+'</div>'+
'<div class="sect"><h3>Ads created — '+(logjika==='ankand'?'Ankand':'Balance')+' ('+(r.promovimet||[]).length+')</h3>'+promovimetHTML+'</div>'+
'<div class="sect"><h3>Analytics — '+(logjika==='ankand'?'Ankand':'Balance')+' (last 30 days)</h3><div class="stats">'+
stat(sp.dhene_shfaqje||0,'Given — Impressions')+
stat(sp.dhene_shikime||0,'Given — Real views')+
stat(sp.dhene_klikime||0,'Given — Clicks')+
stat(sp.dhene_konvertime||0,'Given — Conversions')+
stat(sp.marre_shfaqje||0,'Received — Impressions')+
stat(sp.marre_shikime||0,'Received — Real views')+
stat(sp.marre_klikime||0,'Received — Clicks')+
stat(sp.marre_konvertime||0,'Received — Conversions')+
'</div></div>'+
'<div class="sect"><h3>Statistika</h3><div class="stats">'+
stat(s.reklama_krijuara,'Reklama të krijuara')+
stat(s.shfaqje_te_reklamave_te_tij,'Shfaqje të reklamave të tij')+
stat(s.shikime_te_reklamave_te_tij,'Shikime reale (parë 1 sek)')+
stat(s.shfaqje_ne_webin_e_tij,'Shfaqje në webin e tij')+
stat(s.klikime_ne_webin_e_tij,'Klikime në webin e tij')+
stat(s.snippet_vende,'Vende ku ka futur snippet')+
'</div></div>'+
'<div class="sect"><h3>Lidhja</h3>'+
row2('Snippet i lidhur', b.snippet_active?'Po':'Jo')+
row2('URL-ja e lidhjes', b.origjina||'—')+
row2('URL e kapur', b.kandidat_url||'—')+
row2('Parë së pari', dt(b.first_seen_at))+
row2('Parë së fundi', dt(b.last_seen_at))+
'</div>'+
'<div class="sect"><h3>Të dhënat e regjistrimit</h3>'+
row2('Emri', esc(b.emri))+
row2('Email', esc(b.email))+
row2('Faqja', (b.website ? esc(b.website)+' <button onclick="zbuloPlatformen('+b.id+')" style="margin-left:8px;font-size:11px;padding:2px 8px;cursor:pointer;">Shfaq platformën</button><div id="platRez" style="margin-top:8px;"></div>' : '—'))+
row2('Plani', b.plani||'—')+
row2('Tipi', b.tipi||'—')+
row2('Regjistruar', dt(b.created_at))+
(r.claude ? row2('Claude', '🤖 '+(r.claude.claude_burim?'<b>U regjistrua nga Claude</b> · ':'')+'lidhur me Claude më '+dt(r.claude.claude_lidhur_at)) : '')+
row2('Burimi', r.claude&&r.claude.claude_burim&&!r.burimi ? '🤖 <b>Claude (connector)</b>' : r.burimi ? ('📧 Email — <b>'+esc(r.burimi.shabllon_emri||'shabllon')+'</b>'+(r.burimi.kategoria?' · '+esc(r.burimi.kategoria):'')+' · dërguar '+dt(r.burimi.derguar_at)+' · klikuar '+dt(r.burimi.klikuar_at)) : '<span class="mut">— (jo nga emaili, ose para matjes)</span>')+
row2('Çelësi', b.celes||'—')+
'</div>'+
'<div class="sect"><h3>Analiza (AI)</h3>'+
row2('Kategoria kryesore', b.kategoria_kryesore||'—')+
row2('Kategori të tjera', b.kategori_dytesore||'—')+
row2('Nënkategoritë', b.nenkategorite||'—')+
row2('Përshkrimi i dhënë', b.pershkrimi||'—')+
row2('Përmbledhja', b.permbledhje||'—')+
'</div>'+
bizZonaRrezik(b);
aktNgarko(id);
}catch(e){ m.innerHTML='<button class="back" onclick="renderBizMain()">← Bizneset</button><p class="small">Gabim: '+e.message+'</p>'; }
}
// ===== AKTIVITETI I LLOGARISE (hapjet, faqet, koha aktive sipas dites) =====
var aktGjendja = { id:0, dite:30, metrika:'hyrje', te:null };
var AKT_EMRAT = {'dashboard':'Dashboard','space':'Spaces','creative':'Creative','ads':'My Ads','conversions':'Conversions',
  'analytics':'Analytics','plan':'Plan','support':'Support','settings':'Settings','notifications':'Notifications',
  'profile':'Profili','business':'Biznesi','description':'Përshkrimi','connection':'Lidhja (snippet)','insights':'Insights',
  'find-customers':'Find Customers','find-customers/emails':'Find Customers → Emails','team':'Ekipi','start':'Start','welcome':'Welcome'};
function aktSeksioni(id){ aktGjendja.id=id; aktGjendja.te=null;
  return '<div class="sect" id="aktSect"><h3>Aktiviteti në llogari <a href="/api/admin/shiko-si/'+id+'" target="_blank" rel="noopener" style="float:right;font-size:13px;font-weight:600;color:#58a6ff;text-decoration:none;border:1px solid #30363d;padding:5px 10px;border-radius:7px;">👁 Shiko si klienti</a></h3><div id="aktTrup"><p class="small mut">Po ngarkoj…</p></div></div>'; }
function aktBtn(teksti, aktiv, onclick){
  return '<button onclick="'+onclick+'" style="padding:6px 12px;border-radius:7px;cursor:pointer;font-size:13px;border:1px solid '+(aktiv?'#58a6ff':'#30363d')+';background:'+(aktiv?'rgba(88,166,255,.15)':'transparent')+';color:'+(aktiv?'#58a6ff':'#c9d1d9')+';">'+teksti+'</button>';
}
async function aktNgarko(id, dite){
  if(dite) aktGjendja.dite=dite;
  var t=$('aktTrup'); if(!t) return;
  try{
    var r=await(await fetch('/api/admin/llogari/'+id+'/aktiviteti?dite='+aktGjendja.dite)).json();
    if(r.error){ t.innerHTML='<p class="small">'+esc(r.error)+'</p>'; return; }
    aktGjendja.te=r; aktVizato();
  }catch(e){ t.innerHTML='<p class="small">Gabim: '+esc(e.message)+'</p>'; }
}
function aktMetrika(mk){ aktGjendja.metrika=mk; aktVizato(); }
function aktVizato(){
  var t=$('aktTrup'), r=aktGjendja.te; if(!t||!r) return;
  var mk=aktGjendja.metrika, id=aktGjendja.id;
  var sum=function(k){ return r.ditet.reduce(function(a,x){ return a+(x[k]||0); },0); };
  var oreMin=function(n){ return n>=60 ? Math.floor(n/60)+'h '+(n%60)+'m' : n+'m'; };
  var ditaAktive=r.ditet.filter(function(x){ return x.hyrje||x.faqe||x.minuta; }).length;
  var h='<div style="display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px;">'+
    aktBtn('Hyrjet', mk==='hyrje', "aktMetrika('hyrje')")+
    aktBtn('Faqe të hapura', mk==='faqe', "aktMetrika('faqe')")+
    aktBtn('Koha aktive', mk==='minuta', "aktMetrika('minuta')")+
    '<span style="flex:1"></span>'+
    [7,30,90].map(function(d){ return aktBtn(d+' ditë', aktGjendja.dite===d, 'aktNgarko('+id+','+d+')'); }).join('')+
  '</div>';
  h+='<div class="stats">'+stat(sum('hyrje'),'Hyrje')+stat(sum('faqe'),'Faqe të hapura')+stat(oreMin(sum('minuta')),'Koha aktive')+stat(ditaAktive,'Ditë aktive')+'</div>';
  // Grafiku: shtylla HTML (te qarta ne cdo madhesi), vlera mbi shtylle, tooltip me dite + vlere, vija ndihmese
  var vals=r.ditet.map(function(x){ return x[mk]||0; }), maxV=Math.max.apply(null, vals.concat([1]));
  var hapi=Math.pow(10, Math.floor(Math.log10(maxV))), maxA=Math.max(2, Math.ceil(maxV/hapi)*hapi); if(maxA%2) maxA+=1;
  var fmt=function(v){ return mk==='minuta'?oreMin(v):String(v); };
  var nE=r.ditet.length, hapL = nE<=7 ? 1 : (nE<=30 ? 5 : 15), gap=(nE>40?1:3);
  var g='<div style="position:relative;margin-top:14px;padding-left:36px;padding-top:16px;">';
  [1,0.5,0].forEach(function(f){ var v=Math.round(maxA*f);
    g+='<div style="position:absolute;left:36px;right:0;bottom:'+(22+f*150)+'px;border-top:1px '+(f?'dashed':'solid')+' #30363d;"></div>'+
       '<div style="position:absolute;left:0;width:30px;text-align:right;bottom:'+(15+f*150)+'px;font-size:10px;color:#8b949e;">'+fmt(v)+'</div>'; });
  g+='<div style="display:flex;align-items:flex-end;gap:'+gap+'px;height:150px;position:relative;">';
  r.ditet.forEach(function(x){
    var v=x[mk]||0, hpx=v? Math.max(3, v/maxA*150) : 0, lbl=x.dita.slice(8)+'.'+x.dita.slice(5,7);
    g+='<div class="aktSh" title="'+lbl+': '+fmt(v)+'" style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;">'+
       (v && nE<=31 ? '<div style="font-size:10px;color:#c9d1d9;margin-bottom:2px;white-space:nowrap;">'+fmt(v)+'</div>' : '')+
       '<div class="aktShB" style="width:100%;max-width:28px;height:'+hpx+'px;background:#58a6ff;border-radius:3px 3px 0 0;"></div></div>';
  });
  g+='</div><div style="display:flex;gap:'+gap+'px;height:22px;">';
  r.ditet.forEach(function(x,i){ var lbl=x.dita.slice(8)+'.'+x.dita.slice(5,7);
    g+='<div style="flex:1;min-width:0;text-align:center;font-size:10px;color:#8b949e;padding-top:5px;white-space:nowrap;overflow:visible;">'+((i%hapL===0||i===nE-1)?lbl:'')+'</div>'; });
  g+='</div></div><style>.aktSh:hover .aktShB{background:#79b8ff!important;}</style>';
  h+=g;
  h+='<p class="small mut" style="margin-top:6px;">Parë së fundmi: '+(r.fundit?dt(r.fundit):'—')+
     (r.fillimi?' · Matja nisi më '+esc(r.fillimi):'')+' · Hyrje = hapje e dashboard-it pas 30 min pa aktivitet.</p>';
  // Menutë
  h+='<h3 style="margin-top:16px;">Menutë e përdorura</h3>';
  h+= r.faqet.length ? '<table style="width:100%;border-collapse:collapse;">'+r.faqet.map(function(f){
      return '<tr><td style="padding:3px 8px 3px 0;color:#e6edf3;">'+esc(AKT_EMRAT[f.faqja]||f.faqja)+'</td><td style="padding:3px 0;color:#8b949e;text-align:right;">'+f.n+'</td></tr>';
    }).join('')+'</table>' : '<p class="small mut">Asnjë faqe e hapur në këtë periudhë.</p>';
  // Hyrjet reale
  h+='<h3 style="margin-top:16px;">Login-et e fundit</h3>';
  h+= r.hyrjet.length ? '<table style="width:100%;border-collapse:collapse;">'+r.hyrjet.map(function(x){
      return '<tr><td style="padding:3px 8px 3px 0;color:#e6edf3;">'+dt(x.koha)+'</td><td style="padding:3px 0;color:#8b949e;text-align:right;">'+esc(x.menyra||'—')+'</td></tr>';
    }).join('')+'</table>' : '<p class="small mut">Asnjë login i regjistruar ende (Google e mban sesionin 30 ditë, prandaj hapjet numërohen më lart).</p>';
  t.innerHTML=h;
}
function bizZonaRrezik(b){
  return '<div class="sect" style="border:1px solid #f85149;background:rgba(248,81,73,.06);">'+
  '<h3 style="color:#f85149;">Zonë e rrezikshme</h3>'+
  '<p class="small mut" style="margin:4px 0 12px;">Fshin PËRGJITHMONË këtë biznes dhe çdo gjurmë të tij (shfaqje, klikime, konvertime, reklama, snippet-e, vendime automatik/balance, etj.) — pa mundësi rikthimi.</p>'+
  '<button id="bizDelBtn" onclick="bizFshiKonfirmo('+b.id+',\''+esc((b.emri||'').replace(/\'/g,"\\\\'"))+'\')" style="background:#f85149;color:#fff;border:none;padding:9px 18px;border-radius:8px;cursor:pointer;font-weight:600;">Delete this business</button>'+
'</div>';
}
function bizFshiKonfirmo(id, emri){
  if(!confirm('A je i sigurt? Kjo do te fshije PERGJITHMONE biznesin "'+emri+'" dhe çdo gjurme te tij. S\'mund te kthehet mbrapa.')) return;
  bizFshi(id);
}
async function bizFshi(id){
  const btn=$('bizDelBtn'); if(btn){ btn.disabled=true; btn.textContent='Duke fshirë…'; }
  try{
    const r=await(await fetch('/api/admin/biznes/'+id,{method:'DELETE'})).json();
    if(r.error){ alert('Gabim: '+r.error); if(btn){ btn.disabled=false; btn.textContent='Delete this business'; } return; }
    alert('Biznesi u fshi plotësisht.');
    renderBizMain();
  }catch(e){ alert('Gabim: '+e.message); if(btn){ btn.disabled=false; btn.textContent='Delete this business'; } }
}
function stat(v,l){ return '<div class="stat"><div class="v">'+v+'</div><div class="l">'+l+'</div></div>'; }
function graceStatus(b){
  if(!b.biznesi_auto) return 'N/A (jo regjistrim automatik)';
  const ditet = Math.floor((Date.now() - new Date(b.created_at).getTime()) / 86400000);
  if(ditet >= 7) return '<span style="color:var(--mut);">Ka përfunduar (ditë '+ditet+')</span>';
  return '<span style="color:var(--good);">Aktive — ditë '+(ditet+1)+' nga 7 ('+(7-ditet)+' të mbetura)</span>';
}
function row2(k,v){ return '<div class="drow"><span class="k">'+k+'</span><span class="v">'+v+'</span></div>'; }
async function zbuloPlatformen(bizId){
const box=document.getElementById('platRez');
if(box) box.innerHTML='<span style="color:#889;font-size:12px;">Po marr të dhënat…</span>';
try{
const r=await(await fetch('/api/admin/platforma?bizId='+encodeURIComponent(bizId))).json();
if(!box) return;
if(!r.arritur){
box.innerHTML='<div style="border:1px solid #d0d4e0;border-radius:8px;padding:10px;font-size:12px;color:#a33;background:#fff;">'+esc(r.mesazh||'S\'u arrit faqja.')+'</div>';
return;
}
let h='<div style="border:1px solid #d0d4e0;border-radius:8px;padding:12px;font-size:12px;background:#fff;color:#1a1a2e;">';
h+='<div style="font-size:13px;"><b>Platforma:</b> '+esc(r.platforma)+' <span style="color:#667;">(siguria '+r.siguria+'%)</span></div>';
if(r.detaje && r.detaje.length){
h+='<div style="margin-top:8px;padding-top:8px;border-top:1px solid #eee;"><b>Detaje teknike:</b></div>';
h+='<table style="width:100%;margin-top:4px;border-collapse:collapse;">';
r.detaje.forEach(d=>{ h+='<tr><td style="color:#556;padding:2px 8px 2px 0;white-space:nowrap;vertical-align:top;">'+esc(d.etiketa)+'</td><td style="color:#1a1a2e;padding:2px 0;">'+esc(d.vlera)+'</td></tr>'; });
h+='</table>';
}
if(r.udhezime){
h+='<div style="margin-top:8px;padding-top:8px;border-top:1px solid #eee;"><b>Udhëzime për vendosjen e kodit:</b></div>';
h+='<div style="margin-top:4px;color:#1a1a2e;"><b style="color:#3552d6;">Gjurmimi:</b> '+esc(r.udhezime.tracking)+'</div>';
h+='<div style="margin-top:4px;color:#1a1a2e;"><b style="color:#3552d6;">Reklama:</b> '+esc(r.udhezime.reklama)+'</div>';
h+='<div style="margin-top:4px;color:#1a1a2e;"><b style="color:#3552d6;">Konvertim (URL):</b> '+esc(r.udhezime.konvertim_url)+'</div>';
h+='<div style="margin-top:4px;color:#1a1a2e;"><b style="color:#3552d6;">Konvertim (kod):</b> '+esc(r.udhezime.konvertim_kod)+'</div>';
}
h+='</div>';
box.innerHTML=h;
}catch(e){ if(box) box.innerHTML='<span style="color:#a55;font-size:12px;">Gabim: '+esc(e.message)+'</span>'; }
}
function esc(t){ const d=document.createElement('div'); d.textContent=(t==null?'':t); return d.innerHTML; }
function dt(x){ if(!x) return '—'; try{ return new Date(x).toLocaleString('sq'); }catch(e){ return x; } }
async function boot(){ try{ const r=await fetch('/api/admin/une'); if(r.ok) showApp(); }catch(e){} }
boot();
// ================= MARKETINGU =================
var mktLlogaria = null;
var mktKategoriaAkt = null;
var mktKontaktetZgjedhur = new Set();
var mktShabllonId = null;
var mktDitet = [];

// ================= SEO (seo-reddit.js): menu majtas + permbajtja djathtas =================
let _seo = { min:30, statusi:'i ri', faqe:0 };
function renderSeo(c){
c.innerHTML='<div class="appwrap"><aside class="sidebar"><div id="seoNav"></div></aside><main class="main" id="seoMain"></main></div>';
renderSeoNav(); renderSeoMain();
}
function renderSeoNav(){
const n=$('seoNav'); n.innerHTML='';
SEO_SUB.forEach(s=>{ const b=document.createElement('button'); b.className='subnav'+(s.k===curSeoSub?' active':''); b.textContent=s.l;
b.onclick=()=>{ curSeoSub=s.k; renderSeoNav(); renderSeoMain(); }; n.appendChild(b); });
}
function renderSeoMain(){ const m=$('seoMain'); if(curSeoSub==='reddit'){ renderSeoReddit(m); return; } }
function seoData(t){ if(!t) return '—'; const d=new Date(t); return isNaN(d)?'—':d.toLocaleString('sq-AL',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}); }
function seoNgjyra(p){ return p>=70?'#3fb950':(p>=30?'#d29922':'#8b949e'); }
async function renderSeoReddit(m){
m.innerHTML='<div class="wrap" style="max-width:980px;"><h2 class="h">Reddit (Google Alerts)</h2>'+
'<p class="small" style="margin:2px 0 14px;">Postime nga Reddit të gjetura nga alertet te variabla <b>SEO_ALERTET_FEEDS</b>. AI i vlerëson 0–100 (65% interesi i autorit + 35% sa do ta gjejnë të tjerët në Google/AI; pa biznes ose SaaS, maksimumi 15). Përgjigjen e shkruan vetëm kur klikon <b>Gjenero përgjigje</b>. Asgjë nuk postohet automatikisht.</p>'+
'<div id="seoKoka"><p class="small">Po ngarkoj…</p></div><div id="seoLista"></div></div>';
let r;
try{ r=await(await fetch('/api/admin/seo/reddit?min='+_seo.min+'&statusi='+encodeURIComponent(_seo.statusi)+'&faqe='+_seo.faqe)).json(); }
catch(e){ $('seoKoka').innerHTML='<p class="small">Gabim gjatë ngarkimit.</p>'; return; }
if(!r||!r.ok){ $('seoKoka').innerHTML='<p class="small">'+esc((r&&r.error)||'Gabim.')+'</p>'; return; }
const p=r.permbledhje||{}, f=r.feedet||[], gab=f.filter(x=>x.gabimi);
const fund=f.reduce((a,x)=>(!a||(x.lexuar_at&&x.lexuar_at>a))?x.lexuar_at:a,null);
const btnF=(lbl,k,v)=>'<button class="njFbtn'+(_seo[k]===v?' active':'')+'" onclick="_seo.'+k+'='+JSON.stringify(v).replace(/"/g,"'")+';_seo.faqe=0;renderSeoReddit($(\'seoMain\'))">'+lbl+'</button>';
let h='<div class="stats" style="margin-bottom:12px;">'+
'<div class="stat"><div class="v">'+(p.per_pergjigje||0)+'</div><div class="l">Për t\'u përgjigjur (30+, të reja)</div></div>'+
'<div class="stat"><div class="v">'+(p.sot||0)+'</div><div class="l">Të ardhura në 24 orët e fundit</div></div>'+
'<div class="stat"><div class="v">'+(p.komentova||0)+'</div><div class="l">Komentova</div></div>'+
'<div class="stat"><div class="v">'+f.length+'</div><div class="l">Alerte aktive</div></div></div>'+
'<p class="small mut" style="margin:0 0 8px;">Leximi i fundit: '+seoData(fund)+' · Pa vlerësim ende: '+(p.pa_vleresim||0)+' · Kufiri AI në ditë: '+r.kufi_ai+
(r.ka_celes?'':' · <span style="color:#e5484d">Mungon OPENAI_API_KEY</span>')+'</p>';
if(!f.length) h+='<div class="small" style="border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:12px;">Nuk ka asnjë alert të lidhur. Te Railway shto variablën <b>SEO_ALERTET_FEEDS</b> me adresat RSS të alerteve (të ndara me presje ose rresht të ri), pastaj bëj deploy.</div>';
if((r.gabime_variablash||[]).length) h+='<div class="small" style="color:#e5484d;margin-bottom:8px;">Adresa të pavlefshme te variabla: '+esc(r.gabime_variablash.join(' , '))+'</div>';
if(gab.length) h+='<details style="margin-bottom:10px;"><summary class="small" style="color:#d29922;cursor:pointer;">'+gab.length+' alerte me gabim leximi</summary>'+gab.map(x=>'<div class="small mut" style="margin:4px 0 0 12px;">'+esc(x.titulli||x.kodi)+' — '+esc(x.gabimi)+'</div>').join('')+'</details>';
h+='<div class="njToolbar"><div class="njFiltra">'+btnF('30+','min',30)+btnF('70+','min',70)+btnF('Të gjitha','min',0)+'</div>'+
'<div class="njFiltra">'+btnF('Të reja','statusi','i ri')+btnF('Komentova','statusi','komentova')+btnF('E lashë','statusi','e lashe')+btnF('Çdo status','statusi','')+'</div>'+
'<button class="btn ghost" id="seoLexoBtn" onclick="seoLexo()">Lexo alertet tani</button> <span class="small" id="seoLexoMsg"></span></div>';
$('seoKoka').innerHTML=h;
const rr=r.rreshtat||[];
if(!rr.length){ $('seoLista').innerHTML='<p class="small mut" style="margin-top:10px;">Asnjë postim për këtë filtër.</p>'; return; }
$('seoLista').innerHTML=rr.map(x=>seoKarta(x)).join('')+
'<div style="display:flex;gap:10px;align-items:center;margin:14px 0;">'+
(_seo.faqe>0?'<button class="btn ghost" onclick="_seo.faqe--;renderSeoReddit($(\'seoMain\'))">← Mbrapa</button>':'')+
'<span class="small mut">'+(_seo.faqe*50+1)+'–'+(_seo.faqe*50+rr.length)+' nga '+r.numri+'</span>'+
((_seo.faqe+1)*50<r.numri?'<button class="btn ghost" onclick="_seo.faqe++;renderSeoReddit($(\'seoMain\'))">Më tej →</button>':'')+'</div>';
}
function seoKarta(x){
const st=x.statusi||'i ri';
const bS=(lbl,v)=>'<button class="njFbtn'+(st===v?' active':'')+'" onclick="seoStatusi('+x.id+',\''+v+'\')">'+lbl+'</button>';
return '<div id="seoK'+x.id+'" style="border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px;background:#0e1116;">'+
'<div style="display:flex;gap:12px;align-items:flex-start;">'+
'<div style="flex:0 0 auto;min-width:46px;text-align:center;padding:6px 8px;border-radius:8px;border:1px solid '+seoNgjyra(x.pike)+';color:'+seoNgjyra(x.pike)+';font-weight:700;font-size:18px;">'+(x.pike==null?'—':x.pike)+'</div>'+
'<div style="min-width:0;flex:1;">'+
'<a href="'+esc(x.url)+'" target="_blank" rel="noopener" style="font-weight:600;font-size:15px;color:var(--txt);text-decoration:none;">'+esc(x.titulli||x.url)+'</a>'+
'<div class="small mut" style="margin-top:3px;">r/'+esc(x.nenreddit||'')+' · publikuar '+seoData(x.publikuar)+' · alerti: '+esc(x.alerti||'—')+'</div>'+
(x.teksti?'<div class="small" style="margin-top:8px;line-height:1.5;">'+esc(x.teksti)+'</div>':'')+
(x.arsyeja?'<div class="small" style="margin-top:8px;color:#7aa2ff;">AI: '+esc(x.arsyeja)+(x.pike_autori!=null?' <span class="mut">· Autori '+x.pike_autori+' · Kërkimi '+x.pike_kerkimi+(x.biznes===false?' · pa biznes':'')+'</span>':'')+'</div>':'')+
'</div></div>'+
(x.pergjigja?'<div style="margin-top:10px;"><textarea id="seoP'+x.id+'" style="width:100%;box-sizing:border-box;min-height:120px;padding:10px;background:#0a0d12;border:1px solid var(--line);border-radius:8px;color:var(--txt);font-family:inherit;font-size:13px;line-height:1.5;">'+esc(x.pergjigja)+'</textarea></div>':'')+
'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px;">'+
(x.pergjigja?'<button class="btn" onclick="seoKopjo('+x.id+')">Kopjo përgjigjen</button>':'')+
'<a class="btn ghost" href="'+esc(x.url)+'" target="_blank" rel="noopener" style="text-decoration:none;">Hap në Reddit</a>'+
'<button class="btn ghost" onclick="seoRigjenero('+x.id+')">'+(x.pergjigja?'Rigjenero përgjigjen':'Gjenero përgjigje')+'</button>'+
'<span style="flex:1"></span>'+bS('E re','i ri')+bS('Komentova','komentova')+bS('E lashë','e lashe')+
'<span class="small" id="seoM'+x.id+'"></span></div></div>';
}
async function seoLexo(){
const b=$('seoLexoBtn'), m=$('seoLexoMsg'); b.disabled=true; m.style.color=''; m.textContent='Po lexoj alertet dhe po vlerësoj… (mund të zgjasë 1–2 minuta)';
try{ const r=await(await fetch('/api/admin/seo/reddit/lexo',{method:'POST'})).json();
if(!r.ok){ m.style.color='#e5484d'; m.textContent=r.error||'Gabim.'; b.disabled=false; return; }
if(r.duke){ m.textContent='Një lexim është duke u bërë. Provo pas pak.'; b.disabled=false; return; }
m.style.color='#3fb950'; m.textContent='✓ '+r.feedet+' alerte u lexuan · '+r.te_reja+' postime të reja · '+r.vleresuar+' u vlerësuan';
setTimeout(()=>renderSeoReddit($('seoMain')),1500);
}catch(e){ m.style.color='#e5484d'; m.textContent='Gabim: '+e.message; }
b.disabled=false;
}
async function seoStatusi(id,v){
const m=$('seoM'+id); if(m){ m.style.color=''; m.textContent='…'; }
try{ const r=await(await fetch('/api/admin/seo/reddit/'+id+'/statusi',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({statusi:v})})).json();
if(!r.ok){ if(m){ m.style.color='#e5484d'; m.textContent=r.error||'Gabim.'; } return; }
renderSeoReddit($('seoMain'));
}catch(e){ if(m){ m.style.color='#e5484d'; m.textContent='Gabim: '+e.message; } }
}
async function seoKopjo(id){
const t=$('seoP'+id), m=$('seoM'+id); if(!t) return;
try{ await navigator.clipboard.writeText(t.value); }catch(e){ t.select(); document.execCommand('copy'); }
if(m){ m.style.color='#3fb950'; m.textContent='✓ U kopjua'; setTimeout(()=>{ if(m) m.textContent=''; },2500); }
}
async function seoRigjenero(id){
const m=$('seoM'+id); if(m){ m.style.color=''; m.textContent='Po shkruaj…'; }
try{ const r=await(await fetch('/api/admin/seo/reddit/'+id+'/rigjenero',{method:'POST'})).json();
if(!r.ok){ if(m){ m.style.color='#e5484d'; m.textContent=r.error||r.gabimi_ai||'Gabim.'; } return; }
renderSeoReddit($('seoMain'));
}catch(e){ if(m){ m.style.color='#e5484d'; m.textContent='Gabim: '+e.message; } }
}

function renderMarketingu(c){
c.innerHTML=
'<div class="appwrap">'+
'<aside class="sidebar"><div id="mktNav"></div></aside>'+
'<main class="main" id="mktMain"></main>'+
'</div>';
renderMktNav(); renderMktMain();
}
function renderMktNav(){
const n=$('mktNav'); n.innerHTML='';
MKT_SUB.forEach(s=>{
const b=document.createElement('button');
b.className='subnav'+(s.k===curMktSub?' active':'');
b.textContent=s.l+(s.k==='lista'&&_lp.gati?' 🔔 '+_lp.gati:''); b.onclick=()=>{ curMktSub=s.k; renderMktNav(); renderMktMain(); };
n.appendChild(b);
});
}
function renderMktMain(){
const m=$('mktMain');
if(curMktSub==='dergimet'){ renderMktDergimet(m); return; }
if(curMktSub==='analitika'){ renderMktAnalitika(m); return; }
if(curMktSub==='emailet'){ renderMktEmailet(m); return; }
if(curMktSub==='terejat'){ renderMktTeRejat(m); return; }
if(curMktSub==='backlinket'){ renderMktBacklinket(m); return; }
if(curMktSub==='lista'){ renderMktLista(m); return; }
if(curMktSub==='formularet'){ renderMktFormularet(m); return; }
}

// ═══ Lista e platformave: lista e platformave (CSV) e ruajtur në databazë (pxse-platformat.js), me filtra,
// ndjekjen e listimeve dhe kujtesat për ripostim (njoftim në admin, jo email). ═══
const LP_CELESI='px_lista_platformave_v1'; // versioni i vjetër (vetëm në shfletues) — kalohet vetë në databazë një herë
let _lp={ rreshta:[], kolonat:[], gati:0, ngarkuar:false, f:{ q:'', perp:'', link:'', kosto:'', rip:'', kat:'', tier:'', burimi:'', status:'', dr:'' }, rendit:'perp', drejt:1, sa:100, hapur:-1 };
const LP_STATUSET={ '':'Pa filluar', pritje:'Në pritje të miratimit', listuar:'Listuar', refuzuar:'Refuzuar', kalo:'Nuk më duhet' };
function lpParse(t){
  t=String(t||'').replace(/^﻿/,''); const r=[]; let row=[], f='', q=false;
  for(let i=0;i<t.length;i++){ const c=t[i];
    if(q){ if(c==='"'){ if(t[i+1]==='"'){ f+='"'; i++; } else q=false; } else f+=c; }
    else if(c==='"') q=true; else if(c===','){ row.push(f); f=''; }
    else if(c==='\n'||c==='\r'){ if(c==='\r'&&t[i+1]==='\n') i++; row.push(f); f=''; if(row.length>1||row[0]!=='') r.push(row); row=[]; }
    else f+=c; }
  if(f!==''||row.length){ row.push(f); r.push(row); }
  if(!r.length) return { kolonat:[], rreshta:[] };
  const k=r[0].map(x=>x.trim());
  return { kolonat:k, rreshta:r.slice(1).map(a=>{ const o={}; k.forEach((n,i)=>o[n]=(a[i]||'').trim()); return o; }) };
}
function lpCsv(kolonat,rreshta){
  const e=v=>{ v=String(v==null?'':v); return /[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; };
  return '﻿'+[kolonat.map(e).join(',')].concat(rreshta.map(o=>kolonat.map(k=>e(o[k])).join(','))).join('\r\n');
}
const lpV=(o,k)=>String(o[k]==null?'':o[k]);
function lpDR(o){ let m=null; ['DR vantaige','DR ideaproof','DA codersera'].forEach(k=>{ const n=parseFloat(lpV(o,k)); if(!isNaN(n)&&(m===null||n>m)) m=n; }); return m; }
function lpLink(o){ const t=(lpV(o,'Linku sipas freemalta')+' '+lpV(o,'Kushtet')+' '+lpV(o,'Shënim analize')).toLowerCase();
  if(/nofollow/.test(t)) return 'Nofollow'; if(/dofollow|do-follow/.test(t)) return 'Dofollow'; return 'Pa info'; }
function lpKosto(o){ const t=lpV(o,'Kosto').toLowerCase(); const fal=/free|falas/.test(t), pag=/paid|pagesë|pagese|\$/.test(t);
  if(fal&&pag) return 'Falas + me pagesë'; if(fal) return 'Falas'; if(pag) return 'Me pagesë'; return 'Kontrollo'; }
function lpKat(o){ return lpV(o,'Kategoria (C)')||lpV(o,'Kategoria (V)')||'—'; }
// Pas sa ditësh vjen kujtesa për ripostim, sipas llojit të platformës (null = nuk ripostohet)
function lpDiteRipostimi(o){
  if(/(^|\.)producthunt\.com$/.test(lpV(o,'Domaini').toLowerCase())) return 60; // rregull zyrtar: të paktën 2 muaj
  const r=lpV(o,'Ripostim: lejohet?');
  if(/^Po, me kushte/.test(r)) return 90;
  if(/^Po, me përmbajtje të re/.test(r)) return 21;
  return null;
}
const lpSot=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin'}).format(new Date());
function lpPlusDite(d,n){ const t=new Date(d+'T12:00:00Z'); t.setUTCDate(t.getUTCDate()+n); return t.toISOString().slice(0,10); }
function lpUnike(fn){ const s={}; _lp.rreshta.forEach(o=>{ const v=fn(o); if(v) s[v]=(s[v]||0)+1; }); return Object.keys(s).sort().map(v=>[v,s[v]]); }
function lpFiltruar(){
  const f=_lp.f, q=f.q.toLowerCase(), drMin=parseFloat(f.dr);
  let a=_lp.rreshta.map((o,i)=>({o,i})).filter(({o})=>{
    if(q&&!(lpV(o,'Emri')+' '+lpV(o,'Domaini')+' '+lpV(o,'Përshkrimi')+' '+lpV(o,'Shënim analize')+' '+(o._t.shenime||'')).toLowerCase().includes(q)) return false;
    if(f.perp&&lpV(o,'Përparësia')!==f.perp) return false;
    if(f.link&&lpLink(o)!==f.link) return false;
    if(f.kosto&&!(lpKosto(o)===f.kosto||(f.kosto!=='Kontrollo'&&lpKosto(o)==='Falas + me pagesë'))) return false;
    if(f.rip&&lpV(o,'Ripostim: lejohet?')!==f.rip) return false;
    if(f.kat&&lpKat(o)!==f.kat) return false;
    if(f.tier&&lpV(o,'Tier')!==f.tier) return false;
    if(f.burimi&&!lpV(o,'Burimi (V/I/C)').includes(f.burimi)) return false;
    if(f.status==='gati'){ if(!o._t.gati) return false; }
    else if(f.status==='kujtese'){ if(!o._t.kujto_at) return false; }
    else if(f.status!==''&&f.status!==undefined&&f.status!==null){ if((o._t.statusi||'')!==(f.status==='_bosh'?'':f.status)) return false; }
    if(!isNaN(drMin)){ const d=lpDR(o); if(d===null||d<drMin) return false; }
    return true; });
  const d=_lp.drejt, k=_lp.rendit;
  a.sort((x,y)=>{ let A,B;
    if(k==='dr'){ A=lpDR(x.o); B=lpDR(y.o); A=A===null?-1:A; B=B===null?-1:B; return (B-A)*d; }
    if(k==='emri'){ A=lpV(x.o,'Emri').toLowerCase(); B=lpV(y.o,'Emri').toLowerCase(); return A<B?-d:A>B?d:0; }
    if(k==='kujto'){ A=x.o._t.kujto_at||'9999'; B=y.o._t.kujto_at||'9999'; return A<B?-d:A>B?d:0; }
    A=lpV(x.o,'Përparësia'); B=lpV(y.o,'Përparësia'); if(A!==B) return A<B?-d:d;
    A=lpDR(x.o); B=lpDR(y.o); return ((B===null?-1:B)-(A===null?-1:A)); });
  return a;
}
async function lpMerr(){
  const r=await(await fetch('/api/admin/pxse/platformat?_='+Date.now(),{cache:'no-store'})).json();
  if(!r.ok) throw new Error(r.error||'Gabim');
  _lp.kolonat=r.kolonat||[]; _lp.gati=r.gati||0;
  _lp.rreshta=(r.rreshta||[]).map(x=>{ const o=Object.assign({},x.te_dhenat||{}); o['Domaini']=o['Domaini']||x.domaini;
    o._t={ domaini:x.domaini, statusi:x.statusi||'', listuar_at:x.listuar_at||'', url_listimit:x.url_listimit||'', kujto_at:x.kujto_at||'', shenime:x.shenime||'', gati:!!x.gati }; return o; });
  _lp.ngarkuar=true; lpKujtesat(true);
}
function renderMktLista(m){
  m.innerHTML='<h2 class="h">Lista e platformave</h2>'+
  '<p class="small" style="margin:2px 0 14px;">Ngarko CSV-në e listës (p.sh. <b>backlink-lista-e-bashkuar.csv</b>), filtroje dhe shëno ku je listuar. Ruhet në databazë. Kur vjen koha për ripostim, njoftimi del këtu në admin (jo me email).</p>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;">'+
  '<label class="btn" style="width:auto;padding:8px 14px;cursor:pointer;">Ngarko CSV<input type="file" accept=".csv,text/csv" style="display:none;" onchange="lpNgarko(this)"></label>'+
  '<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="lpShkarko(true)">Shkarko të filtruarat</button>'+
  '<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="lpShkarko(false)">Shkarko të gjitha</button>'+
  '<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="lpPastroFiltrat()">Pastro filtrat</button>'+
  '<span class="small" id="lpInfo"></span></div>'+
  '<div id="lpFiltrat"><p class="small">Po ngarkoj…</p></div><div id="lpTabela"></div>';
  lpMerr().then(async()=>{
    // Lista e vjetër vetëm në shfletues: kalohet vetë në databazë një herë (me "Statusi im" si shënim)
    if(!_lp.rreshta.length){ let d=null; try{ d=JSON.parse(localStorage.getItem(LP_CELESI)||'null'); }catch(e){}
      if(d&&Array.isArray(d.rreshta)&&d.rreshta.length){ $('lpInfo').textContent='Po e kaloj listën nga shfletuesi në databazë…';
        if(await lpDergo(d.kolonat||[],d.rreshta)){ try{ localStorage.removeItem(LP_CELESI); }catch(e){} await lpMerr(); $('lpInfo').textContent='✓ Lista u kalua në databazë.'; } } }
    lpVizato();
  }).catch(e=>{ $('lpFiltrat').innerHTML='<p class="small" style="color:#e5484d;">'+(/404|Unexpected token/.test(e.message)?'Serveri s’e njeh ende këtë faqe: shto pxse-platformat.js në rrënjë dhe rreshtin te server.js, pastaj prit deploy-in.':'Gabim: '+esc(e.message))+'</p>'; });
}
// Dërgimi në server me grupe të vogla (kufiri i trupit të kërkesës), pastaj heqja e platformave që s'janë më në CSV
async function lpDergo(kolonat,rreshta){
  const info=$('lpInfo'), G=40;
  try{
    for(let i=0;i<rreshta.length;i+=G){
      if(info) info.textContent='Po ruaj në databazë… '+Math.min(i+G,rreshta.length)+' / '+rreshta.length;
      const r=await(await fetch('/api/admin/pxse/platformat/ngarko',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kolonat:i===0?kolonat:undefined,rreshta:rreshta.slice(i,i+G),fillimi:i})})).json();
      if(!r.ok) throw new Error(r.error||'Gabim');
    }
    await fetch('/api/admin/pxse/platformat/fund-ngarkimi',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({domainet:rreshta.map(o=>o['Domaini'])})});
    return true;
  }catch(e){ if(info){ info.style.color='#e5484d'; info.textContent='Gabim gjatë ruajtjes: '+e.message; } return false; }
}
function lpNgarko(inp){
  const fl=inp.files&&inp.files[0]; if(!fl) return;
  const rd=new FileReader();
  rd.onload=async()=>{ const d=lpParse(rd.result);
    if(!d.rreshta.length||!d.kolonat.includes('Domaini')){ alert('Skedari nuk duket si lista e platformave (mungon kolona “Domaini”).'); return; }
    $('lpInfo').style.color='';
    if(await lpDergo(d.kolonat,d.rreshta)){ await lpMerr(); _lp.sa=100; _lp.hapur=-1; lpVizato(); $('lpInfo').textContent='✓ U ruajtën '+d.rreshta.length+' platforma në databazë. Shënimet e tua nuk u prekën.'; } };
  rd.readAsText(fl,'utf-8'); inp.value='';
}
function lpPastroFiltrat(){ Object.keys(_lp.f).forEach(k=>_lp.f[k]=''); _lp.sa=100; lpVizato(); }
function lpVendos(k,v){ _lp.f[k]=v; _lp.sa=100; _lp.hapur=-1; lpVizatoTabelen(); }
function lpVizato(){
  const F=$('lpFiltrat'); if(!F) return;
  if(!_lp.rreshta.length){ F.innerHTML='<p class="small mut">Ende s’ka listë. Kliko “Ngarko CSV”.</p>'; $('lpTabela').innerHTML=''; return; }
  const sel=(k,lbl,opsionet)=>'<label class="small" style="display:flex;flex-direction:column;gap:4px;min-width:150px;">'+lbl+
    '<select onchange="lpVendos(\''+k+'\',this.value)" style="padding:6px;"><option value="">Të gjitha</option>'+
    opsionet.map(([v,n,lb])=>'<option value="'+esc(v)+'"'+(_lp.f[k]===v?' selected':'')+'>'+esc(lb||v)+(n!=null?' ('+n+')':'')+'</option>').join('')+'</select></label>';
  const ka=k=>_lp.kolonat.includes(k);
  const nSt=v=>_lp.rreshta.filter(o=>(o._t.statusi||'')===v).length;
  let h='<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-bottom:12px;">'+
    '<label class="small" style="display:flex;flex-direction:column;gap:4px;min-width:200px;flex:1;">Kërko<input value="'+esc(_lp.f.q)+'" placeholder="Emri, domaini, përshkrimi, shënimet…" oninput="lpVendos(\'q\',this.value)" style="padding:6px;"></label>'+
    sel('status','Ndjekja',[['gati',_lp.rreshta.filter(o=>o._t.gati).length,'🔔 Gati për ripostim'],['kujtese',_lp.rreshta.filter(o=>o._t.kujto_at).length,'Me kujtesë'],
      ['_bosh',nSt(''),'Pa filluar'],['pritje',nSt('pritje'),'Në pritje të miratimit'],['listuar',nSt('listuar'),'Listuar'],['refuzuar',nSt('refuzuar'),'Refuzuar'],['kalo',nSt('kalo'),'Nuk më duhet']]);
  if(ka('Përparësia')) h+=sel('perp','Përparësia',lpUnike(o=>lpV(o,'Përparësia')));
  h+=sel('link','Lloji i linkut',lpUnike(lpLink));
  if(ka('Kosto')) h+=sel('kosto','Kosto',['Falas','Me pagesë','Falas + me pagesë','Kontrollo'].map(v=>[v,_lp.rreshta.filter(o=>lpKosto(o)===v).length]));
  if(ka('Ripostim: lejohet?')) h+=sel('rip','Ripostim',lpUnike(o=>lpV(o,'Ripostim: lejohet?')));
  h+=sel('kat','Kategoria',lpUnike(lpKat));
  if(ka('Tier')) h+=sel('tier','Tier',lpUnike(o=>lpV(o,'Tier')));
  if(ka('Burimi (V/I/C)')) h+=sel('burimi','Burimi',['V','I','C'].map(v=>[v,_lp.rreshta.filter(o=>lpV(o,'Burimi (V/I/C)').includes(v)).length]));
  h+='<label class="small" style="display:flex;flex-direction:column;gap:4px;width:110px;">DR minimal<input type="number" min="0" max="100" value="'+esc(_lp.f.dr)+'" oninput="lpVendos(\'dr\',this.value)" style="padding:6px;"></label></div>';
  F.innerHTML=h; lpVizatoTabelen();
}
function lpRendit(k){ if(_lp.rendit===k) _lp.drejt=-_lp.drejt; else { _lp.rendit=k; _lp.drejt=1; } lpVizatoTabelen(); }
function lpHap(i){ _lp.hapur=_lp.hapur===i?-1:i; lpVizatoTabelen(); }
async function lpRuajNdjekjen(i,trupi,msgId){
  const o=_lp.rreshta[i], msg=msgId&&$(msgId);
  if(msg){ msg.style.color=''; msg.textContent='Po ruaj…'; }
  try{
    const r=await(await fetch('/api/admin/pxse/platformat/ndjek',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({domaini:o._t.domaini},trupi))})).json();
    if(!r.ok) throw new Error(r.error||'Gabim');
    const x=r.rreshti; o._t={ domaini:x.domaini, statusi:x.statusi||'', listuar_at:x.listuar_at||'', url_listimit:x.url_listimit||'', kujto_at:x.kujto_at||'', shenime:x.shenime||'', gati:!!x.gati };
    _lp.gati=_lp.rreshta.filter(z=>z._t.gati).length; lpKujtesat(true); lpVizatoTabelen(); return true;
  }catch(e){ if(msg){ msg.style.color='#e5484d'; msg.textContent=e.message; } else alert(e.message); return false; }
}
// "Shëno si të listuar": sot + kujtesa automatike sipas llojit të platformës
function lpShenoListuar(i){
  const o=_lp.rreshta[i], sot=lpSot(), n=lpDiteRipostimi(o);
  lpRuajNdjekjen(i,{ statusi:'listuar', listuar_at:o._t.listuar_at||sot, kujto_at:n?lpPlusDite(sot,n):null });
}
function lpRuajFormen(i){
  const v=id=>($(id+i)||{}).value||'';
  lpRuajNdjekjen(i,{ statusi:v('lpSt'), listuar_at:v('lpDt'), url_listimit:v('lpUrl').trim(), kujto_at:v('lpKu'), shenime:v('lpSh') },'lpMsg'+i);
}
function lpKujtesaAuto(i){ const o=_lp.rreshta[i], n=lpDiteRipostimi(o), baza=($('lpDt'+i)||{}).value||lpSot();
  const el=$('lpKu'+i); if(el) el.value=n?lpPlusDite(baza,n):''; }
function lpVizatoTabelen(){
  const T=$('lpTabela'); if(!T) return;
  const a=lpFiltruar(), n=a.length, pamje=a.slice(0,_lp.sa);
  const th=(x,k)=>'<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #2a313c;color:#8b949e;font-weight:500;white-space:nowrap;'+(k?'cursor:pointer;':'')+'"'+(k?' onclick="lpRendit(\''+k+'\')"':'')+'>'+x+(k&&_lp.rendit===k?(_lp.drejt>0?' ↓':' ↑'):'')+'</th>';
  const td=(x,st)=>'<td style="padding:6px 8px;vertical-align:top;'+(st||'')+'">'+x+'</td>';
  const ngjyraLink={Dofollow:'#3fb950',Nofollow:'#e5484d','Pa info':'#8b949e'};
  const ngjyraSt={'':'#8b949e',pritje:'#d29922',listuar:'#3fb950',refuzuar:'#e5484d',kalo:'#6e7681'};
  let h='<div class="small" style="margin:0 0 8px;">Shfaqen <b>'+n+'</b> nga '+_lp.rreshta.length+' platforma'+(n>_lp.sa?' (të parat '+_lp.sa+')':'')+'. Kliko një rresht për detajet dhe ndjekjen.</div>'+
    '<div style="overflow-x:auto;"><table style="width:100%;font-size:13px;border-collapse:collapse;"><tr>'+
    th('Përparësia','perp')+th('Platforma','emri')+th('DR','dr')+th('Linku')+th('Kosto')+th('Ripostim')+th('Kategoria')+th('Ndjekja')+th('Kujtesa','kujto')+'</tr>';
  pamje.forEach(({o,i})=>{
    const lk=lpLink(o), dom=lpV(o,'Domaini'), dr=lpDR(o), t=o._t;
    const ndjekja='<span style="color:'+ngjyraSt[t.statusi||'']+';white-space:nowrap;">● '+esc(LP_STATUSET[t.statusi||''])+'</span>'+(t.listuar_at?'<div class="small">'+esc(t.listuar_at)+'</div>':'')+
      (t.statusi!=='listuar'?'<div><button class="btn" style="width:auto;padding:2px 8px;font-size:11px;margin-top:4px;" onclick="lpShenoListuar('+i+')">Shëno si të listuar</button></div>':'');
    const kujtesa=t.kujto_at?(t.gati?'<b style="color:#d29922;">🔔 '+esc(t.kujto_at)+'</b><div class="small">gati për ripostim</div>':esc(t.kujto_at)):'<span class="mut">—</span>';
    h+='<tr style="border-bottom:1px solid #21262d;cursor:pointer;'+(t.gati?'background:rgba(210,153,34,.08);':'')+'" onclick="if(event.target.closest(\'input,a,button,select,textarea\'))return;lpHap('+i+')">'+
      td(esc(lpV(o,'Përparësia')||'—'),'white-space:nowrap;')+
      td('<b>'+esc(lpV(o,'Emri')||dom)+'</b><div class="small"><a href="https://'+esc(dom)+'" target="_blank" rel="noopener noreferrer">'+esc(dom)+'</a></div>')+
      td(dr===null?'—':String(dr))+
      td('<span style="color:'+ngjyraLink[lk]+';white-space:nowrap;">'+lk+'</span>')+
      td(esc(lpV(o,'Kosto')||'—'),'max-width:160px;')+
      td(esc(lpV(o,'Ripostim: lejohet?')||'—'),'max-width:150px;')+
      td(esc(lpKat(o)))+td(ndjekja)+td(kujtesa,'white-space:nowrap;')+'</tr>';
    if(_lp.hapur===i){
      const n0=lpDiteRipostimi(o);
      const fusha=(lbl,html)=>'<label class="small" style="display:flex;flex-direction:column;gap:4px;">'+lbl+html+'</label>';
      h+='<tr><td colspan="9" style="padding:10px 12px 16px;background:rgba(255,255,255,.02);">'+
        '<div style="border:1px solid #2a313c;border-radius:10px;padding:12px;margin-bottom:12px;"><b>Ndjekja</b>'+
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:10px;">'+
        fusha('Statusi','<select id="lpSt'+i+'" style="padding:6px;">'+Object.keys(LP_STATUSET).map(k=>'<option value="'+k+'"'+((t.statusi||'')===k?' selected':'')+'>'+LP_STATUSET[k]+'</option>').join('')+'</select>')+
        fusha('Data e listimit','<input type="date" id="lpDt'+i+'" value="'+esc(t.listuar_at)+'" style="padding:6px;">')+
        fusha('Linku i listimit tim','<input id="lpUrl'+i+'" value="'+esc(t.url_listimit)+'" placeholder="https://…" style="padding:6px;">')+
        fusha('Kujtesa për ripostim','<input type="date" id="lpKu'+i+'" value="'+esc(t.kujto_at)+'" style="padding:6px;">')+
        '</div>'+
        fusha('<span style="margin-top:10px;">Shënime</span>','<textarea id="lpSh'+i+'" style="padding:6px;min-height:50px;">'+esc(t.shenime)+'</textarea>')+
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px;">'+
        '<button class="btn" style="width:auto;padding:6px 14px;" onclick="lpRuajFormen('+i+')">Ruaj</button>'+
        (n0?'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="lpKujtesaAuto('+i+')">Kujtesa automatike (+'+n0+' ditë nga data e listimit)</button>':'<span class="small mut">Kjo platformë zakonisht nuk lejon ripostim — kujtesa vendoset vetëm me dorë.</span>')+
        '<span class="small" id="lpMsg'+i+'"></span></div></div>'+
        '<div style="display:grid;grid-template-columns:max-content 1fr;gap:4px 14px;font-size:12.5px;">'+
        _lp.kolonat.filter(k=>lpV(o,k)).map(k=>'<span class="mut">'+esc(k)+'</span><span>'+esc(lpV(o,k))+'</span>').join('')+'</div></td></tr>';
    }
  });
  h+='</table></div>';
  if(n>_lp.sa) h+='<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;margin-top:10px;" onclick="_lp.sa+=100;lpVizatoTabelen();">Shfaq 100 të tjera</button>';
  if(!n) h+='<p class="small mut" style="margin-top:10px;">Asnjë platformë me këta filtra.</p>';
  T.innerHTML=h;
}
// Njoftimi në admin: shirit lart + numri te menuja "Lista e platformave" (pa email)
async function lpKujtesat(vetemVizato){
  if(!vetemVizato){ try{ const r=await(await fetch('/api/admin/pxse/platformat/gati',{cache:'no-store'})).json(); if(r&&r.ok) _lp.gati=r.n||0; }catch(e){ return; } }
  let sh=$('lpShirit');
  if(!_lp.gati){ if(sh) sh.remove(); }
  else {
    if(!sh){ sh=document.createElement('div'); sh.id='lpShirit'; const app=$('app'); if(!app) return; app.insertBefore(sh,app.firstChild); }
    sh.style.cssText='margin:10px auto 0;max-width:1400px;padding:10px 14px;border:1px solid rgba(210,153,34,.45);background:rgba(210,153,34,.1);border-radius:10px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;font-size:14px;';
    sh.innerHTML='<span>🔔 <b>'+_lp.gati+'</b> platforma janë gati për ripostim.</span><button class="btn" style="width:auto;padding:6px 14px;" onclick="lpShkoTeGati()">Shiko</button>';
  }
  if(typeof renderMktNav==='function'&&$('mktNav')) renderMktNav();
}
function lpShkoTeGati(){ _lp.f.status='gati'; curMktSub='lista'; selectSection('mkt'); }
function lpShkarko(vetemFiltruar){
  if(!_lp.rreshta.length){ alert('Ende s’ka listë.'); return; }
  const rr=(vetemFiltruar?lpFiltruar().map(x=>x.o):_lp.rreshta).map(o=>{ const t=o._t||{};
    return Object.assign({},o,{ 'Ndjekja: statusi':LP_STATUSET[t.statusi||''], 'Ndjekja: data e listimit':t.listuar_at||'', 'Ndjekja: linku':t.url_listimit||'', 'Ndjekja: kujtesa':t.kujto_at||'', 'Ndjekja: shënime':t.shenime||'' }); });
  const kol=_lp.kolonat.concat(['Ndjekja: statusi','Ndjekja: data e listimit','Ndjekja: linku','Ndjekja: kujtesa','Ndjekja: shënime']);
  const b=new Blob([lpCsv(kol,rr)],{type:'text/csv;charset=utf-8'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=vetemFiltruar?'platformat-e-filtruara.csv':'backlink-lista-e-bashkuar.csv';
  document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); },500);
}

// ═══ Formularët e kontaktit (pxse-formularet.js): cilat domaine kanë mundësi dërgimi mesazhi nga faqja ═══
let _foTimer=null, _foStatusi='', _foFaqja=0, _foB2b=false, _foDergimi='';
const FO_DERGIMI={derguar:'📨 U dërgua',pasigurt:'❔ Dërguar, pa konfirmim',captcha:'⚠️ CAPTCHA (manual)',login:'🔒 Login',gabim:'❗ Gabim plotësimi',pa_forme:'❌ S’u gjet formulari',s_hapet:'⛔ S’u hap',refuzuar:'🚫 Mos kontakto',ne_proces:'⏳ Në proces'};
const FO_EMRAT={forme:'✅ Formular',forme_jashtme:'✅ Formular i jashtëm',captcha:'⚠️ CAPTCHA',login:'🔒 Pas login-it',i_paqarte:'❓ I paqartë',vetem_email:'✉️ Vetëm email',chat:'💬 Vetëm chat',pa_forme:'❌ Pa formular',robots:'🚫 robots.txt',jo_aktive:'⛔ Faqja s’hapet',gabim:'Gabim'};
function renderMktFormularet(m){
if(_foTimer){ clearInterval(_foTimer); _foTimer=null; }
m.innerHTML='<h2 class="h">Formularët e kontaktit</h2>'+
'<p class="small" style="margin:2px 0 14px;">Ngarko CSV-në me domainet (kolona <b>domaini</b>; opsionale <b>url, warc_filename, warc_record_offset, warc_record_length, b2b</b>, si te biznese.csv). Për çdo domain kontrollohet nëse faqja ka <b>formular për dërgim mesazhi</b>: kur faqja e kontaktit është në arkivin e Common Crawl lexohet që andej, përndryshe hapet faqja e gjallë (robots.txt respektohet). Kodi vendos statusin, AI pyetet vetëm për formularët e paqartë. Asgjë nuk dërgohet këtu. Domainet që janë ngarkuar më parë nuk shtohen dy herë.</p>'+
'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px;"><input type="file" id="foSkedari" accept=".csv,text/csv"><button class="btn" style="width:auto;padding:6px 16px;" onclick="foNgarko(this)">Ngarko dhe nis studimin</button></div>'+
'<div id="foDergimi" style="border:1px solid #2a313c;border-radius:10px;padding:12px;margin-bottom:16px;"><p class="small">Duke ngarkuar cilësimet e dërgimit…</p></div>'+
'<div id="foTrupi"><p class="small">Duke ngarkuar…</p></div>';
foNgarkoListen(); foCilesimetNgarko();
_foTimer=setInterval(()=>{ if(curMktSub!=='formularet'||!$('foTrupi')){ clearInterval(_foTimer); _foTimer=null; return; } if(window._foDuke) foNgarkoListen(); },6000);
}
async function foNgarko(el){
const f=$('foSkedari').files[0]; if(!f){ alert('Zgjidh skedarin CSV.'); return; }
el.disabled=true; const tx=await f.text();
try{ const r=await fetch('/api/admin/pxse/formularet/ngarko?emri='+encodeURIComponent(f.name),{method:'POST',headers:{'Content-Type':'text/csv'},body:tx}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); else alert('U shtuan '+trNr(d.shtuar)+' domaine'+(d.dyfish?' ('+trNr(d.dyfish)+' ishin ngarkuar më parë)':'')+'. Studimi nisi.'); }catch(e){ alert(e.message); }
el.disabled=false; window._foDuke=true; foNgarkoListen();
}
async function foNgarkoListen(){
const t=$('foTrupi'); if(!t) return;
let d; try{ const q='?_='+Date.now()+(_foStatusi?'&statusi='+_foStatusi:'')+(_foB2b?'&b2b=1':'')+(_foDergimi?'&dergimi='+_foDergimi:'')+'&faqja='+_foFaqja; const r=await fetch('/api/admin/pxse/formularet'+q,{cache:'no-store'}); d=await r.json(); if(!r.ok||!d||d.error) throw new Error((d&&d.error)||('HTTP '+r.status)); }
catch(e){ t.innerHTML='<p class="small" style="color:#e5484d;">'+(/404/.test(e.message)?'Serveri s’e njeh këtë faqe (404): shto pxse-formularet.js në rrënjë dhe rreshtin te server.js, pastaj prit deploy-in.':'Gabim: '+trEsc(e.message))+'</p>'; return; }
window._foDuke=(d.ngarkimet||[]).some(n=>n.gjendja==='duke');
let h='';
if(!d.ka_celes) h+='<p class="small" style="color:#e5484d;">Mungon OPENAI_API_KEY: formularët e paqartë mbeten “I paqartë”.</p>';
(d.ngarkimet||[]).forEach(n=>{ const p=n.total?Math.round(n.bere/n.total*100):100;
h+='<div style="border:1px solid #2a313c;border-radius:10px;padding:10px 12px;margin-bottom:10px;"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;"><b>'+trEsc(n.emri)+'</b><span class="small">'+(n.gjendja==='duke'?'<span style="color:#3fb950;">●</span> po punon':n.gjendja==='ndalur'?'ndalur':'gati')+' · '+trNr(n.bere)+' / '+trNr(n.total)+' ('+p+'%) · AI: '+trNr(n.ai_thirrje)+'</span></div>'+
'<div style="height:6px;background:#21262d;border-radius:4px;margin:8px 0;overflow:hidden;"><div style="height:6px;width:'+p+'%;background:#3fb950;"></div></div>'+
'<div style="display:flex;gap:6px;flex-wrap:wrap;">'+(n.gjendja==='duke'?'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="foVeprim('+n.id+',\'ndalo\')">Ndalo</button>':'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="foVeprim('+n.id+',\'vazhdo\')">'+(n.gjendja==='ndalur'?'Vazhdo':'Riprovo gabimet')+'</button>')+'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="foFshi('+n.id+')">Fshi</button></div></div>'; });
const st={}; (d.statuset||[]).forEach(x=>{ st[x.s||'gabim']=x.n; });
h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 8px;"><button class="subnav'+(!_foStatusi?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_foStatusi=\'\';_foFaqja=0;foNgarkoListen()">Të gjitha</button>'+
Object.keys(FO_EMRAT).filter(k=>st[k]).map(k=>'<button class="subnav'+(_foStatusi===k?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_foStatusi=\''+k+'\';_foFaqja=0;foNgarkoListen()">'+FO_EMRAT[k]+' · '+trNr(st[k])+'</button>').join('')+'</div>';
const dg={}; (d.dergimet||[]).forEach(x=>{ dg[x.s]=x; });
h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px;align-items:center;"><span class="small" style="margin-right:4px;">Dërgimi:</span><button class="subnav'+(!_foDergimi?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_foDergimi=\'\';_foFaqja=0;foNgarkoListen()">Çdo gjendje</button><button class="subnav'+(_foDergimi==='pa'?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_foDergimi=\'pa\';_foFaqja=0;foNgarkoListen()">Pa kontaktuar</button>'+
Object.keys(FO_DERGIMI).filter(k=>dg[k]).map(k=>'<button class="subnav'+(_foDergimi===k?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_foDergimi=\''+k+'\';_foFaqja=0;foNgarkoListen()">'+FO_DERGIMI[k]+' · '+trNr(dg[k].n)+(dg[k].sot?' (sot '+trNr(dg[k].sot)+')':'')+'</button>').join('')+
'<span class="small">· në radhë: <b>'+trNr(d.ne_radhe||0)+'</b></span>'+
(['gabim','pa_forme','s_hapet'].includes(_foDergimi)&&dg[_foDergimi]?'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="foRiradhit(\''+_foDergimi+'\')">Rikthe në radhë</button>':'')+'</div>';
h+='<div class="small" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:8px;"><label style="display:inline-flex;gap:4px;align-items:center;"><input type="checkbox" '+(_foB2b?'checked':'')+' onchange="_foB2b=this.checked;_foFaqja=0;foNgarkoListen()"> vetëm B2B</label><a href="/api/admin/pxse/formularet.csv?x=1'+(_foStatusi&&_foStatusi!=='gabim'?'&statusi='+_foStatusi:'')+(_foDergimi&&_foDergimi!=='pa'?'&dergimi='+_foDergimi:'')+'" style="color:#58a6ff;">Shkarko CSV'+(_foStatusi||(_foDergimi&&_foDergimi!=='pa')?' (vetëm ky filtër)':'')+'</a><span>'+trNr(d.totali)+' rreshta</span></div>';
const l=d.lista||[];
const th=x=>'<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #2a313c;color:#8b949e;font-weight:500;">'+x+'</th>';
const td=x=>'<td style="padding:6px 8px;">'+x+'</td>';
h+=l.length?'<div style="overflow-x:auto;"><table style="width:100%;font-size:13px;border-collapse:collapse;"><tr>'+['Domaini','Statusi','Faqja e kontaktit','Burimi','B2B','Dërgimi'].map(th).join('')+'</tr>'+
l.map(x=>'<tr style="border-bottom:1px solid #21262d;vertical-align:top;">'+td('<b>'+trEsc(x.domaini)+'</b>')+td((x.gjendja==='gabim'?'<span style="color:#e5484d;">Gabim</span><div class="small">'+trEsc(x.gabimi||'')+'</div>':(FO_EMRAT[x.statusi]||trEsc(x.statusi||'—')))+(x.ndertuesi?'<div class="small">'+trEsc(x.ndertuesi)+'</div>':'')+(x.ai?'<div class="small">vendosi AI</div>':''))+
td(x.url_kontakt?'<a href="'+trEsc(x.url_kontakt)+'" target="_blank" rel="noopener" style="color:#58a6ff;">'+trEsc(x.url_kontakt.replace(/^https?:\/\//,''))+'</a>':'—')+td(trEsc(x.burimi==='arkiv'?'arkivi':x.burimi==='live'?'live':'—'))+td(x.b2b?'✓':'')+td(x.dergimi?(FO_DERGIMI[x.dergimi]||trEsc(x.dergimi))+(x.dergimi_shenim?'<div class="small">'+trEsc(x.dergimi_shenim)+'</div>':''):'—')+'</tr>').join('')+'</table></div>'
:'<p class="small">Ende asnjë rezultat.</p>';
if(d.totali>100) h+='<div style="display:flex;gap:8px;align-items:center;margin-top:8px;" class="small"><button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" '+(_foFaqja?'':'disabled')+' onclick="_foFaqja--;foNgarkoListen()">‹</button>faqja '+(_foFaqja+1)+' / '+Math.ceil(d.totali/100)+'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" '+((_foFaqja+1)*100<d.totali?'':'disabled')+' onclick="_foFaqja++;foNgarkoListen()">›</button></div>';
t.innerHTML=h;
}
async function foRiradhit(k){ if(!confirm('Të rikthehen në radhë të gjitha me gjendjen “'+(FO_DERGIMI[k]||k)+'”? Ekstensioni do t’i provojë sërish.')) return;
try{ const r=await fetch('/api/admin/pxse/formularet/riradhit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({dergimi:k})}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); else alert('U rikthyen '+trNr(d.n)+'.'); }catch(e){ alert(e.message); } foNgarkoListen(); }
async function foCilesimetNgarko(){
const t=$('foDergimi'); if(!t) return;
let c; try{ const r=await fetch('/api/admin/pxse/formularet/cilesimet?_='+Date.now(),{cache:'no-store'}); const d=await r.json(); if(!r.ok||d.error) throw new Error(d.error||('HTTP '+r.status)); c=d.cilesimet; }
catch(e){ t.innerHTML='<p class="small" style="color:#e5484d;">Gabim: '+trEsc(e.message)+'</p>'; return; }
const inp=(k,l,ph,w)=>'<label class="small" style="display:flex;flex-direction:column;gap:3px;flex:1 1 '+(w||200)+'px;">'+l+'<input id="foC_'+k+'" value="'+trEsc(c[k]||'')+'" placeholder="'+trEsc(ph||'')+'" style="padding:6px 8px;background:#0d1117;border:1px solid #2a313c;border-radius:6px;color:#e6edf3;"></label>';
const chk=(k,l)=>'<label class="small" style="display:inline-flex;gap:5px;align-items:center;"><input type="checkbox" id="foC_'+k+'" '+(c[k]==='1'?'checked':'')+'> '+l+'</label>';
t.innerHTML='<b>Dërgimi (faza 2): ekstensioni në Chrome</b><p class="small" style="margin:4px 0 10px;">Ekstensioni merr faqet me “✅ Formular” që nuk janë kontaktuar ende, i hap një nga një, kodi lexon fushat, serveri i plotëson (rregulla, AI vetëm kur duhet) dhe dërgon. Çdo domain kontaktohet <b>vetëm një herë</b>. CAPTCHA, login dhe gabimet ruhen më vete, për studim ose dërgim manual.</p>'+
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">'+inp('emri','Emri yt (detyrim)','Eduard Pepushaj')+inp('email','Email-i yt (detyrim)','hello@phronexusai.com')+inp('kompania','Kompania')+inp('uebfaqja','Uebfaqja')+inp('telefoni','Telefoni (opsional)','bosh = s’jepet')+inp('shteti','Shteti',null,120)+inp('pozicioni','Pozicioni',null,120)+'</div>'+
'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">'+inp('subjekti','Subjekti',null,400)+inp('kufiri_ditor','Kufiri ditor (0 = pa kufi)',null,120)+'</div>'+
'<label class="small" style="display:flex;flex-direction:column;gap:3px;margin-bottom:6px;">Mesazhi — {kompania} = emri i biznesit, {domaini} = domaini, {emri_im} = emri yt<textarea id="foC_mesazhi" rows="9" style="padding:8px;background:#0d1117;border:1px solid #2a313c;border-radius:6px;color:#e6edf3;font-family:inherit;">'+trEsc(c.mesazhi||'')+'</textarea></label>'+
'<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px;">'+chk('ai_personalizim','AI shton 1 fjali për biznesin e tyre')+chk('gjuha_faqes','Shkruaj në gjuhën e faqes')+chk('vetem_b2b','Vetëm B2B')+'</div>'+
'<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;"><button class="btn" style="width:auto;padding:6px 16px;" onclick="foCilesimetRuaj(this)">Ruaj</button>'+
'<span class="small">Tokeni i ekstensionit: '+(c.tokeni?'<code id="foTok" style="user-select:all;">'+trEsc(c.tokeni)+'</code>':'<i>nuk është krijuar</i>')+'</span><button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="foTokenRi()">'+(c.tokeni?'Krijo token të ri':'Krijo token')+'</button></div>';
}
async function foCilesimetRuaj(el){
const b={}; ['emri','email','kompania','uebfaqja','telefoni','shteti','pozicioni','subjekti','kufiri_ditor','mesazhi'].forEach(k=>{ const x=$('foC_'+k); if(x) b[k]=x.value; });
['ai_personalizim','gjuha_faqes','vetem_b2b'].forEach(k=>{ const x=$('foC_'+k); if(x) b[k]=x.checked?'1':'0'; });
if(!b.emri||!b.email){ alert('Emri dhe email-i janë të detyrueshëm.'); return; }
el.disabled=true; try{ const r=await fetch('/api/admin/pxse/formularet/cilesimet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); else { el.textContent='U ruajt ✓'; setTimeout(()=>{ el.textContent='Ruaj'; },1500); } }catch(e){ alert(e.message); } el.disabled=false;
}
async function foTokenRi(){ if($('foTok')&&!confirm('Token i ri: ekstensioni me tokenin e vjetër ndalon. Vazhdo?')) return;
try{ const r=await fetch('/api/admin/pxse/formularet/tokeni',{method:'POST'}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); }catch(e){ alert(e.message); } foCilesimetNgarko(); }
async function foVeprim(id,v){ try{ await fetch('/api/admin/pxse/formularet/'+id+'/'+v,{method:'POST'}); }catch(e){} window._foDuke=true; foNgarkoListen(); }
async function foFshi(id){ if(!confirm('Të fshihet ky ngarkim me të gjitha rezultatet e tij?')) return; try{ await fetch('/api/admin/pxse/formularet/'+id,{method:'DELETE'}); }catch(e){} foNgarkoListen(); }

// ═══ Backlinke (eksperiment): platforma me reputacion ku PhronexusAI mund të listohet me link (pxse-backlinket.js) ═══
let _blTimer=null, _blVetemKalojne=true;
function renderMktBacklinket(m){
if(_blTimer){ clearInterval(_blTimer); _blTimer=null; }
m.innerHTML='<h2 class="h">Backlinke (eksperiment)</h2>'+
'<p class="small" style="margin:2px 0 14px;">Kërkon në Google frazat më poshtë (DataForSEO), merr <b>fuqinë</b> (0–100) dhe <b>spam score</b> të çdo domaini, pastaj kontrollon live si Googlebot: <b>robots.txt</b> (Google, Bing, ChatGPT), <b>noindex</b>, <b>login</b> dhe a janë linket e jashtme <b>dofollow</b>. “Kalon” = i plotëson të gjitha kushtet.</p>'+
'<div id="blTrupi"><p class="small">Duke ngarkuar…</p></div>';
blNgarko();
_blTimer=setInterval(()=>{ if(curMktSub!=='backlinket'||!$('blTrupi')){ clearInterval(_blTimer); _blTimer=null; return; } if(window._blDuke) blNgarko(); },5000);
}
async function blNgarko(){
const t=$('blTrupi'); if(!t) return;
let d; try{ const r=await fetch('/api/admin/pxse/backlinket?_='+Date.now()+(_blVetemKalojne?'&kalon=1':''),{cache:'no-store'}); d=await r.json(); if(!r.ok||!d||d.error) throw new Error((d&&d.error)||('HTTP '+r.status)); }
catch(e){ t.innerHTML='<p class="small" style="color:#e5484d;">'+(/404/.test(e.message)?'Serveri s’e njeh këtë faqe (404): shto pxse-backlinket.js në rrënjë dhe rreshtin te server.js, pastaj prit deploy-in.':'Gabim: '+trEsc(e.message))+'</p>'; return; }
window._blDuke=d.gjendja&&d.gjendja.duke;
const fokus=document.activeElement&&['blPyetjet','blMin','blSpam','blThell'].includes(document.activeElement.id);
if(fokus&&!window._blDuke) return;
const s=d.statistika||{}, k=d.kufijte||{}, g=d.gjendja||{};
let h='';
if(!d.kredencialet) h+='<p class="small" style="color:#e5484d;">Mungojnë <b>DATAFORSEO_LOGIN</b> dhe <b>DATAFORSEO_PASSWORD</b> te Railway Variables.</p>';
h+='<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">'+trKub(trNr(s.gjetur),'domaine të gjetura')+trKub(trNr(s.kalojne),'kalojnë të gjitha kushtet')+trKub('$'+Number(d.kosto_totale||0).toFixed(3),'kosto gjithsej (DataForSEO)')+'</div>';
h+='<div class="small" style="margin:0 0 4px;">Frazat e kërkimit (një për rresht)</div><textarea id="blPyetjet" rows="6" style="width:100%;font-size:13px;">'+trEsc((d.pyetjet||[]).join('\n'))+'</textarea>';
h+='<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:8px 0 12px;" class="small">'+
'Fuqia min (0–100): <input id="blMin" type="number" min="0" max="100" value="'+(k.min??20)+'" style="width:70px;padding:4px 6px;">'+
'Spam max: <input id="blSpam" type="number" min="0" max="100" value="'+(k.max_spam??30)+'" style="width:70px;padding:4px 6px;">'+
'Rezultate për frazë: <input id="blThell" type="number" min="10" max="100" step="10" value="'+(k.thellesia??30)+'" style="width:70px;padding:4px 6px;">'+
'<label style="display:inline-flex;gap:4px;align-items:center;"><input type="checkbox" id="blRik"> rikontrollo të vjetrat</label>'+
'<button class="btn" style="width:auto;padding:6px 16px;" '+(g.duke?'disabled':'')+' onclick="blKerko(this)">'+(g.duke?'Po punon…':'Kërko')+'</button>'+
'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="blFshi(this)">Fshi rezultatet</button></div>';
if(g.hapi) h+='<p class="small" style="margin:0 0 10px;">'+(g.duke?'<span style="color:#3fb950;">●</span> ':'')+trEsc(g.hapi)+(g.kosto?' · kosto e këtij kërkimi: $'+Number(g.kosto).toFixed(3):'')+(g.gabimi?' · <span style="color:#e5484d;">'+trEsc(g.gabimi)+'</span>':'')+'</p>';
h+='<div style="display:flex;gap:6px;margin:0 0 8px;"><button class="subnav'+(_blVetemKalojne?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_blVetemKalojne=true;blNgarko()">Vetëm ato që kalojnë</button><button class="subnav'+(!_blVetemKalojne?' active':'')+'" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="_blVetemKalojne=false;blNgarko()">Të gjitha</button></div>';
const ok=v=>v===false?'<span style="color:#e5484d;">✗</span>':(v===true?'<span style="color:#3fb950;">✓</span>':'<span class="small">?</span>');
const th=x=>'<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #2a313c;color:#8b949e;font-weight:500;">'+x+'</th>';
const td=(x,st)=>'<td style="padding:6px 8px;'+(st||'')+'">'+x+'</td>';
const l=d.lista||[];
h+=l.length?'<div style="overflow-x:auto;"><table style="width:100%;font-size:13px;border-collapse:collapse;"><tr>'+['Platforma','Fuqia','Spam','Lloji','Google','Bing','ChatGPT','Indeksohet','Pa login','Linke dofollow / nofollow','Rezultati'].map(th).join('')+'</tr>'+
l.map(x=>'<tr style="border-bottom:1px solid #21262d;vertical-align:top;">'+
td('<b>'+trEsc(x.domaini)+'</b><div class="small" style="max-width:320px;"><a href="'+trEsc(x.url||('https://'+x.domaini))+'" target="_blank" rel="noopener" style="color:#58a6ff;">'+trEsc(x.titulli||x.url||'')+'</a></div><div class="small" style="color:#8b949e;">nga: '+trEsc(x.pyetja||'')+'</div>')+
td(x.fuqia==null?'—':trNr(x.fuqia))+td(x.spam==null?'—':trNr(x.spam))+td(trEsc(x.lloji||'—'))+
td(ok(x.rob_google))+td(ok(x.rob_bing))+td(ok(x.rob_oai))+td(x.noindex==null?'?':ok(!x.noindex))+td(x.login==null?'?':ok(!x.login))+
td(x.dofollow==null?'—':(trNr(x.dofollow)+' / '+trNr(x.nofollow)))+
td(x.kalon?'<b style="color:#3fb950;">Kalon</b>':(x.kalon===false?'<span class="small" style="color:#e5484d;">'+trEsc(x.arsye||'nuk kalon')+'</span>':'<span class="small">në pritje</span>'))+'</tr>').join('')+'</table></div>'
:'<p class="small">'+(_blVetemKalojne?'Ende asnjë platformë që kalon të gjitha kushtet.':'Ende asnjë rezultat. Kliko “Kërko”.')+'</p>';
t.innerHTML=h;
}
async function blKerko(el){
const pyetjet=($('blPyetjet').value||'').split('\n').map(x=>x.trim()).filter(Boolean);
el.disabled=true;
try{ const r=await fetch('/api/admin/pxse/backlinket/kerko',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pyetjet,min:$('blMin').value,max_spam:$('blSpam').value,thellesia:$('blThell').value,rikontrollo:$('blRik').checked})}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); }catch(e){}
window._blDuke=true; blNgarko();
}
async function blFshi(el){
if(!confirm('Të fshihen të gjitha rezultatet e backlinkeve?')) return;
el.disabled=true; try{ const r=await fetch('/api/admin/pxse/backlinket/fshi',{method:'POST'}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); }catch(e){} blNgarko();
}

// ═══ Biznese të reja (certifikatat SSL → RDAP → studimi i Importit) ═══
let _trTimer=null;
function renderMktTeRejat(m){
if(_trTimer){ clearInterval(_trTimer); _trTimer=null; }
m.innerHTML='<h2 class="h">Biznese të reja</h2>'+
'<div style="display:flex;gap:6px;margin:0 0 14px;"><button class="subnav" id="trTabLive" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="trTab(\'live\')">Live (certifikatat SSL)</button><button class="subnav" id="trTabWd" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="trTab(\'wd\')">Sipas ditës (WhoisDS)</button></div>'+
'<div id="trPjesaLive">'+'<p class="small" style="margin:2px 0 14px;">Faqe biznesi të sapo ngritura, nga certifikatat publike SSL. Mbahen vetëm domainet e regjistruara së fundmi; pas disa ditësh studiohen me AI (çfarë shesin, kategoria, B2B/B2C, email-i) dhe dalin te Importi si skedari <b>“Biznese të reja (SSL)”</b>. Bizneset B2B me email kalojnë vetë te Dërgimet. Nuk duhet asnjë API: burimet janë publike.</p>'+'<div id="trKoka" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px;"></div>'+
'<div id="trTrupi"><p class="small">Po ngarkoj…</p></div></div>'+
'<div id="trPjesaWd" style="display:none;"><div id="wdTrupi"><p class="small">Po ngarkoj…</p></div></div>';
trTab(window._trTabZgjedhur||'live');
_trTimer=setInterval(()=>{ if(curMktSub!=='terejat'||!$('trTrupi')){ clearInterval(_trTimer); _trTimer=null; return; } if(window._trTabZgjedhur==='wd'){ if(document.activeElement&&document.activeElement.id==='wdPerKlik') return; wdNgarko(); } else trNgarko(); },30000);
}
function trTab(k){
window._trTabZgjedhur=k;
const l=$('trPjesaLive'), w=$('trPjesaWd'); if(!l||!w) return;
l.style.display=k==='wd'?'none':''; w.style.display=k==='wd'?'':'none';
$('trTabLive').style.background=k==='wd'?'':'#1f6feb33'; $('trTabWd').style.background=k==='wd'?'#1f6feb33':'';
if(k==='wd') wdNgarko(); else trNgarko();
}
// ── Sipas ditës: listat ditore të WhoisDS ──
async function wdNgarko(){
const t=$('wdTrupi'); if(!t) return;
let d=null;
try{ const r=await fetch('/api/admin/pxse/whoisds?_='+Date.now(),{cache:'no-store'}); d=await r.json(); if(!r.ok||!d||d.error) throw new Error((d&&d.error)||('HTTP '+r.status)); }
catch(e){ t.innerHTML='<p class="small" style="color:#e5484d;">'+(/404/.test(e.message)?'Serveri s’e njeh këtë faqe (404): shto pxse-whoisds.js në rrënjë dhe rreshtin te server.js, pastaj prit deploy-in.':'Gabim: '+trEsc(e.message))+'</p>'; return; }
const kf=d.kufijte||{}, im=d.importi;
let h='<p class="small" style="margin:0 0 12px;">Çdo ditë ruhet vetë lista falas e WhoisDS me domainet e regjistruara një ditë më parë. Zgjidh një ditë dhe kliko <b>Studio</b>: kontrollohen falas me radhë: jo te Importi/direktoria → '+(kf.vetem_google===false?'ka MX':'<b>email te Google</b> (të tjerat hidhen pa AI)')+' → faqja hapet dhe s’është e parkuar, pastaj kalojnë te studimi me AI. <b>Çdo klikim “Studio” lejon deri në '+trNr(d.per_klik||300)+' studime AI</b>; kliko përsëri për '+trNr(d.per_klik||300)+' të tjera, skedari <b>“'+trEsc(d.emri)+'”</b>. Ditët ruhen '+kf.mbaj+' ditë.</p>';
h+='<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px;">'+
'<button class="btn" style="width:auto;padding:8px 16px;'+(d.auto?'background:#da3633;color:#fff;border:0;':'')+'" onclick="wdAuto('+(d.auto?0:1)+',this)">'+(d.auto?'Ndalo Auto':'Auto: studio të gjitha ditët nga '+kf.mosha+' ditë e lart')+'</button>'+
'<button class="subnav" style="display:inline-block;width:auto;border:1px solid #2a313c;" onclick="wdShkarko(this)">Shkarko tani</button>'+
'<span class="small" style="display:inline-flex;align-items:center;gap:6px;">Studime për klikim: <input id="wdPerKlik" type="number" min="1" max="10000" value="'+(d.per_klik||300)+'" style="width:90px;padding:4px 6px;"> <button class="btn" style="width:auto;padding:4px 12px;font-size:12px;" onclick="wdRuajPerKlik(this)">Ruaj</button></span>'+
'<span class="small">'+(d.auto?'<b style="color:#3fb950;">● Auto aktiv</b> (pa kufi ditor · rikontroll falas në '+((kf.rikontroll||[]).join(' dhe '))+' ditë · bizneset kalojnë vetë në direktori) · ':'')+'Kaluan sot te AI: <b>'+trNr(d.kaluar_sot)+'</b> · mbetur nga klikimi: <b>'+trNr(d.kuota||0)+'</b>'+(d.duke_punuar?' · <span style="color:#3fb950;">po punon…</span>':'')+'</span></div>';
const dt=d.ditet||[];
const GJ={mungon:'S’u shkarkua',ruajtur:'E ruajtur',duke:'Po studiohet',ndalur:'E ndalur',perfunduar:'Përfunduar'};
const th=x=>'<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #2a313c;color:#8b949e;font-weight:500;">'+x+'</th>';
const td=(x,s)=>'<td style="padding:6px 8px;'+(s||'')+'">'+x+'</td>';
h+=dt.length?'<div style="overflow-x:auto;margin-bottom:16px;"><table style="width:100%;font-size:13px;border-collapse:collapse;"><tr>'+
['Dita (regjistruar)','Mosha','Gjendja','Në listë','Për kontroll','Pa kontrolluar','Jo Google','Hedhur (të tjera)','Gati për AI','Kaluan te AI',''].map(th).join('')+'</tr>'+
dt.map(x=>{
const mosha=Math.round((Date.now()-Date.parse(x.dita+'T00:00:00Z'))/86400000);
const hedhur=(x.ekziston||0)+(x.pa_mx||0)+(x.pa_faqe||0); // jo_google ka kolonën e vet
let btn='';
if(x.shkarkuar_at&&((x.ri||0)+(x.gati||0)>0||x.gjendja==='ruajtur')) btn='<button class="btn" style="width:auto;padding:4px 12px;font-size:12px;white-space:nowrap;" onclick="wdStudio(\''+x.dita+'\',this)">Studio (+'+trNr(d.per_klik||300)+')</button>';
if(x.gjendja==='duke') btn+=' <button class="btn" style="width:auto;padding:4px 12px;font-size:12px;background:#da3633;color:#fff;border:0;" onclick="wdNdalo(\''+x.dita+'\',this)">Ndalo</button>';
return '<tr style="border-bottom:1px solid #21262d;'+(mosha===kf.mosha?'background:#1f6feb1a;':'')+'">'+td('<b>'+x.dita+'</b>')+td(mosha+' ditë')+
td(trEsc(GJ[x.gjendja]||x.gjendja)+(x.gabimi&&!x.shkarkuar_at?'<div class="small" style="color:#e5484d;">'+trEsc(x.gabimi)+'</div>':''))+
td(x.total==null?'—':trNr(x.total))+td(x.ruajtur==null?'—':trNr(x.ruajtur),'" title="Vetëm TLD-të e biznesit dhe emra normalë')+td(trNr(x.ri))+
td(trNr(x.jo_google||0),'" title="Email-i i domainit nuk është te Google: hidhen pa hapur faqen dhe pa AI')+td(trNr(hedhur),'" title="Ekzistonin: '+x.ekziston+' · Pa MX: '+x.pa_mx+' · Pa faqe / e parkuar: '+x.pa_faqe)+td(trNr(x.gati))+td(trNr(x.kaluar))+td(btn)+'</tr>';
}).join('')+'</table></div>'
:'<p class="small">Ende asnjë ditë e shkarkuar. Kliko “Shkarko tani” (ose prit: provon vetë çdo 2 orë).</p>';
if(im){
h+='<div class="small" style="margin:0 0 6px;font-weight:600;">Studimi (Importi → “'+trEsc(d.emri)+'”)'+(im.gabimi?' · <span style="color:#e5484d;">'+trEsc(im.gabimi)+'</span>':'')+'</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">'+
trKub(trNr(im.total),'gjithsej te studimi')+trKub(trNr(im.studiuar),'të studiuara')+trKub(trNr(im.biznese),'biznese të vërteta')+
trKub(trNr(im.me_email),'me email')+trKub(trNr(im.gati_b2b),'B2B gati për Dërgimet')+trKub(trNr(im.ne_direktori||0),'në direktori')+'</div>';
}
const lista=d.te_fundit||[];
if(lista.length) h+='<div class="small" style="margin:0 0 6px;font-weight:600;">Bizneset e fundit të gjetura</div><div style="overflow-x:auto;"><table style="width:100%;font-size:13px;border-collapse:collapse;"><tr>'+['Biznesi','Kategoria','Lloji','Shteti','Email','Regjistruar'].map(th).join('')+'</tr>'+
lista.map(x=>'<tr style="border-bottom:1px solid #21262d;vertical-align:top;">'+td('<b>'+trEsc(x.emri||x.domaini)+'</b><div class="small">'+trEsc(x.domaini)+'</div>'+(x.pershkrimi?'<div class="small" style="max-width:360px;">'+trEsc(x.pershkrimi)+'</div>':''))+td(trEsc(x.kategoria||'—'))+td(trEsc((x.lloji||'—').toUpperCase()))+td(trEsc(x.shteti||'—'))+td(trEsc(x.email||'—')+(x.email_ofruesi?'<div class="small">'+trEsc(x.email_ofruesi)+'</div>':''))+td(trEsc(x.data_domainit||'—'),'white-space:nowrap;')+'</tr>').join('')+'</table></div>';
t.innerHTML=h;
}
async function wdPost(rr,b,el){ if(el) el.disabled=true; try{ const r=await fetch('/api/admin/pxse/whoisds/'+rr,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b||{})}); const d=await r.json().catch(()=>({})); if(!r.ok) alert(d.error||('HTTP '+r.status)); }catch(e){} wdNgarko(); }
function wdStudio(dita,el){ wdPost('studio',{dita},el); }
function wdNdalo(dita,el){ wdPost('ndalo',{dita},el); }
function wdAuto(a,el){ wdPost('auto',{aktiv:!!a},el); }
function wdRuajPerKlik(el){ const v=parseInt((document.getElementById('wdPerKlik')||{}).value,10); if(!(v>=1&&v<=10000)){ alert('Vendos një numër nga 1 deri në 10000'); return; } wdPost('per-klik',{vlera:v},el); }
function wdShkarko(el){ el.textContent='Po shkarkoj…'; wdPost('shkarko',{},el); }
function trNr(x){ return Number(x||0).toLocaleString('sq-AL'); }
function trKub(vlera,tekst,titull){ return '<div style="flex:1 1 140px;border:1px solid #2a313c;border-radius:10px;padding:10px 12px;"'+(titull?' title="'+titull+'"':'')+'><div style="font-size:20px;font-weight:700;">'+vlera+'</div><div class="small">'+tekst+'</div></div>'; }
function trEsc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
async function trNgarko(){
const t=$('trTrupi'), k=$('trKoka'); if(!t) return;
let d=null;
try{ const r=await fetch('/api/admin/pxse/te-rejat?_='+Date.now(),{cache:'no-store'}); d=await r.json(); if(!r.ok||!d||d.error) throw new Error((d&&d.error)||('HTTP '+r.status)); }
catch(e){ t.innerHTML='<p class="small" style="color:#e5484d;">'+(/404/.test(e.message)?'Serveri s’e njeh këtë faqe (404): shto pxse-te-rejat.js në rrënjë dhe rreshtin te server.js, pastaj prit deploy-in.':'Gabim: '+trEsc(e.message))+'</p>'; return; }
k.innerHTML='';
const st=document.createElement('span'); st.className='small'; st.innerHTML=d.aktiv?'<b style="color:#3fb950;">● Aktiv</b> · lexon certifikatat çdo minutë':'<b style="color:#8b949e;">● I ndalur</b>';
const b=document.createElement('button'); b.className='btn'; b.textContent=d.aktiv?'Ndalo':'Nis';
b.style.cssText='width:auto;padding:8px 16px;'+(d.aktiv?'background:#da3633;color:#fff;border:0;':'');
b.onclick=async()=>{ b.disabled=true; try{ await fetch('/api/admin/pxse/te-rejat/'+(d.aktiv?'ndalo':'nis'),{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}); }catch(e){} trNgarko(); };
const rf=document.createElement('button'); rf.className='subnav'; rf.style.cssText='display:inline-block;width:auto;border:1px solid #2a313c;'; rf.textContent='Rifresko'; rf.onclick=()=>trNgarko();
const sb=document.createElement('button'); sb.className='btn'; sb.style.cssText='width:auto;padding:8px 16px;';
sb.textContent='Studio me AI (+300)'+((d.gjendjet||{}).pret?' · '+trNr(d.gjendjet.pret)+' në pritje':'');
sb.title='Kalon menjëherë te AI deri në 300 domaine të reja në pritje, pa pritjen e ditëve'+(d.vetem_google===false?'':', vetëm me email te Google');
sb.disabled=!(d.gjendjet||{}).pret;
sb.onclick=async()=>{ sb.disabled=true; sb.textContent='Po nis…'; try{ await fetch('/api/admin/pxse/te-rejat/studio',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'}); }catch(e){} setTimeout(trNgarko,1500); };
const kq=document.createElement('span'); kq.className='small'; kq.innerHTML=(d.kuota||d.duke_punuar)?'Mbetur nga klikimi: <b>'+trNr(d.kuota||0)+'</b>'+(d.duke_punuar?' · <span style="color:#3fb950;">po punon…</span>':''):'';
k.appendChild(b); k.appendChild(sb); k.appendChild(rf); k.appendChild(st); k.appendChild(kq);
const s=d.sot||{}, g=d.gjithsej||{}, gj=d.gjendjet||{}, im=d.importi, kf=d.kufijte||{};
let h='<div class="small" style="margin:0 0 6px;font-weight:600;">Sot</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">'+
trKub(trNr(s.certifikata),'certifikata të lexuara')+
trKub(trNr(s.domene),'domaine të reja për kontroll','Domaine bazë që s’janë as te Importi, as te direktoria')+
trKub(trNr(s.rdap)+' / '+trNr(kf.rdap),'kontrolluar me RDAP','Kufiri ditor: PXSE_TR_RDAP_DITORE')+
trKub(trNr(s.te_reja),'të regjistruara në '+kf.dite+' ditët e fundit')+
trKub(trNr(s.kaluar)+' / '+trNr(kf.studim),'kaluan te AI (automatikisht)','Kufiri ditor: PXSE_TR_STUDIM_DITORE')+
trKub(trNr(s.kaluar_klik),'kaluan te AI me butonin','Me “Studio me AI (+300)”, pa pritje, vetëm Google')+'</div>';
h+='<div class="small" style="margin:0 0 6px;font-weight:600;">Në pritje</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">'+
trKub(trNr(gj.ri),'pa u kontrolluar me RDAP')+
trKub(trNr(gj.pret),'të reja, presin '+kf.pritja+' ditë','Pritja që faqja të mbushet para studimit')+
trKub(trNr((gj.vjeter||0)+(gj.pa_rdap||0)+(gj.pa_mx||0)+(gj.jo_google||0)),'të hedhura','Domaine të vjetra (rinovim certifikate), pa të dhëna RDAP, pa MX ose jo Google ('+trNr(gj.jo_google||0)+')')+'</div>';
if(im){
h+='<div class="small" style="margin:0 0 6px;font-weight:600;">Studimi (Importi → “'+trEsc(d.emri)+'”)'+(im.gabimi?' · <span style="color:#e5484d;">'+trEsc(im.gabimi)+'</span>':'')+'</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">'+
trKub(trNr(im.total),'gjithsej te studimi')+trKub(trNr(im.studiuar),'të studiuara')+trKub(trNr(im.biznese),'biznese të vërteta')+
trKub(trNr(im.me_email),'me email')+trKub(trNr(im.gati_b2b),'B2B gati për Dërgimet')+'</div>';
}
h+='<div class="small" style="margin:0 0 6px;font-weight:600;">Bizneset e fundit të gjetura</div>';
const lista=d.te_fundit||[];
h+=lista.length?'<div style="overflow-x:auto;"><table style="width:100%;font-size:13px;border-collapse:collapse;"><tr>'+['Biznesi','Kategoria','Lloji','Shteti','Email','Regjistruar'].map(x=>'<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #2a313c;color:#8b949e;font-weight:500;">'+x+'</th>').join('')+'</tr>'+
lista.map(x=>'<tr style="border-bottom:1px solid #21262d;vertical-align:top;"><td style="padding:6px 8px;"><b>'+trEsc(x.emri||x.domaini)+'</b><div class="small">'+trEsc(x.domaini)+'</div>'+(x.pershkrimi?'<div class="small" style="max-width:360px;">'+trEsc(x.pershkrimi)+'</div>':'')+'</td><td style="padding:6px 8px;">'+trEsc(x.kategoria||'—')+'</td><td style="padding:6px 8px;">'+trEsc((x.lloji||'—').toUpperCase())+'</td><td style="padding:6px 8px;">'+trEsc(x.shteti||'—')+'</td><td style="padding:6px 8px;">'+trEsc(x.email||'—')+(x.email_ofruesi?'<div class="small">'+trEsc(x.email_ofruesi)+'</div>':'')+'</td><td style="padding:6px 8px;white-space:nowrap;">'+trEsc(x.data_domainit||'—')+'</td></tr>').join('')+'</table></div>'
:'<p class="small">Ende asnjë. Pas klikimit “Nis”, bizneset e para dalin pas ditëve të pritjes ('+kf.pritja+') dhe studimit.</p>';
const lg=d.logjet||[];
if(lg.length) h+='<div class="small" style="margin:14px 0 4px;font-weight:600;">Regjistrat e certifikatave</div>'+lg.map(x=>'<div class="small">'+trEsc(x.emri||x.url)+(x.gabimi?' · <span style="color:#e5484d;">'+trEsc(x.gabimi)+'</span>':' · ✓')+'</div>').join('');
t.innerHTML=h;
}

async function renderMktDergimet(m){
m.innerHTML=
'<h2 class="h">Dërgimet</h2>'+
'<p class="small" style="margin:2px 0 12px;">Zgjidh llogarinë, kategorinë dhe kontaktet, shabllonin, dhe planifiko orarin.</p>'+
'<div style="margin-bottom:18px;"><button class="btn ghost" onclick="mktSinkronizo(this)">Sinkronizo kontaktet (nga biznes-finder)</button>'+
'<span class="small" id="mktSinkStat" style="margin-left:10px;"></span></div>'+

'<label>1. Llogaria dërguese</label>'+
'<div id="mktLlogarite" class="small" style="margin-bottom:16px;">Po ngarkoj…</div>'+

'<label>2. Kategoria</label>'+
'<select id="mktKategoriaSel" style="width:100%;padding:9px;background:#0e1116;border:1px solid var(--line);border-radius:8px;color:var(--txt);margin-bottom:10px;" onchange="mktZgjidhKategori(this.value)">'+
'<option value="">— zgjidh kategorinë —</option>'+
'</select>'+
'<div id="mktKontaktetWrap" style="display:none;margin-bottom:16px;">'+
'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">'+
'<span class="small mut" id="mktKontaktetStat"></span>'+
'<button class="btn ghost" style="padding:4px 10px;font-size:12px;" onclick="mktSelektoTeGjitha()">Selekto/Çselekto të gjitha (sipas filtrit)</button>'+
'</div>'+
'<div id="mktKontaktetFiltri" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;"></div>'+
'<div id="mktKontaktetNdarja" style="margin-bottom:8px;"></div>'+
'<div id="mktKontaktetLista" style="max-height:260px;overflow-y:auto;border:1px solid var(--line);border-radius:8px;padding:8px;"></div>'+
'</div>'+

'<label>3. Shabllon</label>'+
'<select id="mktShabllonSel" style="width:100%;padding:9px;background:#0e1116;border:1px solid var(--line);border-radius:8px;color:var(--txt);margin-bottom:10px;" onchange="mktZgjidhShabllon(this.value)">'+
'<option value="">— zgjidh shabllonin —</option>'+
'<option value="__ri__">+ Krijo shabllon të ri</option>'+
'</select>'+
'<div id="mktShPamje" style="display:none;margin-bottom:16px;"></div>'+
'<div id="mktShabllonRi" style="display:none;margin-bottom:16px;">'+
'<input id="mktShEmri" placeholder="Emri i shabllonit (p.sh. Outreach fillestar)" style="margin-bottom:8px;">'+
'<input id="mktShSubjekti" placeholder="Subjekti" style="margin-bottom:8px;">'+
'<textarea id="mktShHtml" placeholder="Përmbajtja (HTML). Përdor {platforma} për emrin e pastruar (p.sh. Ashbyhq), {emri} për titullin e plotë, {domain} për domain-in e plotë, {name} për emrin e biznesit nga studimi, {category} për 2 kategoritë plotësuese të partnerëve."" style="min-height:120px;margin-bottom:8px;"></textarea>'+
'<button class="btn ghost" onclick="mktRuajShabllon()">Ruaj shabllonin</button>'+
'<span class="small" id="mktShStat" style="margin-left:8px;"></span>'+
'</div>'+

'<label>4. Mënyra e dërgimit</label>'+
'<div style="display:flex;gap:16px;margin-bottom:14px;flex-wrap:wrap;">'+
'<label style="display:flex;align-items:center;gap:6px;font-weight:400;"><input type="radio" name="mktMenyra" value="planifiko" checked onchange="mktNdryshoMenyren(this.value)"> Planifiko (orar)</label>'+
'<label style="display:flex;align-items:center;gap:6px;font-weight:400;"><input type="radio" name="mktMenyra" value="menjehere" onchange="mktNdryshoMenyren(this.value)"> Dërgo menjëherë</label>'+
'<label style="display:flex;align-items:center;gap:6px;font-weight:400;"><input type="radio" name="mktMenyra" value="linqe" onchange="mktNdryshoMenyren(this.value)"> 1-klikim (manualisht, te Gmail)</label>'+
'</div>'+
'<div id="mktSeksionOrari">'+
'<label>Orari</label>'+
'<p class="small" style="margin:4px 0 8px;">Cakto datën dhe sa email atë ditë — oret llogariten vetë, të shpërndara njëtrajtësisht (largësi maksimale mes tyre). Mund t\'i ndryshosh individualisht; nëse ndryshon numrin, të gjitha rillogariten.</p>'+
'<div id="mktDitetLista" style="margin-bottom:8px;"></div>'+
'<button class="btn ghost" onclick="mktShtoDite()">+ Shto ditë</button>'+
'</div>'+

'<div id="mktSeksionPlanifiko" style="margin-top:20px;">'+
'<input id="mktFushataEmri" placeholder="Emër fushate (opsional, vetëm për ta dalluar te Analitika)" style="margin-bottom:10px;">'+
'<button class="primary" onclick="mktPlanifiko(this)">Planifiko dërgimin</button>'+
'<span class="small" id="mktPlanStat" style="margin-left:10px;"></span>'+
'</div>'+

'<div id="mktSeksionMenjehere" style="display:none;margin-top:20px;">'+
'<p class="small" style="margin:0 0 10px;">Dërgon direkt, brenda kësaj kërkese, pa kaluar nëpër orar .</p>'+
'<button class="primary" onclick="mktDergoMenjehere(this)">Dërgo tani</button>'+
'<span class="small" id="mktMenjehereStat" style="margin-left:10px;"></span>'+
'</div>'+

'<div id="mktSeksionLinqe" style="display:none;margin-top:20px;">'+
'<p class="small" style="margin:0 0 10px;">Linqet dergohen si email, te adresa jote — hap email-in, kliko linkun, Gmail hapet i mbushur, ti klikon "Send".</p>'+
'<input id="mktLinqeEmailTek" placeholder="Email-i yt (ku te vijne linqet)" style="margin-bottom:10px;">'+
'<button class="primary" onclick="mktGjeneroLinqe(this)">Dërgo linqet te email-i im</button>'+
'<span class="small" id="mktLinqeStat" style="margin-left:10px;"></span>'+
'</div>';

mktLlogaria=null; mktKategoriaAkt=null; mktKontaktetZgjedhur=new Set(); mktShabllonId=null; mktDitet=[];
mktNgarkoLlogarite(); mktNgarkoKategorite(); mktNgarkoShabllonet(); mktRenderDitet();
}

async function mktNgarkoLlogarite(){
try{
const d=await(await fetch('/api/admin/marketing/llogarite')).json();
const w=$('mktLlogarite');
if(!d.llogarite||!d.llogarite.length){ w.innerHTML='<span style="color:#e5484d;">Asnjë llogari nuk eshte konfiguruar (kontrollo variablat te Railway).</span>'; return; }
w.innerHTML='<div style="display:flex;flex-direction:column;gap:8px;">'+d.llogarite.map((em,i)=>
'<label style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:#0e1116;border:1px solid var(--line);border-radius:8px;font-weight:400;cursor:pointer;">'+
'<input type="radio" name="mktLlog" value="'+em+'" onchange="mktLlogaria=this.value" style="margin:0;width:auto;flex:none;"'+(i===0?' checked':'')+'> '+
'<span>'+em+'</span>'+
'</label>'
).join('')+'</div>';
if(d.llogarite.length) mktLlogaria=d.llogarite[0];
window.__mktNrLlogarive=d.llogarite.length; if($('mktNdA')){ $('mktNdA').value=mktNrAdresave(); mktLlogaritNdarjen(true); }
}catch(e){ $('mktLlogarite').innerHTML='<span style="color:#e5484d;">Gabim gjatë ngarkimit.</span>'; }
}
async function mktSinkronizo(btn){
const stat=$('mktSinkStat');
btn.disabled=true; stat.textContent='Duke sinkronizuar…';
try{
const d=await(await fetch('/api/admin/marketing/sinkronizo',{method:'POST'})).json();
if(d.error){ stat.textContent='Gabim: '+d.error; btn.disabled=false; return; }
stat.textContent=d.importuar+' kontakte te reja u importuan ('+d.dublikate+' ishin tashme te njohura).';
await mktNgarkoKategorite();
}catch(e){ stat.textContent='Gabim: '+e.message; }
btn.disabled=false;
}
async function mktNgarkoKategorite(){
try{
const d=await(await fetch('/api/admin/marketing/kategorite')).json();
const sel=$('mktKategoriaSel');
const PREF='Crustdata: ';
sel.innerHTML='';
const p0=document.createElement('option'); p0.value=''; p0.textContent='— zgjidh kategorinë —'; sel.appendChild(p0);
// Dy seksione ne te njejten liste: Exa (kategorite e vjetra) dhe Crustdata (kategorite qe nisin me "Crustdata: ").
const grupe=[['Exa',[]],['Crustdata',[]]];
(d.kategorite||[]).forEach(function(k){ grupe[String(k.kategoria).indexOf(PREF)===0?1:0][1].push(k); });
grupe.forEach(function(g){
if(!g[1].length) return;
const og=document.createElement('optgroup'); og.label=g[0];
g[1].forEach(function(k){
const o=document.createElement('option'); o.value=k.kategoria;
const emri=g[0]==='Crustdata'?String(k.kategoria).slice(PREF.length):k.kategoria;
o.textContent=emri+' ('+k.paDergu+' pa dërguar / '+k.total+' total)';
og.appendChild(o);
});
sel.appendChild(og);
});
}catch(e){}
}
// Statusi i kontaktit për filtrin: 'derguar' (i dërguar më parë) | 'radhe' (në një fushatë aktive, duke u dërguar) | 'pa' (pa dërguar)
function mktStatusiKontaktit(k){ return k.derguar ? 'derguar' : (k.ne_radhe ? 'radhe' : 'pa'); }
let mktFiltriKontakteve='pa'; // kur hapet tabela: vetëm ata pa dërguar
async function mktZgjidhKategori(kat){
mktKategoriaAkt=kat; mktKontaktetZgjedhur=new Set(); mktFiltriKontakteve='pa'; if($('mktNdN')) $('mktNdN').value='';
if(!kat){ $('mktKontaktetWrap').style.display='none'; return; }
$('mktKontaktetWrap').style.display='block';
$('mktKontaktetLista').innerHTML='<p class="small">Po ngarkoj…</p>'; $('mktKontaktetFiltri').innerHTML='';
try{
const d=await(await fetch('/api/admin/marketing/kontaktet?kategoria='+encodeURIComponent(kat))).json();
window.__mktKontaktetAkt=d.kontaktet||[];
mktVizatoKontaktet();
}catch(e){ $('mktKontaktetLista').innerHTML='<p class="small">Gabim.</p>'; }
}
function mktNdryshoFiltrin(f){ mktFiltriKontakteve=f; mktKontaktetZgjedhur=new Set(); mktVizatoKontaktet(); } // zgjedhja pastrohet, që të mos dërgohen pa dashje kontakte të fshehura
function mktVizatoKontaktet(){
const te=window.__mktKontaktetAkt||[];
const n={ te:te.length, pa:0, radhe:0, derguar:0 }; te.forEach(k=>n[mktStatusiKontaktit(k)]++);
const opsionet=[['pa','Pa dërguar'],['radhe','Duke u dërguar'],['derguar','Të dërguar'],['te','Të gjitha']];
$('mktKontaktetFiltri').innerHTML=opsionet.map(([k,l])=>'<button type="button" onclick="mktNdryshoFiltrin(\''+k+'\')" style="padding:5px 12px;font-size:12px;border-radius:999px;cursor:pointer;border:1px solid '+(mktFiltriKontakteve===k?'#3b6ef0':'var(--line)')+';background:'+(mktFiltriKontakteve===k?'rgba(59,110,240,.18)':'transparent')+';color:var(--txt);">'+l+' ('+n[k]+')</button>').join('');
const lista=mktFiltriKontakteve==='te'?te:te.filter(k=>mktStatusiKontaktit(k)===mktFiltriKontakteve);
$('mktKontaktetStat').textContent=lista.length+' kontakte në këtë filtër · të zgjedhura: '+mktKontaktetZgjedhur.size;
mktVizatoNdarjen();
const etiketa={ radhe:'<span style="margin-left:4px;font-size:11px;background:rgba(210,153,34,.18);padding:2px 7px;border-radius:9px;color:#d29922;">duke u dërguar</span>', derguar:'', pa:'' };
$('mktKontaktetLista').innerHTML=lista.length?lista.map(k=>{ const st=mktStatusiKontaktit(k);
return '<label style="display:flex;align-items:flex-start;gap:10px;padding:8px 4px;font-weight:400;font-size:13px;border-bottom:1px solid #1c2230;cursor:pointer;'+(st!=='pa'?'opacity:.6;':'')+'">'+
'<input type="checkbox" value="'+k.id+'"'+(mktKontaktetZgjedhur.has(k.id)?' checked':'')+' onchange="mktToggleKontakt('+k.id+',this.checked)" style="flex:none;width:16px;height:16px;margin:2px 0 0;accent-color:#3b6ef0;">'+
'<span style="flex:1;line-height:1.4;">'+esc(k.emri||'')+' — '+esc(k.email||'')+(k.derguar_sasi>0?' <span style="margin-left:4px;font-size:11px;background:#2a313c;padding:2px 7px;border-radius:9px;color:#9aa4b2;">['+k.derguar_sasi+']</span>':'')+etiketa[st]+'</span>'+
'</label>'; }).join(''):'<p class="small mut">Asnjë kontakt në këtë filtër.</p>';
}
function mktToggleKontakt(id,checked){ if(checked) mktKontaktetZgjedhur.add(id); else mktKontaktetZgjedhur.delete(id);
const st=$('mktKontaktetStat'); if(st) st.textContent=st.textContent.replace(/të zgjedhura: \d+/,'të zgjedhura: '+mktKontaktetZgjedhur.size); }
// ═══ Ndarja e barabartë e kontakteve pa dërguar sipas llogarive dhe ritmit ditor + selektimi rastësor me numër ═══
function mktRitmi(){ let v=15; try{ v=parseInt(localStorage.getItem('px_mkt_ritmi')||'15',10)||15; }catch(e){} return v; }
function mktNrAdresave(){ let v=0; try{ v=parseInt(localStorage.getItem('px_mkt_adresat')||'0',10)||0; }catch(e){} return v||window.__mktNrLlogarive||1; }
function mktVizatoNdarjen(){
const W=$('mktKontaktetNdarja'); if(!W) return;
const fusha='width:60px;padding:4px 6px;display:inline-block;margin:0 4px;font-weight:600;';
if(!$('mktNdA')){ // kutia ndërtohet një herë; më pas përditësohen vetëm numrat (që të mos humbasë fokusi gjatë shkrimit)
 W.innerHTML='<div style="border:1px solid var(--line);border-radius:8px;padding:10px 12px;font-size:13px;line-height:2;">'+
 '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;">'+
 '<span>Pa dërguar: <b id="mktNdU">0</b></span>'+
 '<span>Adresa dërguese:<input id="mktNdA" type="number" min="1" value="'+mktNrAdresave()+'" style="'+fusha+'" oninput="try{localStorage.setItem(\'px_mkt_adresat\',this.value)}catch(e){};mktLlogaritNdarjen(true)"></span>'+
 '<span>Email në ditë për çdo adresë:<input id="mktNdR" type="number" min="1" value="'+mktRitmi()+'" style="'+fusha+'" oninput="try{localStorage.setItem(\'px_mkt_ritmi\',this.value)}catch(e){};mktLlogaritNdarjen(true)"></span>'+
 '</div>'+
 '<div id="mktNdRez" style="margin-top:4px;"></div>'+
 '<div style="margin-top:4px;">Selekto rastësisht <input id="mktNdN" type="number" min="1" placeholder="numri" style="'+fusha+'width:80px;"> nga të pazgjedhurat në filtrin aktual '+
 '<button type="button" class="btn ghost" style="padding:4px 10px;font-size:12px;" onclick="mktSelektoRastesisht()">Selekto</button> '+
 '<span class="small" id="mktNdMsg"></span></div></div>';
}
mktLlogaritNdarjen(false);
}
// U = pa dërguar (në kategori); A = adresa dërguese; R = email në ditë për adresë.
// Ditë të plota për çdo adresë = floor(U / (A × R)); për çdo adresë selektohen ditë × R; tepricat që s'mbushin 15 (R) për të gjitha adresat mbeten jashtë.
function mktLlogaritNdarjen(ngaPerdoruesi){
const te=window.__mktKontaktetAkt||[];
const U=te.filter(k=>mktStatusiKontaktit(k)==='pa').length;
const A=Math.max(1,parseInt($('mktNdA').value,10)||1), R=Math.max(1,parseInt($('mktNdR').value,10)||15);
const dite=Math.floor(U/(A*R)), X=dite*R, mbetje=U-A*X;
$('mktNdU').textContent=U;
$('mktNdRez').innerHTML=dite>0
 ? '→ Për <b>secilën</b> nga '+A+' adresat: selekto <b style="color:#3fb950;font-size:15px;">'+X+'</b> kontakte = <b>'+dite+' ditë</b> × '+R+' në ditë. '+
   '<span class="mut">Gjithsej '+(A*X)+' ('+A+' × '+X+') · mbeten <b>'+mbetje+'</b> jashtë (s’mbushin '+R+' për çdo adresë).</span>'
 : '<span style="color:#d29922;">→ S’mjaftojnë për një ditë të plotë: duhen të paktën '+(A*R)+' ('+A+' adresa × '+R+'), ke '+U+'.</span>';
const N=$('mktNdN'); if(N&&(ngaPerdoruesi||!N.value)) N.value=X||'';
}
function mktSelektoRastesisht(){
const n=parseInt(($('mktNdN')||{}).value,10), msg=$('mktNdMsg');
if(!(n>0)){ msg.style.color='#e5484d'; msg.textContent='Shkruaj një numër.'; return; }
const kutit=[...$('mktKontaktetLista').querySelectorAll('input[type=checkbox]:not(:disabled)')].filter(k=>!k.checked);
for(let i=kutit.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [kutit[i],kutit[j]]=[kutit[j],kutit[i]]; } // përzierje e rastësishme
const zgjedh=kutit.slice(0,n);
zgjedh.forEach(k=>{ k.checked=true; mktToggleKontakt(parseInt(k.value),true); });
msg.style.color=zgjedh.length<n?'#d29922':'#3fb950';
msg.textContent=zgjedh.length<n?'U zgjodhën vetëm '+zgjedh.length+' (aq kishte të pazgjedhura).':'✓ U zgjodhën '+zgjedh.length+'.';
}
// Selekton / çselekton vetëm kontaktet që shfaqen në filtrin aktual
function mktSelektoTeGjitha(){
const kutit=[...$('mktKontaktetLista').querySelectorAll('input[type=checkbox]:not(:disabled)')];
const teGjithaZgjedhur = kutit.length>0 && kutit.every(k=>k.checked);
kutit.forEach(k=>{ k.checked=!teGjithaZgjedhur; mktToggleKontakt(parseInt(k.value), !teGjithaZgjedhur); });
}
async function mktNgarkoShabllonet(){
try{
const d=await(await fetch('/api/admin/marketing/shabllonet')).json();
const sel=$('mktShabllonSel');
sel.innerHTML='<option value="">— zgjidh shabllonin —</option>'+
(d.shabllonet||[]).map(s=>'<option value="'+s.id+'">'+s.emri+'</option>').join('')+
'<option value="__ri__">+ Krijo shabllon të ri</option>';
}catch(e){}
}
function mktZgjidhShabllon(v){
if(v==='__ri__'){ $('mktShabllonRi').style.display='block'; mktShabllonId=null; return; }
$('mktShabllonRi').style.display='none'; mktShabllonId=v?parseInt(v):null;
mktPamjeShabllonit();
}
// Pamja paraprake: emaili ashtu si i shkon marresit (kontakti i pare i zgjedhur, ose nje shembull)
async function mktPamjeShabllonit(){
const k=$('mktShPamje'); if(!k) return;
if(!mktShabllonId){ k.style.display='none'; k.innerHTML=''; return; }
k.style.display='block'; k.innerHTML='<p class="small">Po ngarkoj pamjen…</p>';
try{
const kid=(typeof mktKontaktetZgjedhur!=='undefined' && mktKontaktetZgjedhur.size) ? Array.from(mktKontaktetZgjedhur)[0] : '';
const d=await(await fetch('/api/admin/marketing/shabllonet/'+mktShabllonId+'/pamje'+(kid?'?kontakt_id='+kid:''))).json();
if(d.error){ k.innerHTML='<p class="small">Gabim: '+esc(d.error)+'</p>'; return; }
k.innerHTML='<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">'+
'<span class="small">Pamja për <b>'+esc(d.email)+'</b> · kategoria: <b>'+esc(d.kategoria||'—')+'</b> → {category}: <b>'+esc(d.category)+'</b></span>'+
'<button class="btn ghost" style="padding:4px 10px;font-size:12px;" onclick="mktPamjeShabllonit()">Rifresko</button></div>'+
'<div class="small" style="margin-bottom:6px;">Subjekti: <b>'+esc(d.subjekti)+'</b></div>'+
'<iframe id="mktShIframe" style="width:100%;height:560px;border:1px solid var(--line);border-radius:8px;background:#eef0f3;"></iframe>';
$('mktShIframe').srcdoc='<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;">'+d.html+'</body></html>';
}catch(e){ k.innerHTML='<p class="small">Gabim: '+esc(e.message)+'</p>'; }
}
async function mktRuajShabllon(){
const emri=$('mktShEmri').value.trim(), subjekti=$('mktShSubjekti').value.trim(), html=$('mktShHtml').value.trim();
const stat=$('mktShStat');
if(!emri||!subjekti||!html){ stat.textContent='Plotëso të gjitha fushat.'; return; }
stat.textContent='Duke ruajtur…';
try{
const d=await(await fetch('/api/admin/marketing/shabllonet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({emri,subjekti,html})})).json();
if(d.error){ stat.textContent='Gabim: '+d.error; return; }
stat.textContent='U ruajt.'; mktShabllonId=d.id;
await mktNgarkoShabllonet(); $('mktShabllonSel').value=String(d.id); $('mktShabllonRi').style.display='none';
}catch(e){ stat.textContent='Gabim: '+e.message; }
}
// Llogarit "sasia" ore, te shperndara NJETRAJTESISHT (largesi maksimale, jo rastesisht) —
// brenda dites, duke filluar nga "minutaFillimit" (0=mesnate; minuta aktuale nese eshte sot).
function mktLlogaritOretENjetrajteshme(sasia, minutaFillimit){
if(sasia<1) return [];
const minutaGjithsej=(24*60)-minutaFillimit;
if(minutaGjithsej<=0) return [];
const gjeresiaBrezit=minutaGjithsej/sasia;
const oret=[];
for(let i=0;i<sasia;i++){
const minutaEPozicionit=minutaFillimit+(i+0.5)*gjeresiaBrezit; // qendra e brezit = largesi maksimale nga fqinjet
const h=Math.floor(minutaEPozicionit/60)%24;
const m=Math.floor(minutaEPozicionit%60);
oret.push(String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'));
}
return oret;
}
function mktEshteSot(data){
const d=new Date();
const sot=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
return data===sot;
}
function mktMinutatAktuale(){
const d=new Date();
return d.getHours()*60+d.getMinutes();
}
function mktRillogaritDiten(i){
const dite=mktDitet[i];
const minutaFillimit=mktEshteSot(dite.data)?mktMinutatAktuale():0;
dite.oret=mktLlogaritOretENjetrajteshme(dite.oret.length,minutaFillimit);
mktRenderDitet();
}
function mktNdryshoNumrin(i,riNumer){
const dite=mktDitet[i];
const numer=Math.max(1,parseInt(riNumer)||1);
const minutaFillimit=mktEshteSot(dite.data)?mktMinutatAktuale():0;
dite.oret=mktLlogaritOretENjetrajteshme(numer,minutaFillimit);
mktRenderDitet();
}
function mktNdryshoOreIndividuale(i,j,riOra){
mktDitet[i].oret[j]=riOra;
}
function mktShtoDite(){
const d=new Date();
const sot=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const minutaFillimit=mktMinutatAktuale();
mktDitet.push({ data: sot, oret: mktLlogaritOretENjetrajteshme(3,minutaFillimit) });
mktRenderDitet();
}
function mktHiqDite(i){ mktDitet.splice(i,1); mktRenderDitet(); }
function mktRenderDitet(){
$('mktDitetLista').innerHTML=mktDitet.map((dite,i)=>
'<div style="border:1px solid var(--line);border-radius:8px;padding:12px;margin-bottom:10px;">'+
'<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;">'+
'<input type="date" value="'+dite.data+'" onchange="mktDitet['+i+'].data=this.value; mktRillogaritDiten('+i+');" style="flex:1;margin:0;">'+
'<input type="number" min="1" value="'+dite.oret.length+'" onchange="mktNdryshoNumrin('+i+',this.value)" placeholder="Numri" style="width:90px;margin:0;">'+
'<button class="btn ghost" style="padding:6px 10px;" onclick="mktHiqDite('+i+')">✕</button>'+
'</div>'+
'<div style="display:flex;flex-wrap:wrap;gap:6px;">'+
dite.oret.map((ora,j)=>
'<input type="time" value="'+ora+'" onchange="mktNdryshoOreIndividuale('+i+','+j+',this.value)" style="width:100px;margin:0;">'
).join('')+
'</div>'+
'</div>'
).join('');
}

function mktNdryshoMenyren(menyra){
$('mktSeksionOrari').style.display = menyra==='planifiko' ? 'block' : 'none';
$('mktSeksionPlanifiko').style.display = menyra==='planifiko' ? 'block' : 'none';
$('mktSeksionMenjehere').style.display = menyra==='menjehere' ? 'block' : 'none';
$('mktSeksionLinqe').style.display = menyra==='linqe' ? 'block' : 'none';
}
async function mktGjeneroLinqe(btn){
const stat=$('mktLinqeStat');
const emailTek=$('mktLinqeEmailTek').value.trim();
if(!mktShabllonId){ stat.textContent='Zgjidh ose krijo një shabllon.'; return; }
if(!mktKontaktetZgjedhur.size){ stat.textContent='Zgjidh të paktën 1 kontakt.'; return; }
if(!emailTek){ stat.textContent='Shkruaj email-in tënd.'; return; }
btn.disabled=true; stat.textContent='Duke dërguar…';
try{
const d=await(await fetch('/api/admin/marketing/linqet-gmail',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({ llogaria: mktLlogaria, shabllon_id: mktShabllonId, kontakt_ids: Array.from(mktKontaktetZgjedhur), email_tek: emailTek })})).json();
if(d.error){ stat.textContent='Gabim: '+d.error; btn.disabled=false; return; }
stat.textContent=d.sasia+' link u dërguan te '+d.dergu_tek+'. Kontrollo email-in.';
btn.disabled=false;
}catch(e){ stat.textContent='Gabim: '+e.message; btn.disabled=false; }
}
async function mktDergoMenjehere(btn){
const stat=$('mktMenjehereStat');
if(!mktLlogaria){ stat.textContent='Zgjidh një llogari dërguesi.'; return; }
if(!mktShabllonId){ stat.textContent='Zgjidh ose krijo një shabllon.'; return; }
if(!mktKontaktetZgjedhur.size){ stat.textContent='Zgjidh të paktën 1 kontakt.'; return; }
btn.disabled=true; stat.textContent='Duke dërguar…';
try{
const d=await(await fetch('/api/admin/marketing/dergo-menjehere',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({ llogaria: mktLlogaria, shabllon_id: mktShabllonId, kontakt_ids: Array.from(mktKontaktetZgjedhur) })})).json();
if(d.error){ stat.textContent='Gabim: '+d.error; btn.disabled=false; return; }
stat.textContent=d.dergu+' u dërguan, '+d.deshtuar+' dështuan.';
setTimeout(()=>renderMktDergimet($('mktMain')), 1500);
}catch(e){ stat.textContent='Gabim: '+e.message; btn.disabled=false; }
}
async function mktPlanifiko(btn){
const stat=$('mktPlanStat');
if(!mktLlogaria){ stat.textContent='Zgjidh një llogari dërguesi.'; return; }
if(!mktShabllonId){ stat.textContent='Zgjidh ose krijo një shabllon.'; return; }
if(!mktKontaktetZgjedhur.size){ stat.textContent='Zgjidh të paktën 1 kontakt.'; return; }
if(!mktDitet.length){ stat.textContent='Shto të paktën 1 ditë.'; return; }
// Shpaketo strukturen e grupuar (dite -> shume ore) ne liste te thjeshte slot-esh, 1 per ore individuale.
const slotsFinal=[];
mktDitet.forEach(dite=>{ dite.oret.forEach(ora=>{ slotsFinal.push({ data: dite.data, ora: ora, sasia: 1 }); }); });
btn.disabled=true; stat.textContent='Duke planifikuar…';
try{
const d=await(await fetch('/api/admin/marketing/fushata',{method:'POST',headers:{'Content-Type':'application/json'},
body:JSON.stringify({
emri: $('mktFushataEmri').value.trim(),
llogaria: mktLlogaria, shabllon_id: mktShabllonId,
kontakt_ids: Array.from(mktKontaktetZgjedhur), slots: slotsFinal
})})).json();
if(d.error){ stat.textContent='Gabim: '+d.error; btn.disabled=false; return; }
stat.textContent='U planifikua! Do të dërgohet automatikisht sipas orarit.';
setTimeout(()=>renderMktDergimet($('mktMain')), 1500);
}catch(e){ stat.textContent='Gabim: '+e.message; btn.disabled=false; }
}

// MKT-EMAILET (fillim) — menuja "Email-et": lista e email-eve te dergura me filtra (te dhenat vijne nga tabela marketing_dergimet)
const MKT_EM_FILTRAT = [
['te-gjitha','Të gjitha','te_gjitha'],
['pa-shkuar','Pa shkuar','pa_shkuar'],
['pa-hapur','Shkuar, pa u hapur','pa_hapur'],
['hapur','Hapur','hapur'],
['klikuar','Klikuar','klikuar'],
['hapur-reale','Hapur nga njeri (e mundshme)','hapur_reale'],
['klikuar-verifikuar','Klikuar nga njeri (i verifikuar)','klikuar_verifikuar']
];
let curMktEmFiltri='te-gjitha';
function renderMktEmailet(m){
m.innerHTML='<h2 class="h">Email-et</h2>'+
'<p class="small" style="margin:2px 0 14px;">Çdo email i dërguar nga Marketingu, më të rejat të parat. “Shkuar” do të thotë që serveri i Gmail e pranoi, jo që arriti te inbox. Nuk mund të dihet nëse përfundoi te spam ose te “All Mail”.</p>'+
'<div id="mktEmFiltra" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px;"></div>'+
'<div id="mktEmKoha" class="small" style="margin-bottom:8px;"></div>'+
'<div id="mktEmInfo" class="small" style="margin-bottom:10px;"></div>'+
'<div id="mktEmTest"></div>'+
'<div id="mktEmFushatat"></div>'+
'<div id="mktEmLista"><p class="small">Po ngarkoj…</p></div>';
mktEmailetNgarko();
}
function mktEmCel(tekst,stil,titull){
const s=document.createElement('span'); s.textContent=tekst;
if(stil) s.style.cssText=stil;
if(titull) s.title=titull;
return s;
}
function mktEmKoha(tekst,gabim){
const e=$('mktEmKoha'); if(!e) return;
e.textContent=tekst; e.style.color=gabim?'#e5484d':'#8b949e';
}
function mktEmGabimTekst(status,d){
const msg=(d&&d.error)?String(d.error):'';
if(status===404||msg==='Not found') return 'Serveri nuk e njeh këtë faqe (404): skedari i ri marketing-email.js nuk është te Imyr1 (në rrënjë, pranë server.js), ose Railway nuk e ka ri-deployuar ende.';
if(status===401) return 'Seanca e adminit ka skaduar. Rifresko faqen dhe hyr përsëri.';
return 'Gabim nga serveri'+(status?' ('+status+')':'')+(msg?': '+msg:'.');
}
async function mktEmailetNgarko(btn){
const lista=$('mktEmLista'); if(!lista) return;
const tekstiVjeter=btn?btn.textContent:'';
if(btn){ btn.disabled=true; btn.textContent='Duke rifreskuar…'; }
try{
const r=await fetch('/api/admin/marketing/emailet?filtri='+encodeURIComponent(curMktEmFiltri)+'&limit=200&_='+Date.now(),{cache:'no-store'});
let d=null; try{ d=await r.json(); }catch(e){ d=null; }
if(!r.ok||!d||d.error){
lista.innerHTML=''; lista.appendChild(mktEmCel(mktEmGabimTekst(r.status,d),'font-size:13px;color:#e5484d;line-height:1.5;'));
mktEmKoha('Rifreskimi dështoi në '+new Date().toLocaleTimeString()+'.',true);
return;
}
mktEmailetShfaq(d);
mktEmFushatatNgarko();
mktEmKoha('Rifreskuar në '+new Date().toLocaleTimeString()+' · '+((d.rows||[]).length)+' rreshta.');
}catch(e){
lista.innerHTML=''; lista.appendChild(mktEmCel('Gabim rrjeti: '+e.message,'font-size:13px;color:#e5484d;'));
mktEmKoha('Rifreskimi dështoi në '+new Date().toLocaleTimeString()+'.',true);
}finally{ if(btn){ btn.disabled=false; btn.textContent=tekstiVjeter; } }
}
// Kolonat "Hapur" / "Klikuar": NUMRI i herave (+1 per cdo hapje / klikim te regjistruar), jo Po/Jo.
// kishteGjurmim = a kishte piksel / lidhje te gjurmuar KUR u dergua email-i (jo a eshte gjurmimi i ndezur tani): pa gjurmim del "—" (s'mund te dihet), me gjurmim dhe pa asnje hapje del 0.
function mktEmNumri(x,kohaFusha,nrFusha,kishteGjurmim){
const s=document.createElement('span');
if(x.statusi!=='derguar'){ s.textContent='—'; return s; }
let n=parseInt(x[nrFusha],10)||0;
if(!n && x[kohaFusha]) n=1; // p.sh. u klikua linku por pikseli s'u ngarkua: hapur te pakten 1 here
if(n>0){
const b=document.createElement('b'); b.textContent=String(n); b.style.cssText='color:#3fb950;font-size:15px;'; s.appendChild(b);
if(x[kohaFusha]){ const t=document.createElement('div'); t.className='small'; t.textContent='e para: '+new Date(x[kohaFusha]).toLocaleString('sq-AL'); s.appendChild(t); }
return s;
}
s.style.cssText='color:#8b949e;';
if(!kishteGjurmim){ s.textContent='—'; s.title='Ky email u dërgua pa gjurmim, prandaj nuk mund të dihet'; return s; }
s.textContent='0';
return s;
}
// Fushatat aktive (me email-e ne pritje) + butoni "Ndalo": email-et ne pritje nuk dergohen me; te derguarat mbeten ne regjister.
async function mktEmFushatatNgarko(){
const box=$('mktEmFushatat'); if(!box) return;
try{
const r=await fetch('/api/admin/marketing/fushatat-aktive?_='+Date.now(),{cache:'no-store'});
let d=null; try{ d=await r.json(); }catch(e){ d=null; }
box.innerHTML='';
if(!r.ok||!d||d.error){ box.appendChild(mktEmCel(mktEmGabimTekst(r.status,d),'display:block;font-size:12.5px;color:#e5484d;margin-bottom:10px;')); return; }
const fl=d.fushatat||[]; if(!fl.length) return;
const k=document.createElement('div'); k.style.cssText='margin:0 0 12px;padding:10px 12px;border:1px solid #2a313c;border-radius:8px;';
k.appendChild(mktEmCel('Fushatat aktive','display:block;font-size:13px;font-weight:600;margin-bottom:4px;'));
fl.forEach(f=>{
const rr=document.createElement('div'); rr.style.cssText='display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:6px 0;border-top:1px solid #21262d;';
const emri=f.emri||('Fushata #'+f.id);
const info=document.createElement('div'); info.style.cssText='flex:1;min-width:200px;font-size:12.5px;line-height:1.5;';
info.appendChild(mktEmCel(emri,'font-weight:600;'));
info.appendChild(mktEmCel(' · '+((f.kategorite||[]).join(', ')||'—')+' · '+(f.llogaria||''),''));
info.appendChild(mktEmCel(f.ne_pritje+' në pritje · '+f.derguar+' të dërguar','display:block;color:#8b949e;'));
const b=document.createElement('button'); b.type='button'; b.textContent='Ndalo';
b.style.cssText='background:#da3633;color:#fff;border:0;border-radius:6px;padding:6px 12px;font-size:12.5px;cursor:pointer;';
b.onclick=async()=>{
if(b.dataset.konfirmo!=='1'){ b.dataset.konfirmo='1'; b.textContent='Kliko sërish për të ndalur'; setTimeout(()=>{ if(b.isConnected&&b.dataset.konfirmo==='1'){ b.dataset.konfirmo=''; b.textContent='Ndalo'; } },4000); return; }
b.disabled=true; b.textContent='Duke ndalur…';
try{
const x=await fetch('/api/admin/marketing/fushata/'+f.id+'/ndalo',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
let y=null; try{ y=await x.json(); }catch(e){ y=null; }
if(!x.ok||!y||!y.ok) throw new Error((y&&y.error)||('HTTP '+x.status));
mktEmailetNgarko();
}catch(e){ b.disabled=false; b.dataset.konfirmo=''; b.textContent='Ndalo'; info.appendChild(mktEmCel('Nuk u ndal: '+e.message,'display:block;color:#e5484d;')); }
};
rr.appendChild(info); rr.appendChild(b); k.appendChild(rr);
});
box.appendChild(k);
}catch(e){ box.innerHTML=''; box.appendChild(mktEmCel('Gabim rrjeti: '+e.message,'display:block;font-size:12.5px;color:#e5484d;margin-bottom:10px;')); }
}
async function mktEmTestoGjurmimin(btn){
const box=$('mktEmTest'); if(!box) return;
const tekstiVjeter=btn.textContent; btn.disabled=true; btn.textContent='Duke testuar…';
box.innerHTML='';
try{
const r=await fetch('/api/admin/marketing/test-gjurmimin',{method:'POST',cache:'no-store'});
let d=null; try{ d=await r.json(); }catch(e){ d=null; }
if(!r.ok||!d||!d.hapat){ box.appendChild(mktEmCel(mktEmGabimTekst(r.status,d),'font-size:13px;color:#e5484d;line-height:1.5;')); return; }
const kuti=document.createElement('div'); kuti.style.cssText='border:1px solid #2a313c;border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:13px;line-height:1.7;';
d.hapat.forEach(h=>{ const p=document.createElement('div'); p.appendChild(mktEmCel((h.ok?'✓ ':'✗ ')+h.emri+' — '+h.detaje,'color:'+(h.ok?'#3fb950':'#e5484d')+';')); kuti.appendChild(p); });
const fund=document.createElement('div'); fund.style.cssText='margin-top:6px;font-weight:600;';
fund.textContent=d.ok?'Gjurmimi punon plotësisht. Nëse një email del “Jo” te Hapur, shkaku është te marrësi (imazhet e bllokuara, ose emaili është në Spam).':'Gjurmimi ka problem — shih rreshtat me ✗ më sipër.';
kuti.appendChild(fund); box.appendChild(kuti);
}catch(e){ box.appendChild(mktEmCel('Gabim rrjeti: '+e.message,'font-size:13px;color:#e5484d;')); }
finally{ btn.disabled=false; btn.textContent=tekstiVjeter; }
}
function mktEmailetShfaq(d){
const filtra=$('mktEmFiltra'); if(!filtra) return; filtra.innerHTML='';
MKT_EM_FILTRAT.forEach(f=>{
const b=document.createElement('button');
b.className='subnav'+(f[0]===curMktEmFiltri?' active':'');
b.style.cssText='display:inline-block;width:auto;border:1px solid #2a313c;';
b.textContent=f[1]+' ('+((d.numrat||{})[f[2]]||0)+')';
b.onclick=()=>{ curMktEmFiltri=f[0]; mktEmailetNgarko(); };
filtra.appendChild(b);
});
const rf=document.createElement('button'); rf.className='subnav'; rf.style.cssText='display:inline-block;width:auto;border:1px solid #2a313c;';
rf.textContent='Rifresko'; rf.onclick=()=>mktEmailetNgarko(rf); filtra.appendChild(rf);
const tb=document.createElement('button'); tb.className='subnav'; tb.style.cssText='display:inline-block;width:auto;border:1px solid #2a313c;';
tb.textContent='Testo gjurmimin'; tb.onclick=()=>mktEmTestoGjurmimin(tb); filtra.appendChild(tb);
const g=d.gjurmim||{};
$('mktEmInfo').textContent=
'Gjurmimi: hapjet '+(g.hapje?'NDEZUR':'FIKUR')+', klikimet '+(g.klikime?'NDEZUR':'FIKUR')+'. '+
(g.hapje?'Hapjet mund të jenë të pasakta (Apple Mail dhe filtrat e sigurisë i hapin vetë imazhet; te Spam Gmail nuk i ngarkon imazhet). ':'')+
((!g.hapje||!g.klikime)?'Për ta ndezur: Railway (projekti Imyr1) → Variables → fshi MKT_GJURMIM_HAPJE / MKT_GJURMIM_KLIKIME ose vendose në 1. ':'')+
'Numri te “Hapur (herë)” dhe “Klikuar (herë)” rritet +1 çdo herë që regjistrohet një hapje ose klikim (vetëm për email-et e dërguara kur gjurmimi ishte i ndezur).';
const lista=$('mktEmLista'); lista.innerHTML='';
const rreshta=d.rows||[];
if(!rreshta.length){ lista.appendChild(mktEmCel('Asnjë email në këtë filtër.','font-size:13px;color:#8b949e;')); return; }
const wrap=document.createElement('div'); wrap.className='njTblWrap'; wrap.style.overflowX='auto';
const brenda=document.createElement('div'); brenda.style.minWidth='1000px'; wrap.appendChild(brenda);
const kok=document.createElement('div'); kok.className='mktGridEm mktHead';
['Kur','Kontakti','Kategoria','Shablloni','Llogaria','Statusi','Hapur (herë)','Klikuar (herë)'].forEach(t=>kok.appendChild(mktEmCel(t)));
brenda.appendChild(kok);
rreshta.forEach(x=>{
const r=document.createElement('div'); r.className='mktGridEm';
r.appendChild(mktEmCel(x.derguar_at?new Date(x.derguar_at).toLocaleString('sq-AL'):'—'));
const kont=document.createElement('span'); kont.appendChild(mktEmCel(x.email||'','font-weight:600;'));
const dom=document.createElement('div'); dom.className='small'; dom.textContent=x.domain||''; kont.appendChild(dom); r.appendChild(kont);
r.appendChild(mktEmCel(x.kategoria||'—'));
r.appendChild(mktEmCel(x.shabllon_emri||'—','',x.subjekti||''));
r.appendChild(mktEmCel(x.llogaria||'—'));
const st=x.statusi==='derguar'?['Shkuar','color:#3fb950;','']:x.statusi==='deshtoi'?['Dështoi','color:#e5484d;',x.gabimi||'']:['Në pritje','color:#d29922;',''];
r.appendChild(mktEmCel(st[0],st[1]+'font-weight:600;',st[2]));
const cH=mktEmNumri(x,'hapur_at','hapje',x.me_piksel);
if(x.statusi==='derguar' && (parseInt(x.hapje,10)||0)>0){
  const dd=document.createElement('div'); dd.className='small'; dd.style.marginTop='3px';
  dd.innerHTML=(x.hapje_reale>0?'<span style="color:#3fb950;">👤 njeri (e mundshme)</span>':'<span style="color:#8b949e;">👤 asnjë e besueshme</span>')+
    (x.hapje_robot?' · <span style="color:#e5484d;">🤖 '+x.hapje_robot+'</span>':'')+(x.hapje_apple?' · <span style="color:#d29922;">Apple '+x.hapje_apple+'</span>':'');
  cH.appendChild(dd);
}
r.appendChild(cH);
const cK=mktEmNumri(x,'klikuar_at','klikime',x.me_lidhje);
if(x.statusi==='derguar' && ((parseInt(x.klikime,10)||0)>0 || x.kurth || x.klikime_robot>0)){
  const dk=document.createElement('div'); dk.className='small'; dk.style.marginTop='3px';
  dk.innerHTML=(x.klikuar_verif_at?'<span style="color:#3fb950;font-weight:600;">✓ njeri i verifikuar</span>':'<span style="color:#d29922;">i paverifikuar</span>')+
    (x.klikime_robot?' · <span style="color:#e5484d;">🤖 '+x.klikime_robot+(x.kurth?' (kurth)':'')+'</span>':'');
  cK.appendChild(dk);
}
r.appendChild(cK);
brenda.appendChild(r);
});
lista.appendChild(wrap);
}
// MKT-EMAILET (fund)

// MKT-ANALITIKA (fillim) — fushatat (ato AKTIVE kane butonin "Ndrysho orarin") dhe regjistri i dergimeve (me shabllonin)
let mktOrariId=null, mktOrari=null, mktOrariDataRe='', mktOrariMesazh='';
function mktOrariDitaPas(dt){ const t=new Date(dt+'T12:00:00Z'); t.setUTCDate(t.getUTCDate()+1); return t.toISOString().slice(0,10); }
function mktOrariPergatit(d){ d.rreshta=(d.slots||[]).filter(s=>s.perdorur<s.sasia).map(s=>({id:s.id,data:s.data,ora:s.ora,sasia:s.sasia,perdorur:s.perdorur})); return d; }
function mktOrariRenditi(){ mktOrari.rreshta.sort((a,b)=>{ const x=a.data+' '+a.ora, y=b.data+' '+b.ora; return x<y?-1:(x>y?1:0); }); }
function mktKontakte(n){ return n+(n===1?' kontakt':' kontakte'); }
// Burimi sipas kategorise: ato qe nisin me "Crustdata: " vijne nga Crustdata, te tjerat (te vjetrat) nga Exa — njesoj si te zgjedhja e kategorise te "Dërgimet".
function mktKategoriaHtml(kat){
if(!kat) return '—';
const s=String(kat), pref='Crustdata: ', cd=s.indexOf(pref)===0;
return esc(cd?s.slice(pref.length):s)+'<div class="small" style="color:'+(cd?'#7aa2ff':'#b794f6')+';">'+(cd?'Crustdata':'Exa')+'</div>';
}
function mktOrariKuti(ngjyra,html){ return '<div style="border-left:3px solid '+ngjyra+';padding:6px 10px;margin-bottom:10px;font-size:13px;">'+html+'</div>'; }
function mktOrariNota(r,tani){
if(!r.data||!r.ora) return '<span style="color:#d29922;">plotëso datën dhe orën</span>';
const pj=[];
if(r.sasia>1) pj.push('× '+r.sasia+' email'+(r.perdorur?' ('+r.perdorur+' të dërguara)':''));
if((r.data+' '+r.ora)<=tani) pj.push('<span style="color:#d29922;">ora ka kaluar — dërgohet brenda 1 minute</span>');
return pj.join(' · ');
}
function mktOrariMsg(txt,gabim){ const e=$('mktOrariMsg'); if(e){ e.textContent=txt||''; e.style.color=gabim?'#e5484d':''; } }
function mktOrariRender(){
const d=mktOrari, ed=$('mktEd'+mktOrariId); if(!d||!ed) return;
const k=d.kontakte, f=d.fushata, tani=d.tani.data+' '+d.tani.ora;
const vende=d.rreshta.reduce((a,r)=>a+Math.max(0,(parseInt(r.sasia,10)||1)-(r.perdorur||0)),0);
const mungon=Math.max(0,k.mbeten-vende);
const perdorura=(d.slots||[]).filter(s=>s.perdorur>=s.sasia).length;
let h='<div style="padding:14px 16px;background:#0e1116;border-bottom:1px solid #1c2230;">';
h+='<div class="small" style="margin-bottom:10px;">Kontakte: <b>'+k.gjithsej+'</b> gjithsej · <b>'+k.derguar+'</b> të dërguar · <b>'+k.mbeten+'</b> mbeten'+(k.cregjistruar>0?' · '+k.cregjistruar+' çregjistruar (nuk dërgohen)':'')+' · vende në orar: <b>'+vende+'</b></div>';
if(!f.llogaria_ok) h+=mktOrariKuti('#e5484d','Llogaria <b>'+esc(f.llogaria)+'</b> nuk është e konfiguruar në Railway — asnjë email nuk dërgohet nga kjo fushatë.');
if(!f.shabllon_ok) h+=mktOrariKuti('#e5484d','Shablloni i kësaj fushate nuk ekziston më — asnjë email nuk dërgohet.');
if(k.mbeten===0) h+=mktOrariKuti('#8b949e','Nuk ka kontakte për t\'u dërguar — fushata mbyllet vetë brenda një minute.');
else if(mungon>0) h+=mktOrariKuti('#d29922','⚠ '+(mungon===1?'Mungon <b>1</b> vend':'Mungojnë <b>'+mungon+'</b> vende')+': ka '+mktKontakte(k.mbeten)+' pa u dërguar, por orari ka vetëm '+vende+(vende===1?' vend':' vende')+'. Shto orë më poshtë që fushata të përfundojë.');
else h+=mktOrariKuti('#3fb950','✓ Orari mjafton për të gjithë kontaktet që mbeten.');
if(perdorura) h+='<div class="small" style="margin-bottom:8px;">'+perdorura+' orë të përdorura tashmë (u dërguan) — nuk ndryshohen.</div>';
h+='<div class="small" style="margin-bottom:6px;">Orari që mbetet (data dhe ora e çdo email-i):</div>';
if(!d.rreshta.length) h+='<div class="small" style="margin-bottom:8px;">Asnjë orë e hapur në orar.</div>';
d.rreshta.forEach((r,i)=>{
h+='<div style="display:flex;gap:8px;align-items:center;margin-bottom:6px;flex-wrap:wrap;">'+
'<input type="date" value="'+esc(r.data)+'" onchange="mktOrariNdrysho('+i+',\'data\',this.value)" style="width:160px;margin:0;">'+
'<input type="time" value="'+esc(r.ora)+'" onchange="mktOrariNdrysho('+i+',\'ora\',this.value)" style="width:120px;margin:0;">'+
'<button class="btn ghost" style="padding:6px 10px;" title="Hiq këtë orë" onclick="mktOrariHiq('+i+')">✕</button>'+
'<span id="mktOrN'+i+'" class="small">'+mktOrariNota(r,tani)+'</span></div>';
});
h+='<div style="margin-top:12px;padding-top:12px;border-top:1px solid #1c2230;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">'+
'<span class="small">Shto</span><input id="mktOrariNr" type="number" min="1" max="200" value="'+Math.min(Math.max(mungon,1),3)+'" style="width:80px;margin:0;">'+
'<span class="small">email në datën</span><input id="mktOrariDt" type="date" value="'+esc(mktOrariDataRe&&mktOrariDataRe>=d.tani.data?mktOrariDataRe:d.tani.data)+'" style="width:160px;margin:0;">'+
'<button class="btn" style="padding:6px 12px;" onclick="mktOrariShto()">Shto</button></div>'+
'<div class="small" style="margin-top:6px;">Orët shpërndahen njëtrajtësisht gjatë ditës; mund t\'i ndryshosh një nga një.</div>'+
'<div style="margin-top:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">'+
'<button class="btn cta" onclick="mktOrariRuaj(this)">Ruaj orarin</button>'+
'<button class="btn ghost" onclick="mktOrariMbyll()">Mbyll</button>'+
'<span id="mktOrariMsg" class="small"></span></div></div>';
ed.innerHTML=h;
mktOrariMsg(mktOrariMesazh); mktOrariMesazh='';
}
function mktOrariNdrysho(i,fusha,vl){
const r=mktOrari&&mktOrari.rreshta[i]; if(!r) return;
r[fusha]=vl;
const n=$('mktOrN'+i); if(n) n.innerHTML=mktOrariNota(r,mktOrari.tani.data+' '+mktOrari.tani.ora);
}
function mktOrariHiq(i){ if(!mktOrari) return; mktOrari.rreshta.splice(i,1); mktOrariRender(); }
function mktOrariShto(){
const d=mktOrari; if(!d) return;
const nr=Math.max(1,Math.min(200,parseInt($('mktOrariNr').value,10)||1));
const dt=$('mktOrariDt').value;
if(!dt){ mktOrariMsg('Zgjidh datën.',true); return; }
if(dt<d.tani.data){ mktOrariMsg('Kjo datë ka kaluar. Zgjidh sot ose një ditë më vonë.',true); return; }
const oret=mktLlogaritOretENjetrajteshme(nr,dt===d.tani.data?d.tani.minuta:0);
if(!oret.length){ mktOrariMsg('Sot nuk ka më kohë. Zgjidh ditën e nesërme.',true); return; }
oret.forEach(o=>d.rreshta.push({id:null,data:dt,ora:o,sasia:1,perdorur:0}));
mktOrariRenditi();
mktOrariDataRe=mktOrariDitaPas(dt);
mktOrariRender();
mktOrariMsg('U shtuan '+oret.length+' orë — shtyp "Ruaj orarin" që të ruhen.');
}
async function mktOrariRuaj(btn){
const d=mktOrari, id=mktOrariId; if(!d) return;
for(let i=0;i<d.rreshta.length;i++){ const r=d.rreshta[i]; if(!r.data||!r.ora){ mktOrariMsg('Rreshti '+(i+1)+': plotëso datën dhe orën.',true); return; } }
btn.disabled=true; mktOrariMsg('Po ruaj…');
try{
const j=await(await fetch('/api/admin/marketing/fushata/'+id+'/orari',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',
body:JSON.stringify({ slots: d.rreshta.map(r=>({ id:r.id, data:r.data, ora:r.ora, sasia:r.sasia })) })})).json();
if(j.error){ mktOrariMsg('Gabim: '+j.error,true); btn.disabled=false; return; }
await mktAnalFushatat(); // rifreskon tabelen lart (paralajmerimi dhe progresi)
mktOrariId=id; mktOrari=mktOrariPergatit(j); mktOrariMesazh='U ruajt ✓';
const ed=$('mktEd'+id); if(ed){ ed.style.display='block'; mktOrariRender(); }
}catch(e){ mktOrariMsg('Gabim: '+e.message,true); btn.disabled=false; }
}
function mktOrariMbyll(){
if(mktOrariId!=null){ const ed=$('mktEd'+mktOrariId); if(ed){ ed.style.display='none'; ed.innerHTML=''; } }
mktOrariId=null; mktOrari=null; mktOrariDataRe='';
}
async function mktOrariHap(id){
if(mktOrariId===id){ mktOrariMbyll(); return; }
mktOrariMbyll();
mktOrariId=id;
const ed=$('mktEd'+id); if(!ed) return;
ed.style.display='block'; ed.innerHTML='<div class="small" style="padding:14px 16px;background:#0e1116;">Po ngarkoj orarin…</div>';
try{
const d=await(await fetch('/api/admin/marketing/fushata/'+id,{cache:'no-store'})).json();
if(mktOrariId!==id) return; // ndërkohë u hap një tjetër
if(d.error||!d.fushata){ ed.innerHTML='<div class="small" style="padding:14px 16px;background:#0e1116;color:#e5484d;">Gabim: '+esc(d.error||'përgjigje e papritur')+'</div>'; return; }
if(d.fushata.statusi!=='aktiv'){ ed.innerHTML='<div class="small" style="padding:14px 16px;background:#0e1116;">Kjo fushatë ka përfunduar — orari s\'ndryshohet më.</div>'; return; }
mktOrari=mktOrariPergatit(d); mktOrariRender();
}catch(e){ if(mktOrariId===id) ed.innerHTML='<div class="small" style="padding:14px 16px;background:#0e1116;color:#e5484d;">Gabim: '+esc(e.message)+'</div>'; }
}
async function mktAnalFushatat(){
const box=$('mktAnalLista'); if(!box) return;
try{
const d=await(await fetch('/api/admin/marketing/fushatat',{cache:'no-store'})).json();
if(d.error){ box.innerHTML='<p class="small">Gabim: '+esc(d.error)+'</p>'; return; }
const f=d.fushatat||[];
if(!f.length){ box.innerHTML='<p class="small">Ende s\'ka fushata të planifikuara.</p>'; return; }
box.innerHTML='<div class="njTblWrap">'+
'<div class="mktGridFushatat mktHead"><span>Emri</span><span>Llogaria</span><span>Shabllon</span><span>Kategoria</span><span>Progresi</span><span>Statusi</span><span>Orari</span></div>'+
f.map(x=>{
const aktiv=x.statusi==='aktiv';
const pa=(aktiv&&x.mbeten_kontakte>0&&x.vende<x.mbeten_kontakte)?(x.mbeten_kontakte-x.vende):0;
return '<div class="mktGridFushatat"><span>'+esc(x.emri||'(pa emër)')+'</span><span>'+esc(x.llogaria)+'</span><span>'+esc(x.shabllon_emri||'—')+'</span>'+
'<span>'+((x.kategorite&&x.kategorite.length)?x.kategorite.map(mktKategoriaHtml).join(''):'—')+'</span>'+
'<span>'+x.derguar_kontakte+' / '+x.gjithsej_kontakte+(x.cregjistruar_kontakte>0?'<div class="small">'+x.cregjistruar_kontakte+' çregjistruar</div>':'')+'</span>'+
'<span>'+(aktiv?'Aktiv':'Përfunduar')+(pa?'<div class="small" style="color:#d29922;">⚠ pa orar për '+mktKontakte(pa)+'</div>':'')+(aktiv&&x.llogaria_ok===false?'<div class="small" style="color:#e5484d;">⚠ llogaria s\'është e konfiguruar</div>':'')+'</span>'+
'<span>'+(aktiv?'<button class="btn ghost" style="padding:5px 10px;font-size:12px;" onclick="mktOrariHap('+x.id+')">Ndrysho orarin</button>':'—')+'</span></div>'+
'<div id="mktEd'+x.id+'" style="display:none;"></div>';
}).join('')+
'</div>';
}catch(e){ box.innerHTML='<p class="small">Gabim.</p>'; }
}
async function mktAnalLog(){
const box=$('mktLogLista'); if(!box) return;
try{
const dl=await(await fetch('/api/admin/marketing/log',{cache:'no-store'})).json();
if(dl.error){ box.innerHTML='<p class="small">Gabim: '+esc(dl.error)+'</p>'; return; }
const l=dl.log||[];
if(!l.length){ box.innerHTML='<p class="small">Ende s\'ka asnjë përpjekje dërgimi të regjistruar.</p>'; return; }
box.innerHTML='<div class="njTblWrap">'+
'<div class="mktGridLog mktHead"><span>Kur</span><span>Email</span><span>Shablloni</span><span>Kategoria</span><span>Rezultati</span><span>Detaje</span></div>'+
l.map(x=>
'<div class="mktGridLog"><span>'+new Date(x.krijuar_at).toLocaleString('sq-AL')+'</span><span>'+esc(x.email)+'</span><span>'+esc(x.shabllon_emri||'—')+'</span><span>'+mktKategoriaHtml(x.kategoria)+'</span>'+
'<span style="color:'+(x.sukses?'#3fb950':'#e5484d')+';">'+(x.sukses?'U dërgua':'Dështoi')+'</span><span>'+esc(x.detaje||'—')+'</span></div>'
).join('')+
'</div>';
}catch(e){ box.innerHTML='<p class="small">Gabim.</p>'; }
}
async function renderMktAnalitika(m){
mktOrariId=null; mktOrari=null; mktOrariDataRe=''; mktOrariMesazh='';
m.innerHTML='<h2 class="h">Analitika</h2><p class="small" style="margin:2px 0 18px;">Fushatat e planifikuara dhe progresi i tyre. Për ato që janë “Aktiv” mund ta ndryshosh orarin me butonin “Ndrysho orarin”.</p><div id="mktAnalLista"><p class="small">Po ngarkoj…</p></div>'+
'<h2 class="h" style="margin-top:28px;">Regjistri i dërgimeve</h2><p class="small" style="margin:2px 0 18px;">Çdo përpjekje dërgimi, sukses apo dështim, me shabllonin e përdorur dhe detaje — për diagnostikim.</p><div id="mktLogLista"><p class="small">Po ngarkoj…</p></div>';
await Promise.all([mktAnalFushatat(), mktAnalLog()]);
}
// MKT-ANALITIKA (fund)

</script>
<script src="/js/pxse-admin.js?v=5"></script>
<script src="/js/pxse-importi-admin.js?v=6"></script>
<script src="/js/pxse-portali-admin.js?v=1"></script>
</body>
</html>
