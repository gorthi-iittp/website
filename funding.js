/* =====================================================================
   AWARDS PAGE  -  gorthi-iittp.github.io/website/awards.js

   Loaded by two lines in the Weebly Awards page:

       <div id="aw"></div>
       <script src="https://gorthi-iittp.github.io/website/awards.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   HEADER    the shared site header (the SAMIP lockup). Drawn by
             header.js; change the logo there, not here.
   INTRO     the line under the page title.

   GRANTS    research funding, newest first. Each is
               { k:    "grant" or "fellowship"  (sets the colour)
                 when: the period, as it should read
                 what: the name of the grant or fellowship
                 who:  the awarding body
                 t:    the project title
                 note: anything extra, e.g. "6-month project" }

   HONOURS   awards and recognitions - yours or a student's. Each is
               { when: year, what: the award, who: awarding body,
                 whom: the person, if not you,
                 note: what it was for }
             The section appears only when this list has something in
             it, so an empty list costs nothing.

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .aw{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --grant:#257de0; --fellowship:#f47230; --honour:#00b894;

    font-family:var(--serif); color:var(--ink); line-height:1.6;
    font-size:16px; -webkit-font-smoothing:antialiased;
    padding:0 8px;
  }
  .aw[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --grant:#338ced; --fellowship:#e76624; --honour:#00a888;
  }
  .aw *{box-sizing:border-box;}

  /* ---------- masthead ---------- */
  .aw-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .aw-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;margin:0;
           text-wrap:balance;}

  /* ---------- section headings ---------- */
  .aw-sec{margin:44px 0 10px;}
  .aw-sec h2{font-family:var(--serif);font-size:21px;font-weight:600;letter-spacing:-.01em;
             color:var(--ink);margin:0 0 5px;line-height:1.3;}
  .aw-sec p{margin:0;font-size:15.5px;line-height:1.6;color:var(--ink2);max-width:54ch;}

  /* ---------- entries ---------- */
  .aw-row{display:grid;grid-template-columns:152px 1fr;gap:4px 20px;
          padding:15px 8px;margin:0 -8px;border-radius:3px;
          border-bottom:1px solid var(--line);}
  .aw-row:hover{background:var(--panel);}
  .aw-when{font-family:var(--sans);font-size:13.5px;font-weight:600;color:var(--ink2);
           padding-top:3px;font-variant-numeric:tabular-nums;}
  .aw-kind{display:block;font-size:11px;font-weight:600;margin-top:3px;
           text-transform:uppercase;letter-spacing:.07em;}
  .aw-what{font-size:17px;font-weight:600;line-height:1.35;letter-spacing:-.005em;}
  .aw-who{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:2px;}
  .aw-t{font-size:15.5px;line-height:1.55;color:var(--ink2);margin-top:5px;}
  .aw-note{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:3px;}

  @media (max-width:620px){
    .aw-h1{font-size:28px;}
    .aw-row{grid-template-columns:1fr;gap:3px;}
    .aw-kind{display:inline;margin:0 0 0 9px;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  var HEADER = "https://gorthi-iittp.github.io/website/header.js?v=2";

  var INTRO  = "Research funding and recognitions.";

  var GRANTS = [

    { k:"grant", when:"Dec 2022 &ndash; Nov 2025",
      what:"Indian Research Project (IRP)",
      who: "Semiconductor Research Corporation",
      t:   "Lightweight and Explainable Machine Learning Architectures for the "
         + "Diagnosis of Abnormalities in Medical Imaging" },

    { k:"grant", when:"Dec 2019 &ndash; Dec 2021",
      what:"Start-Up Research Grant",
      who: "Science and Engineering Research Board (SERB)",
      t:   "Automated Detection and Classification of Traumatic Brain Injuries "
         + "in Head CT Images" },

    { k:"fellowship", when:"Nov 2013 &ndash; Apr 2015",
      what:"Early Postdoc Mobility Fellowship",
      who: "Swiss National Science Foundation (SNSF)",
      t:   "New Image Fusion Methods with Applications to Adult and Fetal Brain "
         + "Morphometry Studies" },

    { k:"fellowship", when:"2012 &ndash; 2013",
      what:"Ph.D. Student Fellowship",
      who: "Swiss National Science Foundation (SNSF)",
      t:   "MRF-based Fusion Framework for the Automated Parcellation of Human "
         + "Cerebral Cortex",
      note:"Six-month project" },

    { k:"fellowship", when:"2009 &ndash; 2012",
      what:"Ph.D. Student Fellowship",
      who: "Swiss National Science Foundation (SNSF)",
      t:   "Adaptive Atlas-based Segmentation of Head and Neck Lymph Nodes in CT "
         + "Images for Accurate Radiotherapy Planning",
      note:"Three-year project" }

  ];

  /* Awards and recognitions. Empty for now - the section is hidden until
     there is something in it. One entry looks like this:

       { when:"2021", what:"Best M.S. Thesis Award",
         who:"IIT Tirupati", whom:"Spoorthi GE",
         note:"Novel Phase Unwrapping Techniques based on Deep Learning
               Frameworks" },                                            */
  var HONOURS = [
  ];

  /* ========================== EDIT TO HERE ========================== */

    /* ---- shared header, unless the page already embeds header.js ---- */
    if (HEADER && root.parentNode && !document.getElementById("sg-header")) {
      var hmount = document.createElement("div");
      hmount.id = "sg-header";
      root.parentNode.insertBefore(hmount, root);
      var hsc = document.createElement("script");
      hsc.src = HEADER;
      document.body.appendChild(hsc);
    }

    var KIND = { grant:"Grant", fellowship:"Fellowship" };

    function section(title, note){
      return '<div class="aw-sec"><h2>' + title + '</h2>'
           + (note ? '<p>' + note + '</p>' : '') + '</div>';
    }

    var h = [];
    h.push('<h1 class="aw-h1">Awards</h1>');
    h.push('<p class="aw-lede">' + INTRO + '</p>');

    /* --- grants and fellowships --- */
    if (GRANTS.length) {
      var nG = GRANTS.filter(function(g){ return g.k === "grant"; }).length;
      var nF = GRANTS.length - nG;
      h.push(section('Grants and Fellowships',
        nG + (nG === 1 ? ' research grant' : ' research grants') + ' and '
        + nF + (nF === 1 ? ' fellowship' : ' fellowships') + ', newest first.'));

      h.push(GRANTS.map(function(g){
        return '<div class="aw-row">'
          + '<div class="aw-when">' + g.when
          +   '<span class="aw-kind" style="color:var(--' + g.k + ')">'
          +     (KIND[g.k] || '') + '</span></div>'
          + '<div>'
          +   '<div class="aw-what">' + g.what + '</div>'
          +   '<div class="aw-who">' + g.who + '</div>'
          +   '<div class="aw-t">' + g.t + '</div>'
          +   (g.note ? '<div class="aw-note">' + g.note + '</div>' : '')
          + '</div></div>';
      }).join(''));
    }

    /* --- awards and recognitions, only if there are any --- */
    if (HONOURS.length) {
      h.push(section('Awards and Recognitions'));
      h.push(HONOURS.map(function(a){
        return '<div class="aw-row">'
          + '<div class="aw-when">' + a.when
          +   '<span class="aw-kind" style="color:var(--honour)">Award</span></div>'
          + '<div>'
          +   '<div class="aw-what">' + a.what + '</div>'
          +   '<div class="aw-who">' + a.who
          +     (a.whom ? ' &middot; to ' + a.whom : '') + '</div>'
          +   (a.note ? '<div class="aw-t">' + a.note + '</div>' : '')
          + '</div></div>';
      }).join(''));
    }

    root.innerHTML = h.join('');

    /* light / dark from the host page's background */
    var el = root, bg = '';
    while(el && el !== document.documentElement){
      var cs = getComputedStyle(el).backgroundColor;
      if(cs && cs !== 'transparent' && !/rgba\(0, 0, 0, 0\)/.test(cs)){ bg = cs; break; }
      el = el.parentElement;
    }
    var m = /(\d+),\s*(\d+),\s*(\d+)/.exec(bg || 'rgb(255,255,255)');
    if(m && (0.299*m[1] + 0.587*m[2] + 0.114*m[3]) < 128) root.setAttribute('data-dark','');
  }

  function boot(){
    if(!document.getElementById("aw-style")){
      var st = document.createElement("style");
      st.id = "aw-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("aw");
    if(!root){
      root = document.createElement("div");
      root.id = "aw";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "aw";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
