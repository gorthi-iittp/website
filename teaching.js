/* =====================================================================
   TEACHING PAGE  -  gorthi-iittp.github.io/website/teaching.js

   This one file builds the whole Teaching page: its styles, its data
   and its three sections. It is loaded by two lines in the Weebly
   page, which never need to change:

       <div id="tp"></div>
       <script src="https://gorthi-iittp.github.io/website/teaching.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (click the pencil icon), then Commit.
   The live page follows within a minute or two. Every commit is a
   restore point, so nothing you do here is unrecoverable.

   ---------------------------------------------------------------------
   1.  END OF EVERY SEMESTER  - the only routine job
   ---------------------------------------------------------------------
   Add one line to TAUGHT per course you taught, at the top:

       ["July-Dec 2027", "EE516L"],
       ["July-Dec 2027", "EE5024", "with Dr. Someone"],   <- 3rd field
                                                             optional
   Then move CURRENT to the new semester:

       var CURRENT = "July-Dec 2027";

   That is the whole update. The counts, the theme subtotals, the four
   headline numbers, the sentence wording and the semester list all
   recompute. Nothing can end up disagreeing with anything else.

   ---------------------------------------------------------------------
   2.  A COURSE YOU HAVE NEVER TAUGHT BEFORE
   ---------------------------------------------------------------------
   First add it to CATALOG, once:

       "EE572L": {n:"Course Name Here", old:"", t:"imaging"},

       n   = name as it should appear
       old = earlier code if the course was renumbered, else ""
       t   = which theme it belongs to; must match a key in THEMES

   Then add its TAUGHT line as in step 1.

   ---------------------------------------------------------------------
   3.  A NEW RECORDED LECTURE SERIES
   ---------------------------------------------------------------------
   Add an entry to VIDEOS. The notes above that block explain where to
   find the playlist id and the thumbnail video id.

   ---------------------------------------------------------------------
   4.  CHANGING HOW IT LOOKS
   ---------------------------------------------------------------------
   THEMES    order of the themed section, and the heading wording.
             Rename a theme freely; keep its key matching CATALOG.
   SORT      "by count" or "as listed", within each theme.
   CURRENT   which semester is flagged as current.
   SINCE     the year quoted in the two intro sentences.
   DEMOS     set show:false to hide the teaching-demos strip.
   CSS       the stylesheet is the block just below. The four theme
             colours are --imaging / --ml / --signals / --core. They
             are chosen to stay distinguishable for colour-blind
             readers; if you change them, keep them far apart.

   ---------------------------------------------------------------------
   AFTER ANY COMMIT - two quick checks
   ---------------------------------------------------------------------
   a) Load the live Teaching page once. A missing comma or quote blanks
      the whole section; press F12 and the Console tab names the line.
   b) If you see no change, your browser has cached the old file. Bump
      the ?v=1 in the Weebly embed to ?v=2. That is the only reason to
      ever touch Weebly again.

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .tp{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd; --track:#ece9e4;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --imaging:#257de0; --ml:#f47230; --signals:#00b894; --core:#f2a600;

    font-family:var(--serif); color:var(--ink); line-height:1.6;
    font-size:16px; -webkit-font-smoothing:antialiased;
    /* absorbs the -8px bleed on row/semester hover highlights, so they
       reach the container edge without overflowing it */
    padding:0 8px;
  }
  .tp[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f; --track:#2c2a27;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --imaging:#338ced; --ml:#e76624; --signals:#00a888; --core:#d28e05;
  }
  .tp *{box-sizing:border-box;}
  .tp a{color:inherit;}

  /* ---------- masthead ---------- */
  .tp-top{margin-bottom:24px;}
  .tp-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .tp-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;margin:0;
           text-wrap:balance;}
  .tp-stats{display:flex;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);
            border-radius:4px;overflow:hidden;margin:26px 0 46px;}
  .tp-stat{flex:1 0 138px;padding:16px 20px;border-right:1px solid var(--line);}
  .tp-stat:last-child{border-right:none;}
  .tp-n{font-family:var(--serif);font-size:33px;line-height:1.05;font-weight:400;
        letter-spacing:-.015em;font-variant-numeric:lining-nums tabular-nums;color:var(--ink);}
  .tp-c{font-family:var(--sans);font-size:12px;font-weight:400;color:var(--ink3);margin-top:6px;}

  /* ---------- section headings ---------- */
  .tp-sec{margin:48px 0 18px;}
  .tp-sec h2{font-family:var(--serif);font-size:21px;font-weight:600;letter-spacing:-.01em;
             color:var(--ink);margin:0 0 6px;line-height:1.3;}
  .tp-sec p{margin:0;font-size:15.5px;line-height:1.6;color:var(--ink2);max-width:54ch;}

  /* ---------- video cards ---------- */
  .tp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(262px,1fr));gap:20px;}
  .tp-card{border:1px solid var(--line);border-radius:4px;overflow:hidden;background:var(--surface);
           display:flex;flex-direction:column;transition:box-shadow .15s,transform .15s;}
  .tp-card:hover{box-shadow:0 6px 20px rgba(0,0,0,.08);transform:translateY(-2px);}
  .tp[data-dark] .tp-card:hover{box-shadow:0 6px 20px rgba(0,0,0,.5);}
  .tp-thumb{position:relative;aspect-ratio:16/9;cursor:pointer;border:none;padding:0;width:100%;
            display:block;overflow:hidden;font:inherit;color:#fff;text-align:left;}
  .tp-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
                z-index:0;display:block;}
  .tp-thumb::after{content:"";position:absolute;inset:0;z-index:1;
       background:linear-gradient(165deg,rgba(255,255,255,.12),rgba(0,0,0,.12) 45%,rgba(0,0,0,.55));}
  .tp-pbtn{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;
           width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.94);
           display:flex;align-items:center;justify-content:center;transition:transform .15s;}
  .tp-thumb:hover .tp-pbtn{transform:translate(-50%,-50%) scale(1.09);}
  .tp-pbtn svg{width:19px;height:19px;margin-left:3px;}
  .tp-tlab{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:11px 14px;
           font-family:var(--sans);font-size:12.5px;font-weight:500;
           text-shadow:0 1px 3px rgba(0,0,0,.45);}
  .tp-thumb iframe{width:100%;height:100%;border:0;display:block;}
  .tp-body{padding:14px 16px 16px;display:flex;flex-direction:column;gap:2px;flex:1;}
  .tp-ct{font-family:var(--serif);font-size:17px;font-weight:600;line-height:1.32;
         letter-spacing:-.005em;}
  .tp-cm{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:2px;}
  .tp-links{margin-top:11px;display:flex;flex-direction:column;gap:5px;}
  .tp-links a{font-family:var(--sans);font-size:13px;color:var(--imaging);
              text-decoration:none;}
  .tp-links a:hover{text-decoration:underline;}

  /* ---------- demos strip ---------- */
  .tp-demo{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:20px;
           border:1px solid var(--line);border-left:3px solid var(--signals);
           border-radius:4px;padding:15px 18px;background:var(--panel);}
  .tp-demo div{flex:1 1 240px;}
  .tp-demo strong{display:block;font-family:var(--serif);font-size:16.5px;font-weight:600;
                  margin-bottom:3px;}
  .tp-demo span{font-size:15px;color:var(--ink2);line-height:1.55;}
  .tp-demo a{font-family:var(--sans);font-size:13.5px;font-weight:500;color:var(--signals);
             text-decoration:none;white-space:nowrap;}
  .tp-demo a:hover{text-decoration:underline;}

  /* ---------- themed summary ---------- */
  .tp-theme{margin-top:30px;}
  .tp-th{display:flex;align-items:baseline;gap:10px;padding-bottom:8px;
         border-bottom:1px solid var(--line);margin-bottom:4px;}
  .tp-tdot{width:8px;height:8px;border-radius:50%;flex:none;transform:translateY(-1px);}
  .tp-th h3{margin:0;font-family:var(--serif);font-size:17.5px;font-weight:600;
            letter-spacing:-.005em;}
  .tp-tn{margin-left:auto;font-family:var(--sans);font-size:12.5px;color:var(--ink3);}
  .tp-row{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;
          padding:9px 8px;margin:0 -8px;border-radius:3px;}
  .tp-row:hover{background:var(--panel);}
  .tp-rn{font-size:16px;line-height:1.4;}
  .tp-rc{font-family:var(--sans);font-size:12.5px;color:var(--ink3);}
  .tp-now{font-family:var(--sans);font-size:11px;font-weight:600;padding:1px 8px;
          border-radius:9px;color:#fff;}
  .tp-times{margin-left:auto;font-family:var(--sans);font-size:12.5px;color:var(--ink3);
            font-variant-numeric:tabular-nums;white-space:nowrap;}

  /* ---------- chronology ---------- */
  .tp-sem{display:grid;grid-template-columns:138px 1fr;gap:3px 20px;
          padding:12px 8px;margin:0 -8px;border-radius:3px;border-bottom:1px solid var(--line);}
  .tp-sem:hover{background:var(--panel);}
  .tp-sem.cur{background:var(--panel);}
  .tp-sl{font-family:var(--sans);font-size:13.5px;font-weight:600;color:var(--ink2);
         padding-top:1px;}
  .tp-sl em{display:block;font-style:normal;font-size:12px;font-weight:400;
            color:var(--imaging);margin-top:1px;}
  .tp-si{font-size:15.5px;line-height:1.5;margin-bottom:1px;}
  .tp-si .k{font-family:var(--sans);color:var(--ink3);font-size:12.5px;}
  .tp-si .w{font-family:var(--sans);color:var(--ink3);font-size:12.5px;font-style:italic;}

  @media (max-width:620px){
    .tp-h1{font-size:28px;} .tp-n{font-size:28px;}
    .tp-sem{grid-template-columns:1fr;gap:2px;}
    .tp-times{margin-left:0;width:100%;}
    .tp-stat{flex-basis:120px;padding:14px 12px;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  /* The header (the SAMIP lockup) is drawn by header.js, so its markup
     and the logo URLs live in ONE file and this page needs ONE embed.
     Change the logo there, not here. Set to '' for no header.          */
  var HEADER  = "https://gorthi-iittp.github.io/website/header.js?v=3";

  var SINCE   = 2016;
  var CURRENT = "Jan-June 2027";     /* semester marked as current      */
  var SORT    = "by count";          /* "by count" or "as listed"       */

  /* Order of the themed section. Rename freely; the keys must match
     the "t" field in CATALOG below.                                    */
  var THEMES = [
    ["imaging", "Medical Imaging &amp; Computer Vision"],
    ["ml",      "Machine Learning"],
    ["signals", "Signal Processing"],
    ["core",    "Core Electrical Engineering"]
  ];

  /* Every course, once.  n = name, old = previous code (or ""),
     t = theme key.                                                     */
  var CATALOG = {
    "EE516L": {n:"Medical Imaging",                                 old:"EE5029", t:"imaging"},
    "EE5113": {n:"Computer Vision",                                 old:"",       t:"imaging"},
    "EE532L": {n:"Deep Learning for Healthcare",                    old:"",       t:"imaging"},
    "EE571L": {n:"Principles of Computerized Tomographic Imaging",  old:"",       t:"imaging"},
    "EE5101": {n:"Image &amp; Video Processing",                    old:"",       t:"imaging"},
    "EE5193": {n:"Image Processing Laboratory",                     old:"",       t:"imaging"},

    "EE506L": {n:"Pattern Recognition &amp; Machine Learning",      old:"",       t:"ml"},
    "EE567L": {n:"Machine Learning for Signal Inference",           old:"",       t:"ml"},
    "EE568P": {n:"Machine Learning for Signal Inference Laboratory",old:"",       t:"ml"},
    "EE5024": {n:"Machine Learning for Image Processing",           old:"",       t:"ml"},

    "EE209L": {n:"Digital Signal Processing",                       old:"EE2004", t:"signals"},
    "EE209P": {n:"Digital Signal Processing Laboratory",            old:"",       t:"signals"},
    "EE205L": {n:"Signals and Systems",                             old:"EE2002", t:"signals"},
    "EE5111": {n:"Advanced Signal Analysis &amp; Processing",       old:"",       t:"signals"},
    "EE5191": {n:"Advanced Analysis &amp; Processing Laboratory",   old:"",       t:"signals"},

    "EE1001": {n:"Electric Circuits &amp; Networks",                old:"",       t:"core"},
    "EE1100": {n:"Basic Electrical Engineering",                    old:"",       t:"core"}
  };

  /* One line per course, per semester. Newest first.
     Use the code as it was at the time. Third field optional.          */
  var TAUGHT = [
    ["Jan-June 2027", "EE567L"],
    ["Jan-June 2027", "EE568P"],
    ["Jan-June 2026", "EE516L"],
    ["July-Dec 2025", "EE506L"],
    ["July-Dec 2025", "EE209L"],
    ["July-Dec 2025", "EE209P"],
    ["July-Dec 2025", "EE571L", "with Dr. Rajesh Langoju"],
    ["Jan-June 2025", "EE532L"],
    ["July-Dec 2024", "EE516L"],
    ["Jan-June 2024", "EE532L"],
    ["July-Dec 2023", "EE5029"],
    ["Jan-June 2023", "EE205L"],
    ["July-Dec 2022", "EE5111"],
    ["July-Dec 2022", "EE5191"],
    ["Jan-June 2022", "EE5024"],
    ["Jan-June 2022", "EE5193"],
    ["July-Dec 2021", "EE5029"],
    ["Jan-June 2021", "EE5113"],
    ["July-Dec 2020", "EE5029"],
    ["Jan-June 2020", "EE5113"],
    ["Jan-June 2020", "EE2004", "with Dr. Pooja Vyavahare"],
    ["July-Dec 2019", "EE5029"],
    ["Jan-June 2019", "EE5113"],
    ["Jan-June 2019", "EE2004"],
    ["July-Dec 2018", "EE1001"],
    ["July-Dec 2018", "EE5111", "with Prof. K M M Prabhu"],
    ["July-Dec 2018", "EE5191"],
    ["Jan-June 2018", "EE2004"],
    ["Jan-June 2018", "EE5101", "with Dr. Rama Krishna Sai Gorthi"],
    ["July-Dec 2017", "EE1001"],
    ["July-Dec 2017", "EE1100", "with other EE colleagues"],
    ["Jan-June 2017", "EE2004"],
    ["July-Dec 2016", "EE2002"]
  ];

  /* Recorded lecture series.
       page = lecture-wise page ("" if none)
       vid  = the YouTube video whose thumbnail fronts the card. Open the
              playlist, click the video you want as the cover, and copy the
              11 characters after "v=" in the address bar.
              Left as "", the card shows a plain colour panel instead.      */
  var VIDEOS = [
    {code:"EE5029", sem:"July-Dec 2020",
     list:"PLbrkQdckQsJBcBYMIsD994exgiBFh7-Py", vid:"",
     page:"/medical-imaging.html", extra:"Lecture-wise videos, slides &amp; notes"},
    {code:"EE5024", sem:"Jan-June 2022",
     list:"PLbrkQdckQsJC66xECm-tFFuvtcva2DcU-", vid:"",
     page:"/machine-learning-for-image-processing.html", extra:"Lecture-wise details"},
    {code:"EE5113", sem:"Jan-June 2021",
     list:"PLbrkQdckQsJBpPUzbVFksUIjNNhSnQB3p", vid:"",
     page:"/computer-vision.html", extra:"Lecture-wise videos &amp; slides"},
    {code:"EE5113", sem:"Jan-June 2019",
     list:"PLbrkQdckQsJAi9NuKsjmf0AR3P2Mf62AM", vid:"", page:"", extra:""},
    {code:"EE2004", sem:"Jan-June 2019",
     list:"PLbrkQdckQsJDL1MKVo234DCNHBjjfRo4I", vid:"", page:"", extra:""}
  ];

  var DEMOS = {show:true, href:"/teaching-demos.html"};   /* set show:false to hide */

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

    /* ---- resolve old codes to current ones ---- */
    var CANON = {};
    Object.keys(CATALOG).forEach(function(k){
      CANON[k] = k;
      if(CATALOG[k].old) CANON[CATALOG[k].old] = k;
    });
    var key = function(c){ return CANON[c] || c; };

    /* ---- tally ---- */
    var stat = {}, semOrder = [], bySem = {};
    TAUGHT.forEach(function(r){
      var k = key(r[1]);
      (stat[k] = stat[k] || {n:0, codes:[], last:r[0], cur:false});
      stat[k].n++;
      if(stat[k].codes.indexOf(r[1]) < 0) stat[k].codes.push(r[1]);
      if(r[0] === CURRENT) stat[k].cur = true;
      if(!bySem[r[0]]){ bySem[r[0]] = []; semOrder.push(r[0]); }
      bySem[r[0]].push(r);
    });
    var keys    = Object.keys(stat),
        nLabs   = keys.filter(function(k){ return /Laborator/i.test(CATALOG[k].n); }).length,
        nOffer  = TAUGHT.length,
        nPages  = VIDEOS.filter(function(v){ return v.page; }).length,
        nAreas  = THEMES.filter(function(t){
                    return keys.some(function(k){ return CATALOG[k].t === t[0]; }); }).length,
        words   = ["no","one","two","three","four","five","six","seven","eight","nine","ten"],
        word    = function(n){ return words[n] || n; },
        html    = [];

    /* ---------------- masthead ---------------- */
    function tile(n,c){ return '<div class="tp-stat"><div class="tp-n">'+n+'</div><div class="tp-c">'+c+'</div></div>'; }
    html.push(
      '<div class="tp-top"><h1 class="tp-h1">Teaching</h1>'
  + '<p class="tp-lede">Courses and laboratories taught in '
  + 'Electrical&nbsp;Engineering at IIT&nbsp;Tirupati since ' + SINCE + '.</p></div>'
  + '<div class="tp-stats">'
    + tile(keys.length - nLabs, "Distinct Courses") + tile(nLabs, "Distinct Labs")
    + tile(nOffer, "Total Offerings") + tile(semOrder.length, "Semesters")
    + tile(VIDEOS.length, "Recorded series")
    + '</div>');

    /* ---------------- 1. recorded courses ---------------- */
    html.push('<div class="tp-sec"><h2>Recorded Lecture Courses</h2>'
      + '<p>Full lecture series on YouTube. ' + word(nPages).replace(/^(.)/,function(c){return c.toUpperCase();})
      + ' also have a lecture-wise page with slides and notes.</p></div><div class="tp-grid">');

    VIDEOS.forEach(function(v,i){
      var c = CATALOG[key(v.code)], th = c.t;
      html.push(
        '<div class="tp-card"><button class="tp-thumb" data-list="' + v.list + '" '
      +   'style="background:var(--' + th + ')" aria-label="Play ' + c.n + '">'
      +   (v.vid ? '<img src="https://i.ytimg.com/vi/' + v.vid + '/maxresdefault.jpg" alt="" '
      +            'loading="lazy" onerror="this.onerror=null;this.src='
      +            "'https://i.ytimg.com/vi/" + v.vid + "/mqdefault.jpg'" + '">' : '')
      +   '<span class="tp-pbtn"><svg viewBox="0 0 24 24" fill="#191919"><path d="M7 4l13 8-13 8z"/></svg></span>'
      +   '<span class="tp-tlab">' + v.sem + '</span></button>'
      + '<div class="tp-body"><div class="tp-ct">' + c.n + '</div>'
      +   '<div class="tp-cm">' + v.code + '</div><div class="tp-links">'
      +   (v.page ? '<a href="' + v.page + '" target="_blank" rel="noopener">'
      +          (v.extra || "Lecture-wise page") + ' &rarr;</a>' : '')
      +   '<a href="https://www.youtube.com/playlist?list=' + v.list + '" target="_blank" '
      +   'rel="noopener">Open playlist on YouTube &#8599;</a>'
      + '</div></div></div>');
    });
    html.push('</div>');

    if(DEMOS.show) html.push(
        '<div class="tp-demo"><div><strong>Interactive teaching demos</strong>'
      + '<span>Browser-based demos built for these courses &mdash; ROC curves, logistic '
      + 'regression, PCA, SVMs and neural networks.</span></div>'
      + '<a href="' + DEMOS.href + '" target="_blank" rel="noopener">Open the demos &rarr;</a></div>');

    /* ---------------- 2. what I teach ---------------- */
    html.push('<div class="tp-sec"><h2>What I Teach</h2>'
      + '<p>' + keys.length + ' distinct courses and laboratories across ' + word(nAreas)
      + ' areas, from first-year circuits to advanced medical imaging.</p></div>');

    THEMES.forEach(function(t){
      var list = keys.filter(function(k){ return CATALOG[k].t === t[0]; });
      if(!list.length) return;
      if(SORT === "by count")
        list.sort(function(a,b){ return stat[b].n - stat[a].n || CATALOG[a].n.localeCompare(CATALOG[b].n); });
      var off = list.reduce(function(s,k){ return s + stat[k].n; }, 0);
      html.push('<div class="tp-theme"><div class="tp-th">'
        + '<span class="tp-tdot" style="background:var(--' + t[0] + ')"></span>'
        + '<h3>' + t[1] + '</h3><span class="tp-tn">' + list.length + ' courses &middot; '
        + off + ' offerings</span></div>');
      list.forEach(function(k){
        var s = stat[k];
        html.push('<div class="tp-row"><span class="tp-rn">' + CATALOG[k].n + '</span>'
          + '<span class="tp-rc">' + s.codes.join(" / ") + '</span>'
          + (s.cur ? '<span class="tp-now" style="background:var(--' + t[0] + ')">Current</span>' : '')
          + '<span class="tp-times">taught ' + s.n + (s.n > 1 ? ' times' : ' time') + '</span></div>');
      });
      html.push('</div>');
    });

    /* ---------------- 3. semester-wise record ---------------- */
    html.push('<div class="tp-sec"><h2>Semester-wise Record</h2>'
      + '<p>Every course offering since ' + SINCE + ', most recent first.</p></div>');
    semOrder.forEach(function(s){
      html.push('<div class="tp-sem' + (s === CURRENT ? ' cur' : '') + '">'
        + '<div class="tp-sl">' + s + (s === CURRENT ? '<em>Current semester</em>' : '') + '</div><div>'
        + bySem[s].map(function(r){
            return '<div class="tp-si"><span class="k">' + r[1] + '</span> &ndash; '
                 + CATALOG[key(r[1])].n
                 + (r[2] ? ' <span class="w">(' + r[2] + ')</span>' : '') + '</div>';
          }).join("") + '</div></div>');
    });

    root.innerHTML = html.join("");

    /* click-to-play */
    root.querySelectorAll(".tp-thumb").forEach(function(b){
      b.addEventListener("click", function(){
        b.outerHTML = '<div class="tp-thumb"><iframe src="https://www.youtube.com/embed/'
          + 'videoseries?list=' + b.dataset.list + '&autoplay=1" allowfullscreen '
          + 'allow="accelerometer;autoplay;encrypted-media;picture-in-picture" loading="lazy"></iframe></div>';
      });
    });

    /* light / dark from the host page's background */
    var el = root, bg = "";
    while(el && el !== document.documentElement){
      var cs = getComputedStyle(el).backgroundColor;
      if(cs && cs !== "transparent" && !/rgba\(0, 0, 0, 0\)/.test(cs)){ bg = cs; break; }
      el = el.parentElement;
    }
    var m = /(\d+),\s*(\d+),\s*(\d+)/.exec(bg || "rgb(255,255,255)");
    if(m && (0.299*m[1] + 0.587*m[2] + 0.114*m[3]) < 128) root.setAttribute("data-dark","");
  }

  /* ---------------------------------------------------------------
     bootstrap: inject the stylesheet, find or create the container,
     then build. Runs whether the script loads before or after the
     rest of the page.
     --------------------------------------------------------------- */
  function boot(){
    if(!document.getElementById("tp-style")){
      var st = document.createElement("style");
      st.id = "tp-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("tp");
    if(!root){
      root = document.createElement("div");
      root.id = "tp";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "tp";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
