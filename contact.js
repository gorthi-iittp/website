/* =====================================================================
   CONTACT PAGE  -  gorthi-iittp.github.io/website/contact.js

   Loaded by two lines in the Weebly Contact page:

       <div id="ct"></div>
       <script src="https://gorthi-iittp.github.io/website/contact.js?v=1"></script>

   NOTE: this replaces the address and email blocks only. The Weebly
   contact form is a Weebly element and cannot be drawn from here -
   leave it where it is, below this embed.

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   HEADER    the shared site header (the SAMIP lockup). Drawn by
             header.js; change the logo there, not here.
   INTRO     the line under the page title.

   WHO       name, role, department, institute.
   OFFICE    room and building.
   POST      the postal address, one array entry per line.

   USER,     the two halves of the email address. They are joined at
   HOST      the last moment, so the finished address never sits in the
             page as plain text for an address harvester to read, but
             the link still works for a person. Keep them apart.

   PHONE     a telephone number, or "" for none. Shown as a tel: link.

   LINKS     profile links. Each is [ label, address ]. Add Google
             Scholar, ORCID, GitHub or the group page here as you get
             them; the row appears only if the list has something in it.

   NOTE      a closing paragraph, or "" for none. A good place to say
             what you want from someone writing to you about a
             position, so that you answer the same question once
             instead of fifty times.

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .ct{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --accent:#257de0;

    font-family:var(--serif); color:var(--ink); line-height:1.6;
    font-size:16px; -webkit-font-smoothing:antialiased;
    padding:0 8px;
  }
  .ct[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --accent:#6aabf1;
  }
  .ct *{box-sizing:border-box;}
  .ct a{color:var(--accent);text-decoration:none;}
  .ct a:hover{text-decoration:underline;}

  /* ---------- masthead ---------- */
  .ct-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .ct-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;margin:0;
           text-wrap:balance;}

  /* ---------- the card ---------- */
  .ct-card{border:1px solid var(--line);border-radius:4px;overflow:hidden;
           margin:26px 0 0;max-width:680px;}
  .ct-row{display:grid;grid-template-columns:118px 1fr;gap:3px 20px;
          padding:13px 18px;border-bottom:1px solid var(--line);align-items:baseline;}
  .ct-card .ct-row:last-child{border-bottom:none;}
  .ct-row:hover{background:var(--panel);}
  .ct-k{font-family:var(--sans);font-size:12.5px;font-weight:600;color:var(--ink3);
        padding-top:3px;}
  .ct-v{font-size:16px;line-height:1.55;}
  .ct-v b{font-weight:600;}
  .ct-v em{font-style:normal;display:block;font-size:15px;color:var(--ink2);margin-top:1px;}
  .ct-v .sub{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:3px;
             display:block;}
  .ct-links{display:flex;flex-wrap:wrap;gap:6px 20px;}
  .ct-links a{font-family:var(--sans);font-size:14px;font-weight:500;}

  .ct-note{font-size:16px;line-height:1.6;color:var(--ink2);max-width:60ch;
           margin:26px 0 0;border-left:3px solid var(--accent);background:var(--panel);
           padding:14px 18px;border-radius:0 4px 4px 0;}

  @media (max-width:620px){
    .ct-h1{font-size:28px;}
    .ct-row{grid-template-columns:1fr;gap:2px;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  var HEADER = "https://gorthi-iittp.github.io/website/header.js?v=3";

  var INTRO  = "Write by email, or use the form below.";

  var WHO = {
    name: "Dr. Subrahmanyam Gorthi",
    role: "Associate Professor",
    dept: "Department of Electrical Engineering",
    inst: "Indian Institute of Technology Tirupati"
  };

  var OFFICE = "AB1-213, Academic Building-1";

  var POST = [
    "Yerpedu &ndash; Venkatagiri Road, Yerpedu Post",
    "Tirupati District &ndash; 517619",
    "Andhra Pradesh, India"
  ];

  /* joined only when the link is built - keep these two apart */
  var USER = "s.gorthi";
  var HOST = "iittp.ac.in";

  var PHONE = "";          /* e.g. "+91 98453 69638"; "" shows no row */

  var LINKS = [
    ["LinkedIn", "https://www.linkedin.com/in/subrahmanyamgorthi"]
    /* ["Google Scholar", "https://scholar.google.com/citations?user=..."], */
    /* ["ORCID",          "https://orcid.org/0000-...."],                   */
  ];

  var NOTE = "";
  /* Example, if you want to head off the commonest email you get:

     var NOTE = "Writing about a position? Please say which area of the "
              + "group&rsquo;s work interests you and why, and attach a CV. "
              + "I read every message, but a note that could have been "
              + "sent to anyone will not get a reply.";                   */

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

    var addr = USER + String.fromCharCode(64) + HOST;

    function row(k, v){
      return '<div class="ct-row"><div class="ct-k">' + k + '</div>'
           + '<div class="ct-v">' + v + '</div></div>';
    }

    var h = [];
    h.push('<h1 class="ct-h1">Contact</h1>');
    h.push('<p class="ct-lede">' + INTRO + '</p>');

    var rows = [];

    rows.push(row('Email', '<a href="mailto:' + addr + '">' + addr + '</a>'));

    if (PHONE) {
      rows.push(row('Phone',
        '<a href="tel:' + PHONE.replace(/[^+0-9]/g, '') + '">' + PHONE + '</a>'));
    }

    rows.push(row('Office',
      '<b>' + WHO.name + '</b>'
      + '<em>' + WHO.role + ', ' + WHO.dept + '</em>'
      + '<span class="sub">' + OFFICE + '</span>'));

    rows.push(row('Address',
      WHO.inst + '<em>' + POST.join('<br>') + '</em>'));

    if (LINKS.length) {
      rows.push(row('Elsewhere', '<div class="ct-links">' + LINKS.map(function(l){
        return '<a href="' + l[1] + '" target="_blank" rel="noopener">'
             + l[0] + ' &rarr;</a>';
      }).join('') + '</div>'));
    }

    h.push('<div class="ct-card">' + rows.join('') + '</div>');

    if (NOTE) h.push('<p class="ct-note">' + NOTE + '</p>');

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
    if(!document.getElementById("ct-style")){
      var st = document.createElement("style");
      st.id = "ct-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("ct");
    if(!root){
      root = document.createElement("div");
      root.id = "ct";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "ct";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
