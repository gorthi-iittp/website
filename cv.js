/* =====================================================================
   CV PAGE  -  gorthi-iittp.github.io/website/cv.js

   Loaded by two lines in the Weebly CV page:

       <div id="cv"></div>
       <script src="https://gorthi-iittp.github.io/website/cv.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   HEADER    the shared site header (the SAMIP lockup). Drawn by
             header.js; change the logo there, not here.
   INTRO     the line under the page title.

   EDUCATION the degrees, newest first. Each is
   POSITIONS the posts held, newest first. Each is
               { when:  the period, as it should read
                 what:  the degree or the role
                 where: institution, department, place
                 who:   supervisor, or "" }

   PUBS      the three publication counts. These are the only numbers
             on the page that are typed rather than worked out, and the
             same figures appear on the Publications page - so when a
             paper comes out, change them in BOTH places, or the two
             pages will disagree.

   REVIEWS   the line introducing the journal list.
   JOURNALS  the journals reviewed for.
   VENUES    a closing line about conference reviewing, or "".

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .cv{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --edu:#257de0; --pos:#f47230; --pub:#00b894; --act:#f2a600;
    --link:#1b64be;

    font-family:var(--serif); color:var(--ink); line-height:1.6;
    font-size:16px; -webkit-font-smoothing:antialiased;
    padding:0 8px;
  }
  .cv[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --edu:#338ced; --pos:#e76624; --pub:#00a888; --act:#d28e05; --link:#6aabf1;
  }
  .cv *{box-sizing:border-box;}
  .cv a{color:var(--link);text-decoration:none;}
  .cv a:hover{text-decoration:underline;}

  /* ---------- masthead ---------- */
  .cv-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .cv-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;margin:0;
           text-wrap:balance;}

  /* ---------- section headings ---------- */
  .cv-sec{display:flex;align-items:baseline;gap:10px;margin:42px 0 6px;
          padding-bottom:8px;border-bottom:1px solid var(--line);}
  .cv-dot{width:8px;height:8px;border-radius:50%;flex:none;transform:translateY(-1px);}
  .cv-sec h2{margin:0;font-family:var(--serif);font-size:21px;font-weight:600;
             letter-spacing:-.01em;line-height:1.3;color:var(--ink);}
  .cv-n{margin-left:auto;font-family:var(--sans);font-size:12.5px;color:var(--ink3);}

  /* ---------- entries ---------- */
  .cv-row{display:grid;grid-template-columns:168px 1fr;gap:3px 20px;
          padding:13px 8px;margin:0 -8px;border-radius:3px;
          border-bottom:1px solid var(--line);}
  .cv-row:last-of-type{border-bottom:none;}
  .cv-row:hover{background:var(--panel);}
  .cv-when{font-family:var(--sans);font-size:13.5px;font-weight:600;color:var(--ink2);
           padding-top:3px;font-variant-numeric:tabular-nums;}
  .cv-what{font-size:17px;font-weight:600;line-height:1.35;letter-spacing:-.005em;}
  .cv-where{font-size:15.5px;line-height:1.5;color:var(--ink2);margin-top:2px;}
  .cv-who{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:3px;}

  /* ---------- publication counts ---------- */
  .cv-pubs{display:flex;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);
           border-radius:4px;overflow:hidden;margin:18px 0 12px;}
  .cv-pub{flex:1 1 128px;padding:16px 20px;border-right:1px solid var(--line);}
  .cv-pub:last-child{border-right:none;}
  .cv-pn{font-family:var(--serif);font-size:33px;line-height:1.05;font-weight:400;
         letter-spacing:-.015em;font-variant-numeric:lining-nums tabular-nums;}
  .cv-pc{font-family:var(--sans);font-size:12px;color:var(--ink3);margin-top:6px;}
  .cv-more{font-family:var(--sans);font-size:14px;font-weight:500;}

  /* ---------- reviewing ---------- */
  .cv-jl{margin:16px 0 0;padding:0;list-style:none;
         columns:2;column-gap:34px;}
  .cv-jl li{font-size:15.5px;line-height:1.5;color:var(--ink2);
            padding:4px 0;break-inside:avoid;}
  .cv-venues{font-size:15.5px;line-height:1.55;color:var(--ink2);margin:14px 0 0;}

  @media (max-width:620px){
    .cv-h1{font-size:28px;} .cv-pn{font-size:28px;}
    .cv-row{grid-template-columns:1fr;gap:2px;}
    .cv-jl{columns:1;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  var HEADER = "https://gorthi-iittp.github.io/website/header.js?v=3";

  var INTRO  = "Education, posts held, and academic activities.";

  var EDUCATION = [
    { when:"Oct 2008 &ndash; May 2013",
      what:"Ph.D. in Medical Imaging",
      where:"Signal Processing Laboratory (LTS5), EPFL, Lausanne, Switzerland",
      who:"Prof. Jean-Philippe Thiran" },

    { when:"2003 &ndash; 2005",
      what:"M.Sc. (Engg.) in Computational Science",
      where:"Supercomputer Education and Research Centre (SERC), "
          + "Indian Institute of Science, Bangalore",
      who:"Dr. Atanu Mohanty" },

    { when:"1998 &ndash; 2002",
      what:"B.Tech. in Electrical and Electronics Engineering",
      where:"V.R. Siddhartha Engineering College, Nagarjuna University, "
          + "Andhra Pradesh, India",
      who:"" }
  ];

  var POSITIONS = [
    { when:"Jan 2024 &ndash; present",
      what:"Associate Professor",
      where:"Department of Electrical Engineering, IIT Tirupati, "
          + "Andhra Pradesh, India", who:"" },

    { when:"Aug 2016 &ndash; Dec 2023",
      what:"Assistant Professor",
      where:"Department of Electrical Engineering, IIT Tirupati, "
          + "Andhra Pradesh, India", who:"" },

    { when:"May 2015 &ndash; Aug 2016",
      what:"Chief Engineer",
      where:"Health and Medical Equipment (HME) Division, "
          + "Samsung R&amp;D Institute India, Bangalore", who:"" },

    { when:"Nov 2013 &ndash; Apr 2015",
      what:"Postdoctoral Research Fellow",
      where:"Computational Radiology Laboratory, Harvard Medical School and "
          + "Boston Children&rsquo;s Hospital, Boston, USA",
      who:"Prof. Simon Warfield" },

    { when:"May 2013 &ndash; Aug 2013",
      what:"Postdoctoral Research Fellow",
      where:"Signal Processing Laboratory (LTS5), EPFL, Lausanne, Switzerland",
      who:"Prof. Jean-Philippe Thiran" },

    { when:"Sep 2007 &ndash; Oct 2008",
      what:"Research Assistant",
      where:"Signal Processing Laboratory (LTS5), EPFL, Lausanne, Switzerland",
      who:"Prof. Jean-Philippe Thiran" },

    { when:"Jul 2006 &ndash; Aug 2007",
      what:"Software Engineer",
      where:"SoftJin Technologies Pvt. Ltd., Bangalore", who:"" },

    { when:"Jan 2006 &ndash; Jun 2006",
      what:"Research Assistant",
      where:"Supercomputer Education and Research Centre (SERC), "
          + "Indian Institute of Science, Bangalore",
      who:"Dr. Atanu Mohanty" }
  ];

  /* The same three figures appear on the Publications page.
     When a paper comes out, change them in BOTH places.            */
  var PUBS = [
    [17, "Peer-reviewed<br>journal papers"],
    [27, "Conference<br>papers"],
    [ 1, "Book<br>chapter"]
  ];
  var PUBS_PAGE = "/publications.html";

  var JOURNALS = [
    "IEEE Transactions on Image Processing",
    "IEEE Transactions on Medical Imaging",
    "IEEE Transactions on Signal Processing",
    "Medical Image Analysis",
    "The Visual Computer",
    "Applied Optics",
    "IET Computer Vision"
  ];

  var REVIEWS = "Reviewer for the following journals:";
  var VENUES  = "Also a reviewer for conferences in medical imaging.";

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

    function section(slot, title, count){
      return '<div class="cv-sec">'
        + '<span class="cv-dot" style="background:var(--' + slot + ')"></span>'
        + '<h2>' + title + '</h2>'
        + (count ? '<span class="cv-n">' + count + '</span>' : '')
        + '</div>';
    }

    function entries(list){
      return list.map(function(e){
        return '<div class="cv-row">'
          + '<div class="cv-when">' + e.when + '</div>'
          + '<div>'
          +   '<div class="cv-what">' + e.what + '</div>'
          +   '<div class="cv-where">' + e.where + '</div>'
          +   (e.who ? '<div class="cv-who">Supervisor: ' + e.who + '</div>' : '')
          + '</div></div>';
      }).join('');
    }

    var h = [];
    h.push('<h1 class="cv-h1">Curriculum Vitae</h1>');
    h.push('<p class="cv-lede">' + INTRO + '</p>');

    h.push(section('edu', 'Education',
      EDUCATION.length + (EDUCATION.length === 1 ? ' degree' : ' degrees')));
    h.push(entries(EDUCATION));

    h.push(section('pos', 'Positions',
      POSITIONS.length + (POSITIONS.length === 1 ? ' post' : ' posts')));
    h.push(entries(POSITIONS));

    h.push(section('pub', 'Publications'));
    h.push('<div class="cv-pubs">' + PUBS.map(function(p){
      return '<div class="cv-pub"><div class="cv-pn">' + p[0] + '</div>'
           + '<div class="cv-pc">' + p[1] + '</div></div>';
    }).join('') + '</div>');
    h.push('<a class="cv-more" href="' + PUBS_PAGE + '">'
         + 'The full list is on the Publications page &rarr;</a>');

    h.push(section('act', 'Academic Activities'));
    if (REVIEWS) h.push('<p class="cv-venues" style="margin-top:14px">'
                      + REVIEWS + '</p>');
    h.push('<ul class="cv-jl">' + JOURNALS.map(function(j){
      return '<li>' + j + '</li>';
    }).join('') + '</ul>');
    if (VENUES) h.push('<p class="cv-venues">' + VENUES + '</p>');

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
    if(!document.getElementById("cv-style")){
      var st = document.createElement("style");
      st.id = "cv-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("cv");
    if(!root){
      root = document.createElement("div");
      root.id = "cv";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "cv";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
