/* =====================================================================
   GROUP MEMBERS PAGE  -  gorthi-iittp.github.io/website/members.js

   Loaded by two lines in the Weebly Group Members page:

       <div id="gm"></div>
       <script src="https://gorthi-iittp.github.io/website/members.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   Every count on the page is worked out from the lists below, so they
   can never drift. Add a person, and the totals, the per-year counts
   and the opening sentence all follow by themselves.

   HEADER    the shared site header (the SAMIP lockup). Drawn by
             header.js; change the logo there, not here.
   INTRO     the line under the page title.

   CURRENT   everyone whose thesis or project is in progress. Each is
               [ degree, name, roll number, topic-or-"" ]
             Degree must be one of: PhD, MS, MTech, BTech.
             When someone finishes, move the line into the matching
             list below - that is the whole update.

   PHD, MS   completed theses. Each is
               { n:name, id:roll, t:thesis title,
                 w:"co-supervisor"  (optional),
                 f:"funded by ..."  (optional),
                 a:"award"          (optional) }

   MTECH     completed M.Tech. projects. Each is
   BTECH       [ years, name, note ]
             The note is optional: use it for a co-supervisor, or for
             a department other than EE, e.g. "ME, with Dr. ...".
             Order does not matter - the page groups by year itself,
             newest first. To add someone, add one line anywhere.

   STAFF     project staff. Each is [ name, role, dates ].

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .gm{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --phd:#257de0; --ms:#f47230; --mtech:#00b894; --btech:#f2a600;

    font-family:var(--serif); color:var(--ink); line-height:1.6;
    font-size:16px; -webkit-font-smoothing:antialiased;
    padding:0 8px;
  }
  .gm[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --phd:#338ced; --ms:#e76624; --mtech:#00a888; --btech:#d28e05;
  }
  .gm *{box-sizing:border-box;}

  /* ---------- masthead ---------- */
  .gm-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .gm-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;margin:0;
           text-wrap:balance;}

  /* ---------- counts ---------- */
  .gm-stats{display:flex;flex-wrap:wrap;background:var(--panel);border:1px solid var(--line);
            border-radius:4px;overflow:hidden;margin:26px 0 8px;}
  .gm-stat{flex:1 1 112px;padding:16px 20px;border-right:1px solid var(--line);}
  .gm-stat:last-child{border-right:none;}
  .gm-n{font-family:var(--serif);font-size:33px;line-height:1.05;font-weight:400;
        letter-spacing:-.015em;font-variant-numeric:lining-nums tabular-nums;color:var(--ink);}
  .gm-c{font-family:var(--sans);font-size:12px;color:var(--ink3);margin-top:6px;}
  .gm-c em{font-style:normal;display:block;font-size:11.5px;margin-top:2px;}

  /* ---------- section headings ---------- */
  .gm-sec{margin:46px 0 14px;}
  .gm-sec h2{font-family:var(--serif);font-size:21px;font-weight:600;letter-spacing:-.01em;
             color:var(--ink);margin:0 0 5px;line-height:1.3;}
  .gm-sec p{margin:0;font-size:15.5px;line-height:1.6;color:var(--ink2);max-width:54ch;}

  /* ---------- people now in the group ---------- */
  .gm-now{border:1px solid var(--line);border-radius:4px;overflow:hidden;}
  .gm-nrow{display:grid;grid-template-columns:150px 1fr;gap:3px 18px;align-items:baseline;
           padding:12px 16px;border-bottom:1px solid var(--line);}
  .gm-now .gm-nrow:last-child{border-bottom:none;}
  .gm-nrow:hover{background:var(--panel);}
  .gm-deg{font-family:var(--sans);font-size:12.5px;font-weight:600;}
  .gm-nm{font-size:16.5px;line-height:1.4;}
  .gm-id{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-left:7px;}
  .gm-topic{display:block;font-size:15px;color:var(--ink2);line-height:1.5;margin-top:1px;}

  /* ---------- completed theses ---------- */
  .gm-th{padding:13px 8px;margin:0 -8px;border-bottom:1px solid var(--line);border-radius:3px;}
  .gm-th:hover{background:var(--panel);}
  .gm-tt{font-size:16px;line-height:1.5;color:var(--ink2);margin-top:2px;}
  .gm-note{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:3px;}
  .gm-award{font-family:var(--sans);font-size:11px;font-weight:600;padding:1px 8px;
            border-radius:9px;color:#fff;background:var(--ms);margin-left:7px;
            white-space:nowrap;}

  /* ---------- year-grouped alumni ---------- */
  .gm-yr{display:grid;grid-template-columns:138px 1fr;gap:3px 20px;
         padding:12px 8px;margin:0 -8px;border-radius:3px;border-bottom:1px solid var(--line);}
  .gm-yr:hover{background:var(--panel);}
  .gm-yl{font-family:var(--sans);font-size:13.5px;font-weight:600;color:var(--ink2);
         padding-top:2px;}
  .gm-yl em{display:block;font-style:normal;font-size:12px;font-weight:400;
            color:var(--ink3);margin-top:1px;}
  .gm-yn{font-size:15.5px;line-height:1.55;}
  .gm-yn .w{font-family:var(--sans);color:var(--ink3);font-size:12.5px;font-style:italic;}

  /* ---------- staff ---------- */
  .gm-staff{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;
            padding:10px 8px;margin:0 -8px;border-bottom:1px solid var(--line);}
  .gm-staff:hover{background:var(--panel);}
  .gm-sr{font-family:var(--sans);font-size:12.5px;color:var(--ink3);}
  .gm-sd{margin-left:auto;font-family:var(--sans);font-size:12.5px;color:var(--ink3);
         font-variant-numeric:tabular-nums;white-space:nowrap;}

  @media (max-width:620px){
    .gm-h1{font-size:28px;} .gm-n{font-size:28px;}
    .gm-yr,.gm-nrow{grid-template-columns:1fr;gap:2px;}
    .gm-sd{margin-left:0;width:100%;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  var HEADER = "https://gorthi-iittp.github.io/website/header.js?v=3";

  var INTRO  = "Students and project staff of the group, in the Department of "
             + "Electrical Engineering, IIT Tirupati.";

  /* ---------- in progress ---------- */
  var CURRENT = [
    ["PhD",   "N Sateesh Kedarnath Kumar",     "EE26D506", ""],
    ["MS",    "Yeleswarapu L S S Vyshnavi",    "EE26S514", ""],
    ["MS",    "M Srihari",                     "EE25S512", ""],
    ["MS",    "Padi Aravind Kumar",            "EE25S515", ""],
    ["MTech", "G Archana",                     "EE25M307", ""],
    ["BTech", "Rahul Joji",                    "EE23B064", ""]
  ];

  /* ---------- completed doctoral theses ---------- */
  var PHD = [
    { n:"C. Sindhura", id:"EE18D504",
      t:"Sinogram and CT-based Deep Learning Methods for Intracranial Hemorrhage Diagnosis" },
    { n:"Krishna Sumanth Vengala", id:"EE20D501",
      t:"Novel Deep Learning based Phase Unwrapping Approaches for Optical Metrology and MRI",
      w:"Dr. Ramakrishna Gorthi" }
  ];

  /* ---------- completed M.S. (Research) theses ---------- */
  var MS = [
    { n:"Alavala Sasidhar Reddy", id:"EE22S501",
      t:"Development of Vision Transformer-based Pipelines for Improved Medical Diagnosis" },
    { n:"N. Santhan Kumar Reddy", id:"EE19S001",
      t:"Speech Enhancement using New Deep Learning Methods",
      f:"Analog Devices India, Bangalore" },
    { n:"Sameer Ranjan Sahu", id:"EE18S502",
      t:"Detection and Anticipation of Epileptic Seizures using Spectrogram-based Deep Learning Methods",
      w:"Dr. Ramakrishna Gorthi" },
    { n:"Jagadeesh Kumar M.", id:"EE17MS003",
      t:"3D Profiling of Objects using Novel Circular Fringe Projection Method",
      w:"Dr. Ramakrishna Gorthi" },
    { n:"Spoorthi GE", id:"EE17MS005",
      t:"Novel Phase Unwrapping Techniques based on Deep Learning Frameworks",
      a:"Best M.S. Thesis Award" }
  ];

  /* ---------- completed M.Tech. projects ---------- */
  var MTECH = [
    ["2024-2026", "Palivela Sanjana"],
    ["2024-2026", "Rajit Billowria"],
    ["2024-2026", "Ravi Raushan Kumar"],
    ["2023-2025", "Yallasiri Nani"],
    ["2022-2024", "Jibitesh Saha"],
    ["2022-2024", "Janapati Vineela Devi"],
    ["2022-2024", "Pawan Kumar"],
    ["2021-2023", "Pedasingu Rajesh"],
    ["2021-2023", "Gummadi Veda Sai Ram"],
    ["2021-2023", "Major Ajit Singh Balyan"],
    ["2020-2022", "Harsha Vardhan"],
    ["2020-2022", "B Madan Kumar"],
    ["2020-2022", "K Niharika"],
    ["2019-2021", "Nangigadda Waheed"],
    ["2018-2020", "D. Roja Ramani"],
    ["2018-2020", "Amol Chaudhari"],
    ["2018-2020", "Archana Ramachandran"],
    ["2018-2020", "Ch. Karun Kumar", "with Dr. Degala Venkata Kiran"]
  ];

  /* ---------- completed B.Tech. projects ---------- */
  var BTECH = [
    ["2022-2026", "Minchala Deny Kumar Reddy"],
    ["2022-2026", "Korla Sai Venkat"],
    ["2022-2026", "Majji Samuel"],
    ["2022-2026", "Makthala Susank"],
    ["2022-2026", "Pasumarthi Niharika"],
    ["2022-2026", "S Tharun"],
    ["2022-2026", "Thangellamudi Harshitha"],
    ["2022-2026", "Vadhri Pallavi"],
    ["2022-2026", "Yakkanti Sharan Sriram Reddy"],
    ["2021-2025", "Akkisetti Jaya Prakash"],
    ["2021-2025", "Chinni Mohith Surya"],
    ["2021-2025", "Maduri Adithya Vardhan Reddy"],
    ["2021-2025", "Polu Lohith Reddy"],
    ["2021-2025", "Macherla Srihari"],
    ["2021-2025", "Kata Venkata Sai Pranav Reddy"],
    ["2020-2024", "Sushant Dhanraj Nasare"],
    ["2020-2024", "Sanket Suresh Wathore"],
    ["2020-2024", "S. B. N. V. Sai Dattu"],
    ["2020-2024", "S. Krithi Shailya"],
    ["2019-2023", "Cheekatla Niranjan"],
    ["2019-2023", "Kangala Rithvik"],
    ["2019-2023", "Mohd Osama"],
    ["2019-2023", "Rohith Yerra"],
    ["2018-2022", "Nuthakki Nishanth"],
    ["2018-2022", "Prabhat Reddy"],
    ["2018-2022", "Yash D. Kopulwar"],
    ["2017-2021", "Mohammad Al Fahim K"],
    ["2017-2021", "Tadwai Giridhar Reddy"],
    ["2017-2021", "Shashwat Pathak",   "with Dr. Degala Venkata Kiran"],
    ["2017-2021", "A V Sai Pavan",     "with Dr. Degala Venkata Kiran"],
    ["2017-2021", "Anirudh Sampath Madhvacharyula", "ME, with Dr. N Venkaiah"],
    ["2017-2021", "Sabari Sekhar R",   "ME, with Dr. Degala Venkata Kiran"],
    ["2017-2021", "T H Surya Prakash", "ME, with Dr. Degala Venkata Kiran"],
    ["2016-2020", "Parth Dhabalia"],
    ["2016-2020", "R. Sai Chander"],
    ["2016-2020", "G. Sai Priyatham"],
    ["2015-2019", "T. Sai Ritesh"],
    ["2015-2019", "G K Akhil Bharadwaj"]
  ];

  /* ---------- project staff ---------- */
  var STAFF = [
    ["Medha Chippa",        "Project Associate", "Sep 2024 - Sep 2025"],
    ["Archana Ramachandran","Project Associate", "July - December 2020"]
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

    var LABEL = { PhD:"Ph.D.", MS:"M.S. (Research)",
                  MTech:"M.Tech.", BTech:"B.Tech." };
    var SLOT  = { PhD:"phd", MS:"ms", MTech:"mtech", BTech:"btech" };

    function nowCount(d){
      return CURRENT.filter(function(c){ return c[0] === d; }).length;
    }

    /* counts are derived, never typed in */
    var STATS = [
      ["PhD",   PHD.length   + nowCount("PhD")],
      ["MS",    MS.length    + nowCount("MS")],
      ["MTech", MTECH.length + nowCount("MTech")],
      ["BTech", BTECH.length + nowCount("BTech")]
    ];
    var done = PHD.length + MS.length + MTECH.length + BTECH.length;

    /* earliest year anywhere in the lists, for the opening sentence */
    var since = BTECH.concat(MTECH).reduce(function(y,r){
      var s = parseInt(r[0], 10);
      return (!y || s < y) ? s : y;
    }, 0);

    /* group a [years, name, note] list by year, newest first */
    function byYear(list){
      var keys = [], map = {};
      list.forEach(function(r){
        if (!map[r[0]]) { map[r[0]] = []; keys.push(r[0]); }
        map[r[0]].push(r);
      });
      keys.sort(function(a,b){ return parseInt(b,10) - parseInt(a,10); });
      return keys.map(function(k){ return { y:k, people:map[k] }; });
    }

    function yearBlock(list){
      return byYear(list).map(function(g){
        return '<div class="gm-yr">'
          + '<div class="gm-yl">' + g.y
          +   '<em>' + g.people.length + (g.people.length === 1 ? ' student' : ' students')
          +   '</em></div>'
          + '<div class="gm-yn">' + g.people.map(function(p){
                return p[1] + (p[2] ? ' <span class="w">(' + p[2] + ')</span>' : '');
              }).join('<br>') + '</div>'
          + '</div>';
      }).join('');
    }

    function thesisBlock(list){
      return list.map(function(p){
        var notes = [];
        if (p.w) notes.push('Co-supervised with ' + p.w);
        if (p.f) notes.push('Funded by ' + p.f);
        return '<div class="gm-th">'
          + '<div class="gm-nm">' + p.n + '<span class="gm-id">' + p.id + '</span>'
          +   (p.a ? '<span class="gm-award">' + p.a + '</span>' : '') + '</div>'
          + '<div class="gm-tt">' + p.t + '</div>'
          + (notes.length ? '<div class="gm-note">' + notes.join(' &middot; ') + '</div>' : '')
          + '</div>';
      }).join('');
    }

    function section(title, note){
      return '<div class="gm-sec"><h2>' + title + '</h2>'
           + (note ? '<p>' + note + '</p>' : '') + '</div>';
    }

    var h = [];

    h.push('<h1 class="gm-h1">Group Members</h1>');
    h.push('<p class="gm-lede">' + INTRO + ' ' + done + ' students have completed a thesis '
         + 'or project with the group since ' + since + ', and ' + CURRENT.length
         + ' more are in progress.</p>');

    h.push('<div class="gm-stats">' + STATS.map(function(s){
      return '<div class="gm-stat"><div class="gm-n">' + s[1] + '</div>'
           + '<div class="gm-c">' + LABEL[s[0]]
           + '<em>' + nowCount(s[0]) + ' in progress</em></div></div>';
    }).join('') + '</div>');

    /* --- in the group now --- */
    h.push(section('In progress'));
    h.push('<div class="gm-now">' + CURRENT.map(function(c){
      return '<div class="gm-nrow">'
        + '<div class="gm-deg" style="color:var(--' + SLOT[c[0]] + ')">'
        +   LABEL[c[0]] + '</div>'
        + '<div><span class="gm-nm">' + c[1] + '</span>'
        +   '<span class="gm-id">' + c[2] + '</span>'
        +   (c[3] ? '<span class="gm-topic">' + c[3] + '</span>' : '') + '</div>'
        + '</div>';
    }).join('') + '</div>');

    /* --- completed theses --- */
    h.push(section('Doctoral theses',
      'Completed Ph.D. theses, with the title as submitted.'));
    h.push(thesisBlock(PHD));

    h.push(section('M.S. (Research) theses'));
    h.push(thesisBlock(MS));

    /* --- completed projects --- */
    h.push(section('M.Tech. projects',
      MTECH.length + ' completed projects, newest first.'));
    h.push(yearBlock(MTECH));

    h.push(section('B.Tech. projects',
      BTECH.length + ' completed projects. Students are from Electrical '
      + 'Engineering unless the entry says otherwise.'));
    h.push(yearBlock(BTECH));

    /* --- staff --- */
    h.push(section('Project staff'));
    h.push(STAFF.map(function(s){
      return '<div class="gm-staff"><span class="gm-nm">' + s[0] + '</span>'
        + '<span class="gm-sr">' + s[1] + '</span>'
        + '<span class="gm-sd">' + s[2] + '</span></div>';
    }).join(''));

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
    if(!document.getElementById("gm-style")){
      var st = document.createElement("style");
      st.id = "gm-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("gm");
    if(!root){
      root = document.createElement("div");
      root.id = "gm";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "gm";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
