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
    --surface:#ffffff; --panel:#f7f8fa; --line:#e6e9ee; --track:#eef1f5;
    --ink:#191919; --ink2:#5d646d; --ink3:#8b9199;
    --imaging:#257de0; --ml:#f47230; --signals:#00b894; --core:#f2a600;
    font-family:inherit; color:var(--ink); line-height:1.55;
    -webkit-font-smoothing:antialiased;
  }
  .tp[data-dark]{
    --surface:#191919; --panel:#202020; --line:#333738; --track:#2c3033;
    --ink:#efefef; --ink2:#b4b9bf; --ink3:#7d8288;
    --imaging:#338ced; --ml:#e76624; --signals:#00a888; --core:#d28e05;
  }
  .tp *{box-sizing:border-box;}
  .tp a{color:inherit;}

  /* ---------- masthead ---------- */
  .tp-top{margin-bottom:22px;}
  .tp-h1{font-size:30px;font-weight:600;letter-spacing:-.02em;margin:0 0 7px;line-height:1.2;}
  .tp-lede{font-size:15.5px;color:var(--ink2);max-width:62ch;margin:0;}
  .tp-stats{display:flex;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);
            border-radius:11px;overflow:hidden;margin:22px 0 42px;}
  .tp-stat{flex:1 1 110px;padding:15px 18px;border-right:1px solid var(--line);}
  .tp-stat:last-child{border-right:none;}
  .tp-n{font-size:31px;line-height:1.05;font-weight:400;letter-spacing:-.02em;
        font-variant-numeric:tabular-nums;}
  .tp-c{font-size:10.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;
        color:var(--ink3);margin-top:5px;}

  /* ---------- section headings ---------- */
  .tp-sec{margin:46px 0 16px;}
  .tp-sec h2{font-size:12px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;
             color:var(--ink3);margin:0 0 5px;}
  .tp-sec p{margin:0;font-size:14px;color:var(--ink2);max-width:62ch;}

  /* ---------- video cards ---------- */
  .tp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(258px,1fr));gap:18px;}
  .tp-card{border:1px solid var(--line);border-radius:11px;overflow:hidden;background:var(--surface);
           display:flex;flex-direction:column;transition:box-shadow .15s,transform .15s;}
  .tp-card:hover{box-shadow:0 7px 24px rgba(0,0,0,.09);transform:translateY(-2px);}
  .tp[data-dark] .tp-card:hover{box-shadow:0 7px 24px rgba(0,0,0,.5);}
  .tp-thumb{position:relative;aspect-ratio:16/9;cursor:pointer;border:none;padding:0;width:100%;
            display:block;overflow:hidden;font:inherit;color:#fff;text-align:left;}
  .tp-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
                z-index:0;display:block;}
  .tp-thumb::after{content:"";position:absolute;inset:0;z-index:1;
       background:linear-gradient(165deg,rgba(255,255,255,.12),rgba(0,0,0,.12) 45%,rgba(0,0,0,.55));}
  .tp-pbtn{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);z-index:2;
           width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,.93);
           display:flex;align-items:center;justify-content:center;transition:transform .15s;}
  .tp-thumb:hover .tp-pbtn{transform:translate(-50%,-50%) scale(1.09);}
  .tp-pbtn svg{width:19px;height:19px;margin-left:3px;}
  .tp-tlab{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:11px 13px;
           font-size:11px;font-weight:600;letter-spacing:.09em;text-transform:uppercase;
           text-shadow:0 1px 3px rgba(0,0,0,.4);}
  .tp-thumb iframe{width:100%;height:100%;border:0;display:block;}
  .tp-body{padding:13px 15px 15px;display:flex;flex-direction:column;gap:3px;flex:1;}
  .tp-ct{font-size:15.5px;font-weight:600;line-height:1.3;}
  .tp-cm{font-size:12.5px;color:var(--ink3);}
  .tp-links{margin-top:9px;display:flex;flex-direction:column;gap:4px;}
  .tp-links a{font-size:13px;color:var(--imaging);text-decoration:none;font-weight:500;}
  .tp-links a:hover{text-decoration:underline;}

  /* ---------- demos strip ---------- */
  .tp-demo{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:18px;
           border:1px solid var(--line);border-left:3px solid var(--signals);
           border-radius:9px;padding:14px 17px;background:var(--panel);}
  .tp-demo div{flex:1 1 240px;}
  .tp-demo strong{display:block;font-size:14.5px;margin-bottom:2px;}
  .tp-demo span{font-size:13px;color:var(--ink2);}
  .tp-demo a{font-size:13.5px;font-weight:600;color:var(--signals);text-decoration:none;white-space:nowrap;}
  .tp-demo a:hover{text-decoration:underline;}

  /* ---------- themed summary ---------- */
  .tp-theme{margin-top:26px;}
  .tp-th{display:flex;align-items:baseline;gap:9px;padding-bottom:7px;
         border-bottom:2px solid var(--line);margin-bottom:3px;}
  .tp-tdot{width:9px;height:9px;border-radius:50%;flex:none;transform:translateY(-1px);}
  .tp-th h3{margin:0;font-size:14.5px;font-weight:700;}
  .tp-tn{margin-left:auto;font-size:12px;color:var(--ink3);}
  .tp-row{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;
          padding:8px 7px;margin:0 -7px;border-radius:6px;}
  .tp-row:hover{background:var(--panel);}
  .tp-rn{font-size:14.5px;}
  .tp-rc{font-size:12px;color:var(--ink3);}
  .tp-now{font-size:9.5px;font-weight:700;letter-spacing:.07em;padding:2px 7px;border-radius:9px;
          color:#fff;text-transform:uppercase;}
  .tp-times{margin-left:auto;font-size:12.5px;color:var(--ink2);font-variant-numeric:tabular-nums;
            white-space:nowrap;}

  /* ---------- chronology ---------- */
  .tp-sem{display:grid;grid-template-columns:132px 1fr;gap:3px 18px;
          padding:11px 8px;margin:0 -8px;border-radius:7px;border-bottom:1px solid var(--line);}
  .tp-sem:hover{background:var(--panel);}
  .tp-sem.cur{background:var(--panel);}
  .tp-sl{font-size:13.5px;font-weight:600;color:var(--ink2);}
  .tp-sl em{display:block;font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.08em;
            text-transform:uppercase;color:var(--imaging);margin-top:1px;}
  .tp-si{font-size:14px;margin-bottom:2px;}
  .tp-si .k{color:var(--ink3);font-size:12.5px;}
  .tp-si .w{color:var(--ink3);font-size:12.5px;font-style:italic;}

  @media (max-width:620px){
    .tp-h1{font-size:25px;} .tp-n{font-size:26px;}
    .tp-sem{grid-template-columns:1fr;gap:2px;}
    .tp-times{margin-left:0;width:100%;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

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
    + '<p class="tp-lede">Courses and laboratories taught in the Department of Electrical '
    + 'Engineering, IIT Tirupati, since ' + SINCE + '. '
    + word(VIDEOS.length).replace(/^(.)/,function(c){ return c.toUpperCase(); })
    + ' of them were recorded lecture-by-lecture and are freely available below.</p></div>'
    + '<div class="tp-stats">'
    + tile(keys.length - nLabs, "Courses") + tile(nLabs, "Laboratories")
    + tile(semOrder.length, "Semesters") + tile(VIDEOS.length, "Recorded series")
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
      +   (v.page ? '<a href="' + v.page + '">' + (v.extra || "Lecture-wise page") + ' &rarr;</a>' : '')
      +   '<a href="https://www.youtube.com/playlist?list=' + v.list + '" target="_blank" '
      +   'rel="noopener">Open playlist on YouTube &#8599;</a>'
      + '</div></div></div>');
    });
    html.push('</div>');

    if(DEMOS.show) html.push(
        '<div class="tp-demo"><div><strong>Interactive teaching demos</strong>'
      + '<span>Browser-based demos built for these courses &mdash; ROC curves, logistic '
      + 'regression, PCA, SVMs and neural networks.</span></div>'
      + '<a href="' + DEMOS.href + '">Open the demos &rarr;</a></div>');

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
          + (s.cur ? '<span class="tp-now" style="background:var(--' + t[0] + ')">current</span>' : '')
          + '<span class="tp-times">taught ' + s.n + (s.n > 1 ? ' times' : ' time') + '</span></div>');
      });
      html.push('</div>');
    });

    /* ---------------- 3. semester-wise record ---------------- */
    html.push('<div class="tp-sec"><h2>Semester-wise Record</h2>'
      + '<p>Every course offering since ' + SINCE + ', most recent first.</p></div>');
    semOrder.forEach(function(s){
      html.push('<div class="tp-sem' + (s === CURRENT ? ' cur' : '') + '">'
        + '<div class="tp-sl">' + s + (s === CURRENT ? '<em>current semester</em>' : '') + '</div><div>'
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
