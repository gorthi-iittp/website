/* =====================================================================
   HOME PAGE  -  gorthi-iittp.github.io/website/home.js

   Loaded by two lines in the Weebly Home page:

       <div id="hp"></div>
       <script src="https://gorthi-iittp.github.io/website/home.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   HEADER    the shared site header (the SAMIP lockup). Drawn by
             header.js; change the logo there, not here.

   NAME      your name, as the page should show it.
   ROLE      the two lines under it.
   PHOTO     the address of your photograph, or "" for no photograph.
             Keep the file in the repo, under img/, so the page does not
             depend on anything outside it. If the picture cannot be
             loaded the page simply closes up around it, rather than
             showing a broken-image icon.

   PITCH     the opening paragraphs - what the work is about. One
             string each. This is the first thing anybody reads, so
             keep it about the work, not about the website.

   WORK      the strands of work, each [ heading, one line ]. Keep
             them to four or so; the Research page carries the detail.

   BIO       the background paragraphs: role, earlier posts, degrees.
             These come after the work, deliberately.

   ABOUT     the note at the foot explaining the name and the mark. It
             sits behind a disclosure, so it costs the page nothing until
             somebody wants it. Set ABOUT to '' to leave it out.
   LINKS     the row at the foot. Each is [ label, address ].

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .hp{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --w1:#257de0; --w2:#f47230; --w3:#00b894; --w4:#f2a600;
    --link:#1b64be;

    font-family:var(--serif); color:var(--ink); line-height:1.62;
    font-size:16px; -webkit-font-smoothing:antialiased;
    padding:0 8px;
  }
  .hp[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --w1:#338ced; --w2:#e76624; --w3:#00a888; --w4:#d28e05;
    --link:#6aabf1;
  }
  .hp *{box-sizing:border-box;}
  .hp a{color:var(--link);text-decoration:none;}
  .hp a:hover{text-decoration:underline;}

  /* ---------- opening: photo beside the pitch ---------- */
  .hp-top{display:flex;gap:30px;align-items:flex-start;}
  .hp-photo{flex:none;width:168px;}
  .hp-photo img{width:100%;height:auto;display:block;border-radius:4px;
                border:1px solid var(--line);}
  .hp-name{font-family:var(--serif);font-size:30px;font-weight:400;
           letter-spacing:-.012em;line-height:1.15;margin:0 0 5px;color:var(--ink);}
  .hp-role{font-family:var(--sans);font-size:13.5px;font-weight:500;color:var(--ink2);
           line-height:1.45;margin:0 0 16px;}
  .hp-pitch{font-size:17px;line-height:1.62;color:var(--ink2);margin:0 0 13px;
            max-width:62ch;}
  .hp-pitch:last-child{margin-bottom:0;}
  .hp-pitch b{font-weight:600;color:var(--ink);}

  /* ---------- strands of work ---------- */
  .hp-work{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));
           gap:2px 26px;margin:32px 0 0;}
  .hp-wi{padding:13px 0 12px;border-top:2px solid var(--line);}
  .hp-wh{display:flex;align-items:baseline;gap:9px;margin-bottom:3px;}
  .hp-dot{width:7px;height:7px;border-radius:50%;flex:none;transform:translateY(-1px);}
  .hp-wh h3{margin:0;font-family:var(--serif);font-size:16.5px;font-weight:600;
            letter-spacing:-.005em;line-height:1.3;}
  .hp-wt{font-size:15px;line-height:1.5;color:var(--ink2);margin:0;}

  /* ---------- background ---------- */
  .hp-sec{margin:42px 0 10px;}
  .hp-sec h2{font-family:var(--serif);font-size:21px;font-weight:600;letter-spacing:-.01em;
             color:var(--ink);margin:0;line-height:1.3;}
  .hp-bio{font-size:16px;line-height:1.62;color:var(--ink2);max-width:62ch;margin:0 0 11px;}

  /* ---------- links ---------- */
  /* the note about the name, behind a disclosure at the foot */
  .hp-about{margin:26px 0 0;font-family:var(--sans);}
  .hp-about summary{font-size:13px;color:var(--ink3);cursor:pointer;
                    list-style:none;display:inline-block;padding:2px 0;}
  .hp-about summary::-webkit-details-marker{display:none;}
  .hp-about summary::before{content:'+ ';font-weight:600;}
  .hp-about[open] summary::before{content:'\\2212\\00a0';}
  .hp-about summary:hover{color:var(--ink2);text-decoration:underline;}
  .hp-about p{font-family:var(--serif);font-size:15.5px;line-height:1.62;
              color:var(--ink2);max-width:62ch;margin:11px 0 0;}

  .hp-links{display:flex;flex-wrap:wrap;gap:8px 24px;margin:34px 0 0;
            padding-top:18px;border-top:1px solid var(--line);}
  .hp-links a{font-family:var(--sans);font-size:14px;font-weight:500;}

  @media (max-width:620px){
    .hp-top{flex-direction:column;gap:18px;}
    .hp-photo{width:138px;}
    .hp-name{font-size:26px;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  var HEADER = "https://gorthi-iittp.github.io/website/header.js?v=3";

  var NAME  = "Subrahmanyam Gorthi";
  var ROLE  = "Associate Professor, Department of Electrical Engineering<br>"
            + "Indian Institute of Technology Tirupati";

  var PHOTO = "https://gorthi-iittp.github.io/website/img/subrahmanyam-gorthi.jpg";

  var PITCH = [
    "I lead the <b>SAMIP Group</b> &mdash; Signal Analysis and Medical Image "
  + "Processing &mdash; where the work sits at the intersection of medical imaging, "
  + "machine learning and signal processing.",

    "A good deal of it works on the measured signal itself rather than only on the "
  + "reconstructed image: detecting haemorrhage from sinograms before reconstruction, "
  + "recovering volumes from sparse low-dose projections, unwrapping phase from noisy "
  + "interferometric data. The aim throughout is methods accurate enough to trust, "
  + "light enough to run inside a clinical workflow, and robust to the noise and "
  + "scarcity of real acquisitions."
  ];

  var WORK = [
    { k:"w1", h:"Reconstruction",
      t:"Low-dose CT and cone-beam CT, recovering diagnostic-quality volumes from "
      + "sparse and noisy projections." },
    { k:"w2", h:"Detection and segmentation",
      t:"Intracranial haemorrhage, and segmentation methods built for clinical "
      + "images rather than clean benchmarks." },
    { k:"w3", h:"Patient-specific design",
      t:"Cranial implant design worked out directly from a patient&rsquo;s own "
      + "imaging." },
    { k:"w4", h:"Signals and metrology",
      t:"Phase unwrapping for optical metrology and MRI, and deep learning methods "
      + "for EEG and speech." }
  ];

  var BIO = [
    "I joined IIT Tirupati in August 2016. Before that I was a Chief Engineer in the "
  + "health and medical equipment division of Samsung R&amp;D Institute, Bangalore, "
  + "and a postdoctoral fellow at <a href=\"https://hms.harvard.edu/\" target=\"_blank\" "
  + "rel=\"noopener\">Harvard Medical School</a> and "
  + "<a href=\"https://www.childrenshospital.org/\" target=\"_blank\" rel=\"noopener\">"
  + "Boston Children&rsquo;s Hospital</a>.",

    "My Ph.D., in medical image processing, is from "
  + "<a href=\"https://www.epfl.ch/\" target=\"_blank\" rel=\"noopener\">EPFL</a>, "
  + "Switzerland. Before that I took an M.Sc. (Engg.) in computational science at the "
  + "<a href=\"https://iisc.ac.in/\" target=\"_blank\" rel=\"noopener\">Indian Institute "
  + "of Science</a>, Bangalore, and a B.Tech. in electrical and electronics engineering "
  + "at Nagarjuna University."
  ];

  var ABOUT_LABEL = 'About the name and the mark';
  var ABOUT = [
    'SAMIP stands for Signal Analysis and Medical Image Processing. Said '
  + 'aloud it is \u0938\u092e\u0940\u092a, Sanskrit for <i>near</i>.',

    'The mark is the shape of a measurement: something above that sends, '
  + 'something below that receives, and between them the signal that passes. '
  + 'That is the diagram behind all of the group&rsquo;s work, whatever the signal '
  + 'is &mdash; an X-ray beam, a spoken word, the electrical activity of a brain. The arcs are navy for the '
    + 'instrument, the curve crimson for the signal.',

    'In computed tomography the two arcs are the gantry &mdash; the X-ray source and '
  + 'the detector array, sweeping one circle &mdash; and the curve is the sinogram '
  + 'trace, the path a single point in the body draws as the gantry rotates. '
  + 'The sinogram is what the scanner actually measures; recovering the image '
  + 'from it, in its many forms, is much of what the group works on. Read the '
    + 'curve another way and it is a person lying inside the gantry.'
  ];

  var LINKS = [
    ["Research",       "/research.html"],
    ["Publications",   "/publications.html"],
    ["Group members",  "/group-members.html"],
    ["Google Scholar", "https://scholar.google.co.in/citations?user=tun1yrcAAAAJ"],
    ["LinkedIn",       "https://www.linkedin.com/in/subrahmanyamgorthi"],
    ["IIT Tirupati",   "https://www.iittp.ac.in/"]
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

    var h = [];

    /* --- opening --- */
    h.push('<div class="hp-top">'
      + (PHOTO ? '<div class="hp-photo"><img src="' + PHOTO + '" alt="' + NAME + '" '
               +   'onerror="this.parentNode.style.display=\'none\'"></div>' : '')
      + '<div>'
      +   '<h1 class="hp-name">' + NAME + '</h1>'
      +   '<p class="hp-role">' + ROLE + '</p>'
      +   PITCH.map(function(p){ return '<p class="hp-pitch">' + p + '</p>'; }).join('')
      + '</div></div>');

    /* --- strands of work --- */
    if (WORK.length) {
      h.push('<div class="hp-work">' + WORK.map(function(w){
        return '<div class="hp-wi">'
          + '<div class="hp-wh">'
          +   '<span class="hp-dot" style="background:var(--' + w.k + ')"></span>'
          +   '<h3>' + w.h + '</h3></div>'
          + '<p class="hp-wt">' + w.t + '</p></div>';
      }).join('') + '</div>');
    }

    /* --- background --- */
    if (BIO.length) {
      h.push('<div class="hp-sec"><h2>Background</h2></div>');
      h.push(BIO.map(function(p){ return '<p class="hp-bio">' + p + '</p>'; }).join(''));
    }

    /* --- links --- */
    if (LINKS.length) {
      h.push('<div class="hp-links">' + LINKS.map(function(l){
        var ext = /^https?:/.test(l[1]);
        return '<a href="' + l[1] + '"' + (ext ? ' target="_blank" rel="noopener"' : '')
             + '>' + l[0] + ' &rarr;</a>';
      }).join('') + '</div>');
    }

    /* --- about the name and the mark --- */
    if (ABOUT.length) {
      h.push('<details class="hp-about"><summary>' + ABOUT_LABEL + '</summary>'
           + ABOUT.map(function(t){ return '<p>' + t + '</p>'; }).join('')
           + '</details>');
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
    if(!document.getElementById("hp-style")){
      var st = document.createElement("style");
      st.id = "hp-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("hp");
    if(!root){
      root = document.createElement("div");
      root.id = "hp";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "hp";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
