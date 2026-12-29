/* =====================================================================
   SITE HEADER  -  gorthi-iittp.github.io/website/header.js

   Put these two lines in an Embed Code element at the top of every page.
   They never need to change:

       <div id="sg-header"></div>
       <script src="https://gorthi-iittp.github.io/website/header.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub, commit, and every page that carries those
   two lines follows within a minute or two. That is the whole point of
   doing it this way rather than placing an image on each page.

   NAME / LINE1 / LINE2   the text on the left.
   MARK                   the SAMIP mark shown on the right; set it to
                          '' to show no mark.
   HOME                   where the header links to; '' for no link.
   RULE                   true draws a hairline under the header.

   The name is real text, not part of a picture: it stays sharp at any
   size, can be selected and read aloud, and search engines can see it.

   Nothing below the "EDIT TO HERE" marker needs touching.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

/* ========================= EDIT FROM HERE ========================= */

var NAME  = 'Subrahmanyam Gorthi';
var LINE1 = 'Associate Professor, Department of Electrical Engineering';
var LINE2 = 'Indian Institute of Technology Tirupati';

var MARK  = 'https://gorthi-iittp.github.io/website/logo/samip-lockup.svg';
var HOME  = '/';          /* '' for no link */
var RULE  = true;

var INK   = '#1B4570';    /* the name            */
var SUB   = '#55524D';    /* the two lines under */
var LINE  = '#E4E2DD';    /* the hairline        */

/* ========================== EDIT TO HERE ========================== */

  var CSS = `
  #sg-header{
    --ink:${INK}; --sub:${SUB}; --line:${LINE};
    font-family:'IBM Plex Sans',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;
    display:flex; align-items:center; justify-content:space-between;
    gap:clamp(16px,4vw,64px); flex-wrap:wrap;
    padding:clamp(14px,2.2vw,26px) 0 clamp(13px,2vw,22px);
    ${RULE ? 'border-bottom:1px solid var(--line);' : ''}
    margin-bottom:clamp(16px,2.4vw,30px);
    -webkit-font-smoothing:antialiased;
  }
  #sg-header *{box-sizing:border-box;}
  #sg-header a.sg-wrap{display:contents;text-decoration:none;color:inherit;}
  .sg-name{font-size:clamp(23px,3.5vw,42px); font-weight:700; color:var(--ink);
           line-height:1.1; letter-spacing:-.015em;}
  .sg-sub{font-size:clamp(12px,1.45vw,16.5px); font-weight:500; color:var(--sub);
          line-height:1.38; margin-top:clamp(4px,.7vw,9px);}
  .sg-mark{height:clamp(32px,5.2vw,64px); width:auto; display:block; flex:none;}
  @media (max-width:560px){
    /* on a phone the mark drops under the name rather than squeezing it */
    #sg-header{gap:14px;}
    .sg-mark{height:38px;}
  }
`;

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); }

  function boot(){
    if(!document.getElementById('sg-header-style')){
      var st = document.createElement('style');
      st.id = 'sg-header-style'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    if(!document.getElementById('sg-header-font')){
      var fl = document.createElement('link');
      fl.id = 'sg-header-font'; fl.rel = 'stylesheet';
      fl.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@500;700&display=swap';
      document.head.appendChild(fl);
    }

    var root = document.getElementById('sg-header');
    if(!root){
      root = document.createElement('div'); root.id = 'sg-header';
      (MOUNT || document.body).appendChild(root);
    }

    var inner = '<div><div class="sg-name">' + esc(NAME) + '</div>'
              + '<div class="sg-sub">' + esc(LINE1) + '<br>' + esc(LINE2) + '</div></div>'
              + (MARK ? '<img class="sg-mark" src="' + esc(MARK) + '" alt="SAMIP Laboratory">' : '');

    root.innerHTML = HOME
      ? '<a class="sg-wrap" href="' + esc(HOME) + '">' + inner + '</a>'
      : inner;
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
