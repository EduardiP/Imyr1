// lidhja-kujtesa.js - dritare qe i kerkon klientit te lidhe snippet-in.
// Shfaqet ne dashboard sapo Biznesi + Pershkrimi jane plotesuar dhe snippet-i s'eshte lidhur.
// "Later" e fsheh deri ne seancen tjeter te browser-it. Nuk prek asnje funksion ekzistues:
// vetem mbeshtjell renderDashStatus / renderDashStatusBalance.
(function(){
  var KYCI = 'px_lidhja_kujtesa_shtyre';

  function shtyre(){ try{ return sessionStorage.getItem(KYCI)==='1'; }catch(e){ return false; } }
  function shtyje(){ try{ sessionStorage.setItem(KYCI,'1'); }catch(e){} }

  function duhetShfaqur(){
    // prog/une jane deklaruar me "let" te core.js: s'jane te window, por lexohen me emer.
    var p = (typeof prog !== 'undefined') ? prog : null;
    var u = (typeof une !== 'undefined' && une) ? une : window.une;
    if(!p || !u) return false;
    if(!p.llogaria || !p.pershkrimi) return false;   // regjistrimi ende s'ka perfunduar
    if(p.lidhja) return false;                        // tashme e lidhur
    if(shtyre()) return false;
    if(document.getElementById('pxLidhjaKujtesa')) return false;
    return true;
  }

  function mbyll(){
    var el = document.getElementById('pxLidhjaKujtesa');
    if(el) el.remove();
  }

  function shfaq(){
    if(!duhetShfaqur()) return;
    var w = document.createElement('div');
    w.id = 'pxLidhjaKujtesa';
    w.setAttribute('role','dialog');
    w.setAttribute('aria-modal','true');
    w.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(2,6,14,.72);display:flex;align-items:center;justify-content:center;padding:16px;';
    w.innerHTML =
      '<div style="max-width:460px;width:100%;background:var(--pxa-card,#0c1427);color:var(--pxa-txt,#fff);border:1px solid var(--pxa-line2,rgba(255,255,255,.1));border-radius:14px;padding:24px;box-shadow:0 20px 60px rgba(0,0,0,.5);font-family:var(--pxa-font-b,Inter,sans-serif);">'+
        '<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--pxa-cyan,#22d3ee);font-weight:600;margin-bottom:8px;">One last step</div>'+
        '<h2 style="margin:0 0 12px;font-size:22px;line-height:1.25;">Connect your snippet to start getting impressions</h2>'+
        '<p style="margin:0 0 10px;font-size:14px;line-height:1.55;color:var(--pxa-txt-mut,#94a3b8);">PhronexusAI is an exchange: your site shows partner ads, and in return <b style="color:var(--pxa-txt,#fff);">your ad is shown on their sites</b>.</p>'+
        '<p style="margin:0 0 18px;font-size:14px;line-height:1.55;color:var(--pxa-txt-mut,#94a3b8);"><b style="color:var(--pxa-txt,#fff);">Without the snippet, your ad gets no impressions.</b> It takes about 2 minutes: copy one line of code into your site.</p>'+
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">'+
          '<button type="button" id="pxLkLidh" style="flex:1;min-width:170px;padding:12px 16px;border:none;border-radius:10px;background:var(--pxa-blue,#3b6ef0);color:#fff;font-weight:600;font-size:15px;cursor:pointer;">Connect now \u2192</button>'+
          '<button type="button" id="pxLkMeVone" style="padding:12px 16px;border:1px solid var(--pxa-line2,rgba(255,255,255,.1));border-radius:10px;background:transparent;color:var(--pxa-txt-mut,#94a3b8);font-size:14px;cursor:pointer;">Later</button>'+
        '</div>'+
      '</div>';
    document.body.appendChild(w);
    document.getElementById('pxLkLidh').onclick = function(){
      mbyll();
      if(typeof nav==='function') nav({v:'profile', nav:'lidhjaSnippet'});
    };
    document.getElementById('pxLkMeVone').onclick = function(){ shtyje(); mbyll(); };
  }

  function mbeshtjell(emri){
    var f = window[emri];
    if(typeof f !== 'function' || f.__pxLk) return;
    var g = function(){
      var r = f.apply(this, arguments);
      try{ Promise.resolve(r).then(function(){ setTimeout(shfaq, 400); }); }catch(e){}
      return r;
    };
    g.__pxLk = true;
    window[emri] = g;
  }

  function nis(){
    mbeshtjell('renderDashStatus');
    mbeshtjell('renderDashStatusBalance');
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', nis);
  else nis();

  window.pxLidhjaKujtesa = { shfaq: shfaq };
})();
