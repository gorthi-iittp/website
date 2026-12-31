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
   MARK_FULL              the full lockup, shown on the right on screens
                          wide enough for its two lines to be legible.
   MARK                   the mark alone, used in its place on phones,
                          where it is followed by EXPANSION as real
                          text. Set either to '' to show nothing there.
   ABOUT                  the tooltip shown when the pointer rests on the
                          mark. '' for none. Touch devices have no hover,
                          so treat this as a bonus for desktop readers,
                          not the main route to the explanation.
   GLOSS                  समीप् on its own, shown beside the mark on
                          phones. It is cut from the full lockup, so the
                          letterforms match exactly and do not depend on
                          the phone carrying a Devanagari font. '' for none.
   EXPANSION              the words of the lockup, set as text under the
                          mark on phones. Inside the lockup they are
                          drawn in the picture and shrink with it; as
                          text they stay sharp at any size. '' for none.
   HOME                   where the header links to; '' for no link.
   RULE                   true draws a hairline under the header.

   The name is real text, not part of a picture: it stays sharp at any
   size, can be selected and read aloud, and search engines can see it.

   Nothing below the "EDIT TO HERE" marker needs touching.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

/* ========================= EDIT FROM HERE ========================= */

/* Leave all three empty for the lockup on its own, which is how the
   header stands now. Fill any of them in and the text block returns to
   the left of the lockup, which then sizes down to share the row.      */
var NAME  = '';
var LINE1 = '';
var LINE2 = '';

var MARK_FULL = 'https://gorthi-iittp.github.io/website/logo/samip-full-lockup.svg';
var MARK      = 'https://gorthi-iittp.github.io/website/logo/samip-lockup.svg';
var ABOUT     = 'SAMIP \u2014 \u0938\u092e\u0940\u092a, Sanskrit for near. '
              + 'The mark is the shape of a measurement: a source above, a '
              + 'receiver below, and the signal passing between them. In CT '
              + 'they are the gantry, and the curve is the sinogram trace.';
var GLOSS     = 'https://gorthi-iittp.github.io/website/logo/samip-gloss.svg';
var EXPANSION = 'Signal Analysis and Medical Image Processing Group';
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
  /* with no name beside it, the lockup sits left and may run larger */
  #sg-header.sg-solo{justify-content:flex-start;}
  #sg-header.sg-solo .sg-mark-full{height:clamp(58px,9.5vw,104px);}
  #sg-header.sg-solo .sg-mark-small{height:46px;}
  .sg-small{display:none;}
  /* mark, rule and gloss on one line, as they sit in the full lockup */
  .sg-smrow{display:flex; align-items:center; gap:11px;}
  .sg-rule{width:2px; height:34px; border-radius:1px; background:var(--ink);
           flex:none; opacity:.85;}
  .sg-gloss{height:18px; width:auto; display:block; flex:none;}
  .sg-exp{font-size:13px; font-weight:500; color:var(--sub); line-height:1.35;
          letter-spacing:.005em; margin-top:7px; max-width:30ch;}
  #sg-header a.sg-wrap{display:contents;text-decoration:none;color:inherit;}
  /* sized so the name block and the full lockup sit on ONE row inside a
     940px page: name block ~385px + gap + lockup ~490px                */
  .sg-name{font-size:clamp(20px,2.9vw,30px); font-weight:700; color:var(--ink);
           line-height:1.12; letter-spacing:-.012em;}
  .sg-sub{font-size:clamp(11.5px,1.4vw,13.5px); font-weight:500; color:var(--sub);
          line-height:1.4; margin-top:5px;}
  /* the full lockup needs height for its two lines to stay readable:
     the expansion sets at about 0.24 of the lockup's height            */
  .sg-mark-full{height:clamp(52px,6.6vw,70px); width:auto; display:block; flex:none;}
  .sg-mark-small{display:none; height:38px; width:auto; flex:none;}
  @media (max-width:800px){
    /* below this the lockup's own two lines fall under 14px, so the mark
       takes over and the expansion is set as text beneath it, where it
       stays legible however narrow the screen gets */
    .sg-mark-full{display:none;}
    .sg-small{display:block;}
    .sg-mark-small{display:block;}
    #sg-header{gap:14px;}
  }
  @media (max-width:360px){
    #sg-header.sg-solo .sg-mark-small{height:40px;}
    .sg-gloss{height:16px;} .sg-rule{height:29px;}
    .sg-smrow{gap:9px;}
    .sg-exp{font-size:12.5px;}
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

    var tip = ABOUT ? ' title="' + esc(ABOUT) + '"' : '';
    var hasText = !!(NAME || LINE1 || LINE2);
    root.className = hasText ? '' : 'sg-solo';

    var inner = (hasText
                  ? '<div>'
                    + (NAME ? '<div class="sg-name">' + esc(NAME) + '</div>' : '')
                    + (LINE1 || LINE2
                        ? '<div class="sg-sub">' + esc(LINE1)
                          + (LINE1 && LINE2 ? '<br>' : '') + esc(LINE2) + '</div>'
                        : '')
                    + '</div>'
                  : '')
              + (MARK_FULL ? '<img class="sg-mark-full"' + tip + ' src="' + esc(MARK_FULL)
                   + '" alt="SAMIP \u2014 Signal Analysis and Medical Image Processing Group">' : '')
              + (MARK ? '<div class="sg-small">'
                   + '<div class="sg-smrow">'
                   +   '<img class="sg-mark-small"' + tip + ' src="' + esc(MARK)
                   +     '" alt="SAMIP Group">'
                   +   (GLOSS ? '<span class="sg-rule"></span>'
                             + '<img class="sg-gloss"' + tip + ' src="' + esc(GLOSS)
                             + '" alt="" aria-hidden="true">' : '')
                   + '</div>'
                   + (EXPANSION ? '<div class="sg-exp">' + esc(EXPANSION) + '</div>' : '')
                   + '</div>' : '');

    root.innerHTML = HOME
      ? '<a class="sg-wrap" href="' + esc(HOME) + '">' + inner + '</a>'
      : inner;
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
