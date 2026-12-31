/* =====================================================================
   RESEARCH PAGE  -  gorthi-iittp.github.io/website/research.js

   Loaded by two lines in the Weebly Research page:

       <div id="rp"></div>
       <script src="https://gorthi-iittp.github.io/website/research.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   PITCH     the opening paragraphs. Plain sentences; one string each.
   HEADER    the shared site header (the SAMIP lockup). It is drawn by
             header.js, so the logo lives in one file only - change it
             there, not here. Set to '' to leave the header off.
   THEMES    the research areas, in the order they appear. Each has:
               k      a short key, also the colour slot (see CSS)
               title  the heading
               body   one paragraph
               papers representative work: t=title, v=venue, y=year
             To add a theme, copy a block and add a matching colour
             variable in the CSS. To reorder, move the block.
   ABOUT     the note at the foot explaining the name and the mark. It
             sits behind a disclosure, so it costs the page nothing until
             somebody wants it. Set ABOUT to '' to leave it out.
   LINKS     the row of links at the foot of the page.

   Paper titles are quoted as published, so they keep US spelling
   ("hemorrhage") while the surrounding prose is British. That is
   deliberate - do not "fix" one to match the other.

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .rp{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --t1:#257de0; --t2:#f47230; --t3:#00b894;
    --t4:#f2a600; --t5:#ee7fac; --t6:#008a17;
    --link:#1b64be;

    font-family:var(--serif); color:var(--ink); line-height:1.62;
    font-size:16px; -webkit-font-smoothing:antialiased;
  }
  .rp[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --t1:#338ced; --t2:#e76624; --t3:#00a888;
    --t4:#d28e05; --t5:#e24d8b; --t6:#0aac23;
    --link:#6aabf1;
  }
  .rp *{box-sizing:border-box;}
  .rp a{color:var(--link);text-decoration:none;}
  .rp a:hover{text-decoration:underline;}

  /* ---------- masthead ---------- */
  .rp-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .rp-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;
           margin:0 0 13px;text-wrap:balance;}
  .rp-lede.sub{font-size:16.5px;}

  /* ---------- themes ---------- */
  .rp-sec{font-family:var(--serif);font-size:21px;font-weight:600;letter-spacing:-.01em;
          color:var(--ink);margin:48px 0 4px;line-height:1.3;}
  .rp-theme{margin:26px 0 0;}
  .rp-th{display:flex;align-items:baseline;gap:10px;margin-bottom:7px;}
  .rp-dot{width:8px;height:8px;border-radius:50%;flex:none;transform:translateY(-2px);}
  .rp-th h3{margin:0;font-family:var(--serif);font-size:17.5px;font-weight:600;
            letter-spacing:-.008em;line-height:1.32;}
  .rp-body{font-size:16.5px;line-height:1.62;color:var(--ink2);max-width:40em;margin:0 0 11px;}
  .rp-papers{list-style:none;padding:0;margin:0 0 0 18px;max-width:42em;}
  .rp-papers li{font-family:var(--sans);font-size:13px;line-height:1.5;color:var(--ink2);
                margin-bottom:5px;padding-left:13px;position:relative;}
  .rp-papers li::before{content:"";position:absolute;left:0;top:8px;width:5px;height:1px;
                        background:var(--ink3);}
  .rp-papers .v{color:var(--ink3);font-style:italic;}

  /* ---------- footer links ---------- */
  /* the note about the name, behind a disclosure at the foot */
  .rp-about{margin:26px 0 0;font-family:var(--sans);}
  .rp-about summary{font-size:13px;color:var(--ink3);cursor:pointer;
                    list-style:none;display:inline-block;padding:2px 0;}
  .rp-about summary::-webkit-details-marker{display:none;}
  .rp-about summary::before{content:'+ ';font-weight:600;}
  .rp-about[open] summary::before{content:'\\2212\\00a0';}
  .rp-about summary:hover{color:var(--ink2);text-decoration:underline;}
  .rp-about p{font-family:var(--serif);font-size:15.5px;line-height:1.62;
              color:var(--ink2);max-width:62ch;margin:11px 0 0;}

  .rp-more{display:flex;flex-wrap:wrap;gap:10px 26px;margin:46px 0 0;
           padding-top:20px;border-top:1px solid var(--line);}
  .rp-more a{font-family:var(--sans);font-size:14px;font-weight:500;}
  .rp-more span{font-family:var(--sans);font-size:13px;color:var(--ink3);
                display:block;font-weight:400;margin-top:1px;}

  @media (max-width:620px){
    .rp-h1{font-size:28px;}
    .rp-lede{font-size:16.5px;}
    .rp-th h3{font-size:18px;}
  }
`;

/* ========================= EDIT FROM HERE ========================= */

var PITCH = [
  'The group&rsquo;s research lies at the intersection of medical imaging, machine '
+ 'learning and signal processing. A good deal of it works on the measured signal itself '
+ 'rather than only on the reconstructed image &mdash; detecting haemorrhage from '
+ 'sinograms before reconstruction, recovering volumes from sparse low-dose '
+ 'projections, unwrapping phase from noisy interferometric data.',

  'The aim throughout is methods that are accurate, light enough to run inside a '
+ 'clinical workflow, and robust to the noise and scarcity of real acquisitions.'
];

/* The header (the SAMIP lockup) is drawn by header.js, so its markup and
   the logo URLs live in ONE file and this page needs ONE embed. Change
   the logo there, not here. Set HEADER to '' to leave the header off.  */
var HEADER = 'https://gorthi-iittp.github.io/website/header.js?v=3';

var THEMES = [
  { k:'t1', title:'Low-dose and cone-beam CT reconstruction',
    body:'Reducing radiation dose means fewer and noisier projections, and classical '
       + 'reconstruction degrades sharply as they are removed. We develop deep learning '
       + 'methods that recover diagnostic-quality volumes from sparse, low-dose cone-beam '
       + 'acquisitions, working in the sinogram domain as well as the image domain.',
    papers:[
      {t:'Advancing the frontiers of deep learning for low-dose 3D cone-beam CT reconstruction',
       v:'IEEE Open Journal of Signal Processing', y:2025},
      {t:'3D CBCT challenge 2024: improved cone beam CT reconstruction using SwinIR-based sinogram and image enhancement',
       v:'ICASSP', y:2024}
    ]},

  { k:'t2', title:'Detection and segmentation in clinical images',
    body:'Automated reading of clinical scans, with emphasis on findings where time '
       + 'matters. Recent work detects and classifies intracranial haemorrhage directly '
       + 'from sinograms, before an image is ever reconstructed, and segments liver '
       + 'tumours, teeth in panoramic X-rays and bleeding in capsule endoscopy. Two '
       + 'concerns recur: the severe class imbalance of medical data, where the finding '
       + 'of interest occupies a tiny fraction of the image, and knowing when a '
       + 'model&rsquo;s output should not be trusted.',
    papers:[
      {t:'Fully automated sinogram-based deep learning model for detection and classification of intracranial hemorrhage',
       v:'Medical Physics', y:2024},
      {t:'Certainty in uncertainty! An improved GI bleeding detection pipeline with uncertainty estimation',
       v:'ICVGIP', y:2024},
      {t:'Bilateral symmetry-based augmentation method for improved tooth segmentation in panoramic X-rays',
       v:'Pattern Recognition Letters', y:2025},
      {t:'Efficient-PSP-Net: a lightweight model for the segmentation of liver and tumor in CT scans',
       v:'ICVGIP', y:2022}
    ]},

  { k:'t3', title:'Patient-specific cranial implant design',
    body:'Designing an implant to fit a skull defect is still largely manual and slow. '
       + 'We build methods that generate implant geometry automatically from a '
       + 'patient&rsquo;s CT, with attention to the constraints that decide whether such '
       + 'a method is usable at all: computation time, and whether the result can '
       + 'actually be manufactured.',
    papers:[
      {t:'Rapid design and additive manufacturing of precise cranial implants',
       v:'Progress in Additive Manufacturing', y:2026},
      {t:'Towards clinical applicability and computational efficiency in automatic cranial implant design',
       v:'Medical Image Analysis', y:2023},
      {t:'Cranial implant design using V-Net based region of interest reconstruction',
       v:'AutoImplant challenge, MICCAI', y:2021}
    ]},

  { k:'t4', title:'Optical metrology and 3D vision',
    body:'Phase unwrapping is a long-standing inverse problem in interferometry, MRI and '
       + '3D profiling: measured phase is known only modulo 2&pi;, and recovering the '
       + 'true phase from noisy data is ill-posed. PhaseNet and its successors recast it '
       + 'as a dense classification problem solved by a network &mdash; faster and markedly '
       + 'more noise-tolerant than classical unwrapping. Related work covers fringe '
       + 'projection profilometry for objects with surface discontinuities, and speckle '
       + 'denoising in digital holography.',
    papers:[
      {t:'PhaseNet 2.0: phase unwrapping of noisy data based on deep learning approach',
       v:'IEEE Transactions on Image Processing', y:2020},
      {t:'PhaseNet: a deep convolutional neural network for two-dimensional phase unwrapping',
       v:'IEEE Signal Processing Letters', y:2019},
      {t:'End-to-end deep learning-based fringe projection framework for 3D profiling of objects',
       v:'Computer Vision and Image Understanding', y:2020},
      {t:'Simultaneous phase denoising and unwrapping of MR images using a new deep learning method',
       v:'ISBI', y:2024}
    ]},

  { k:'t5', title:'Signals from the body',
    body:'Work on signals rather than images: anticipating epileptic seizures from '
       + 'ordered spectrogram features of EEG, and enhancing speech by fusing time and '
       + 'frequency representations within a single network.',
    papers:[
      {t:'Epileptic seizure detection and anticipation using deep learning with ordered encoding of spectrogram features',
       v:'EUSIPCO', y:2020},
      {t:'Fusion-Net: time-frequency information fusion Y-network for speech enhancement',
       v:'Interspeech', y:2021}
    ]},

  { k:'t6', title:'Earlier work: atlas-based segmentation',
    body:'My doctoral work at EPFL developed multi-atlas fusion methods for medical image '
       + 'segmentation &mdash; combining several labelled reference images to segment a new '
       + 'one &mdash; with applications to radiotherapy planning for head and neck cancer, '
       + 'and to brain and fetal MRI.',
    papers:[
      {t:'Optimal MAP parameters estimation in STAPLE using local intensity similarity information',
       v:'IEEE Journal of Biomedical and Health Informatics', y:2015},
      {t:'Active deformation fields: dense deformation field estimation for atlas-based segmentation',
       v:'Medical Image Analysis', y:2011},
      {t:'Segmentation of head and neck lymph node regions for radiotherapy planning',
       v:'IEEE Journal of Selected Topics in Signal Processing', y:2009},
      {t:'Multi atlas fusion methods for medical image segmentation',
       v:'PhD thesis, EPFL', y:2013}
    ]}
];

var SECTION_TITLE = 'Research themes';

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
  {href:'/publications.html', label:'All publications',  note:'Full list of journal and conference papers'},
  {href:'/group-members.html',label:'Group members',     note:'Current and past students'},
  {href:'/teaching.html',     label:'Teaching',          note:'Courses and recorded lecture series'}
];

/* ========================== EDIT TO HERE ========================== */

  function build(root){
    var h = [];

    h.push('<h1 class="rp-h1">Research</h1>');
    PITCH.forEach(function(p,i){
      h.push('<p class="rp-lede' + (i ? ' sub' : '') + '">' + p + '</p>');
    });

    h.push('<div class="rp-sec">' + SECTION_TITLE + '</div>');

    THEMES.forEach(function(t){
      h.push('<div class="rp-theme"><div class="rp-th">'
        + '<span class="rp-dot" style="background:var(--' + t.k + ')"></span>'
        + '<h3>' + t.title + '</h3></div>'
        + '<p class="rp-body">' + t.body + '</p>'
        + '<ul class="rp-papers">'
        + t.papers.map(function(p){
            return '<li>' + p.t + ' &middot; <span class="v">' + p.v + '</span>, ' + p.y + '</li>';
          }).join('')
        + '</ul></div>');
    });

    h.push('<div class="rp-more">' + LINKS.map(function(l){
      return '<div><a href="' + l.href + '">' + l.label + ' &rarr;</a>'
           + '<span>' + l.note + '</span></div>';
    }).join('') + '</div>');

    if (ABOUT.length) {
      h.push('<details class="rp-about"><summary>' + ABOUT_LABEL + '</summary>'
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
    if(!document.getElementById('rp-style')){
      var st = document.createElement('style');
      st.id = 'rp-style'; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById('rp');
    if(!root){
      root = document.createElement('div'); root.id = 'rp';
      (MOUNT || document.body).appendChild(root);
    }
    root.className = 'rp';

    /* Pull in the shared header, unless the page already embeds header.js */
    if (HEADER && !document.getElementById('sg-header')) {
      var mount = document.createElement('div');
      mount.id = 'sg-header';
      root.parentNode.insertBefore(mount, root);
      var sc = document.createElement('script');
      sc.src = HEADER;
      document.body.appendChild(sc);
    }

    build(root);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
