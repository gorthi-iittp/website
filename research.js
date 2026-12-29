/* =====================================================================
   RESEARCH PAGE  -  gorthi-iittp.github.io/website/research.js

   Loaded by two lines in the Weebly Research page:

       <div id="rp"></div>
       <script src="https://gorthi-iittp.github.io/website/research.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   PITCH     the opening paragraphs. Plain sentences; one string each.
   LAB       lab name, the line explaining it, and the "formerly"
             note. Delete the `former` line once it has served its
             purpose - a year or two is plenty.
   THEMES    the research areas, in the order they appear. Each has:
               k      a short key, also the colour slot (see CSS)
               title  the heading
               body   one paragraph
               papers representative work: t=title, v=venue, y=year
             To add a theme, copy a block and add a matching colour
             variable in the CSS. To reorder, move the block.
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
  .rp-h1{font-size:34px;font-weight:400;letter-spacing:-.012em;margin:0 0 14px;
         line-height:1.18;}
  .rp-lede{font-size:17.5px;line-height:1.6;color:var(--ink);max-width:40em;margin:0 0 14px;}
  .rp-lede.sub{font-size:16.5px;color:var(--ink2);}

  /* ---------- lab card ---------- */
  .rp-lab{border-left:3px solid var(--t1);background:var(--panel);
          padding:16px 20px;margin:26px 0 8px;max-width:40em;border-radius:0 4px 4px 0;}
  .rp-head{margin:0 0 34px;}
  .rp-lockup-full{display:block;width:100%;max-width:780px;height:auto;}
  .rp-lockup-mark{display:none;width:100%;max-width:290px;height:auto;}
  .rp-labname{font-size:18px;font-weight:600;letter-spacing:-.005em;margin-bottom:3px;}
  .rp-labname span{font-weight:400;color:var(--ink3);font-size:15.5px;}
  .rp-labtext{font-size:16px;color:var(--ink2);line-height:1.55;}
  .rp-former{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-top:7px;}

  /* ---------- themes ---------- */
  .rp-sec{font-size:12.5px;font-family:var(--sans);font-weight:600;letter-spacing:.11em;
          text-transform:uppercase;color:var(--ink3);margin:52px 0 0;
          padding-bottom:9px;border-bottom:1px solid var(--line);}
  .rp-theme{margin:30px 0 0;}
  .rp-th{display:flex;align-items:baseline;gap:10px;margin-bottom:7px;}
  .rp-dot{width:8px;height:8px;border-radius:50%;flex:none;transform:translateY(-2px);}
  .rp-th h3{margin:0;font-size:20px;font-weight:600;letter-spacing:-.008em;line-height:1.3;}
  .rp-body{font-size:16.5px;line-height:1.62;color:var(--ink2);max-width:40em;margin:0 0 11px;}
  .rp-papers{list-style:none;padding:0;margin:0 0 0 18px;max-width:42em;}
  .rp-papers li{font-family:var(--sans);font-size:13px;line-height:1.5;color:var(--ink2);
                margin-bottom:5px;padding-left:13px;position:relative;}
  .rp-papers li::before{content:"";position:absolute;left:0;top:8px;width:5px;height:1px;
                        background:var(--ink3);}
  .rp-papers .v{color:var(--ink3);font-style:italic;}

  /* ---------- footer links ---------- */
  .rp-more{display:flex;flex-wrap:wrap;gap:10px 26px;margin:46px 0 0;
           padding-top:20px;border-top:1px solid var(--line);}
  .rp-more a{font-family:var(--sans);font-size:14px;font-weight:500;}
  .rp-more span{font-family:var(--sans);font-size:13px;color:var(--ink3);
                display:block;font-weight:400;margin-top:1px;}

  @media (max-width:700px){
    /* the two-line expansion stops being legible once the lockup is this
       narrow, so fall back to the mark alone */
    .rp-lockup-full{display:none;}
    .rp-lockup-mark{display:block;}
  }
  @media (max-width:620px){
    .rp-h1{font-size:28px;}
    .rp-lede{font-size:16.5px;}
    .rp-th h3{font-size:18px;}
  }
`;

/* ========================= EDIT FROM HERE ========================= */

var PITCH = [
  'My research lies at the intersection of medical imaging, machine learning '
+ 'and signal processing. A good deal of it works on the measured signal itself '
+ 'rather than only on the reconstructed image &mdash; detecting haemorrhage from '
+ 'sinograms before reconstruction, recovering volumes from sparse low-dose '
+ 'projections, unwrapping phase from noisy interferometric data.',

  'The aim throughout is methods that are accurate, light enough to run inside a '
+ 'clinical workflow, and robust to the noise and scarcity of real acquisitions.'
];

var LAB = {
  /* the lockup at the top of the page, and the mark used in its place
     on narrow screens. Set lockup to '' to show no header mark.      */
  lockup:'https://gorthi-iittp.github.io/website/logo/samip-full-lockup.svg',
  logo:  'https://gorthi-iittp.github.io/website/logo/samip-lockup.svg',
  name:  'SAMIP \u2014 Signal Analysis and Medical Image Processing Lab',
  text:  'Signal Analysis and Medical Image Processing, Department of Electrical '
       + 'Engineering, IIT Tirupati. The lab&rsquo;s work is about narrowing the '
       + 'distance between a method that works in a paper and one that works in a clinic.',
  /* Put a sentence here to show a note under the lab text; empty shows none. */
  former:''
};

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

var LINKS = [
  {href:'/publications.html', label:'All publications',  note:'Full list of journal and conference papers'},
  {href:'/group-members.html',label:'Group members',     note:'Current and past students'},
  {href:'/teaching.html',     label:'Teaching',          note:'Courses and recorded lecture series'}
];

/* ========================== EDIT TO HERE ========================== */

  function build(root){
    var h = [];

    if (LAB.lockup) {
      h.push('<div class="rp-head">'
        + '<img class="rp-lockup-full" src="' + LAB.lockup + '" alt="' + LAB.name + '">'
        + '<img class="rp-lockup-mark" src="' + LAB.logo + '" alt="' + LAB.name + '">'
        + '</div>');
    }
    h.push('<h1 class="rp-h1">Research</h1>');
    PITCH.forEach(function(p,i){
      h.push('<p class="rp-lede' + (i ? ' sub' : '') + '">' + p + '</p>');
    });

    h.push('<div class="rp-lab">'
         + '<div class="rp-labtext">' + LAB.text + '</div>'
         + (LAB.former ? '<div class="rp-former">' + LAB.former + '</div>' : '')
         + '</div>');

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
    build(root);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
