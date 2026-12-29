/* =====================================================================
   TEACHING DEMOS PAGE  -  gorthi-iittp.github.io/website/demos.js

   Loaded by two lines in the Weebly Teaching Demos page:

       <div id="dp"></div>
       <script src="https://gorthi-iittp.github.io/website/demos.js?v=1"></script>

   ====================  HOW TO UPDATE  ================================

   Edit this file on GitHub (pencil icon), then Commit. The live page
   follows within a minute or two. Every commit is a restore point.

   HEADER    the shared site header (the SAMIP lockup). It is drawn by
             header.js, so the logo lives in one file only - change it
             there, not here. Set to '' to leave the header off.
   INTRO     the line under the page title.
   BASE      the address every demo link is built on. Change it once
             here if the demos ever move.
   GROUPS    the topics, in the order they appear. Each has:
               k      colour slot: k1 ... k5 (see CSS)
               title  the topic heading
               demos  the cards under it, each with
                        name  the card heading
                        slug  the folder under BASE
                        tags  a few keywords, shown as one quiet line
                        body  one paragraph. Wrap a term in <b>...</b>
                              to give it the emphasis the old page gave
                              its blue keywords.
             To add a demo, copy a card block. To add a topic, copy a
             group block and give it a free colour slot. To reorder,
             move the block.

   Nothing below the "EDIT TO HERE" marker needs touching, ever.
   ===================================================================== */

(function(){
  var MOUNT = document.currentScript ? document.currentScript.parentNode : null;

  var CSS = `
  .dp{
    --serif:Charter,"Bitstream Charter","Sitka Text",Cambria,Georgia,"Times New Roman",serif;
    --sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;

    --surface:#ffffff; --panel:#faf9f7; --line:#e4e2dd;
    --ink:#1c1b19; --ink2:#55524d; --ink3:#8a8681;
    --k1:#257de0; --k2:#f47230; --k3:#00b894; --k4:#f2a600; --k5:#ee7fac;

    font-family:var(--serif); color:var(--ink); line-height:1.6;
    font-size:16px; -webkit-font-smoothing:antialiased;
  }
  .dp[data-dark]{
    --surface:#191919; --panel:#201f1e; --line:#35332f;
    --ink:#eeece8; --ink2:#b6b2ab; --ink3:#837f79;
    --k1:#338ced; --k2:#e76624; --k3:#00a888; --k4:#d28e05; --k5:#e24d8b;
  }
  .dp *{box-sizing:border-box;}

  /* ---------- masthead ---------- */
  .dp-h1{font-family:var(--serif);font-size:34px;font-weight:400;letter-spacing:-.012em;
         margin:0 0 9px;line-height:1.18;color:var(--ink);}
  .dp-lede{font-size:17px;line-height:1.62;color:var(--ink2);max-width:720px;margin:0;
           text-wrap:balance;}

  /* ---------- topic heading ---------- */
  .dp-group{margin-top:38px;}
  .dp-gh{display:flex;align-items:baseline;gap:10px;padding-bottom:8px;
         border-bottom:1px solid var(--line);margin-bottom:16px;}
  .dp-dot{width:8px;height:8px;border-radius:50%;flex:none;transform:translateY(-1px);}
  .dp-gh h2{margin:0;font-family:var(--serif);font-size:21px;font-weight:600;
            letter-spacing:-.01em;line-height:1.3;color:var(--ink);}
  .dp-gn{margin-left:auto;font-family:var(--sans);font-size:12.5px;color:var(--ink3);}

  /* ---------- cards ---------- */
  .dp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(282px,1fr));gap:18px;}
  .dp-card{border:1px solid var(--line);border-radius:4px;background:var(--surface);
           padding:16px 18px 17px;display:flex;flex-direction:column;
           transition:box-shadow .15s,transform .15s;}
  .dp-card:hover{box-shadow:0 6px 20px rgba(0,0,0,.08);transform:translateY(-2px);}
  .dp[data-dark] .dp-card:hover{box-shadow:0 6px 20px rgba(0,0,0,.5);}
  .dp-tags{font-family:var(--sans);font-size:12.5px;color:var(--ink3);margin-bottom:7px;}
  .dp-ct{font-family:var(--serif);font-size:17px;font-weight:600;line-height:1.32;
         letter-spacing:-.005em;margin-bottom:6px;}
  .dp-cb{font-size:15.5px;line-height:1.55;color:var(--ink2);flex:1;margin:0;}
  .dp-cb b{font-weight:600;color:var(--ink);}
  .dp-open{margin-top:13px;font-family:var(--sans);font-size:13.5px;font-weight:500;
           text-decoration:none;align-self:flex-start;}
  .dp-open:hover{text-decoration:underline;}

  @media (max-width:620px){
    .dp-h1{font-size:28px;}
    .dp-grid{grid-template-columns:1fr;}
  }
`;

  function build(root){
  /* ========================= EDIT FROM HERE ========================= */

  var HEADER = "https://gorthi-iittp.github.io/website/header.js?v=2";

  var INTRO  = "Short, hands-on demos that run in the browser &mdash; nothing to "
             + "install. Each opens in a new tab.";

  var BASE   = "https://gorthi-iittp.github.io/teaching-demos/";

  var GROUPS = [

    { k:"k2", title:"Logistic Regression", demos:[
      { name:"Where the Line Falls",
        slug:"logreg",
        tags:"Logistic regression &middot; Sigmoid &middot; Gradient descent",
        body:"Train <b>logistic regression</b> step by step and watch every point pull "
           + "the <b>decision boundary</b> in proportion to its error. A side view along "
           + "<b>w</b> shows the <b>sigmoid</b> behind the probabilities, and on separable "
           + "data the final line depends on where training started." }
    ]},

    { k:"k4", title:"Classifier Evaluation", demos:[
      { name:"Where the Threshold Goes",
        slug:"roc",
        tags:"ROC curve &middot; Precision&ndash;recall &middot; AUC",
        body:"Move a classifier&rsquo;s <b>decision threshold</b> and watch the "
           + "<b>confusion matrix</b>, <b>ROC curve</b> and <b>precision&ndash;recall "
           + "curve</b> respond. Shows why <b>ROC-AUC</b> and <b>PR-AUC</b> disagree when "
           + "positives are rare, and what neither can see: <b>calibration</b>." }
    ]},

    { k:"k3", title:"Principal Component Analysis (PCA)", demos:[
      { name:"Where the Principal Direction Goes",
        slug:"pca1",
        tags:"PCA &middot; Variance &middot; Reconstruction error",
        body:"Rotate a line through a cloud of points and watch its spread split into what "
           + "the <b>projection</b> keeps and what it throws away. The best direction keeps "
           + "the most <b>variance</b> and loses the least: the <b>first principal "
           + "component</b>." },
      { name:"How Many Components Is Enough?",
        slug:"pca2",
        tags:"PCA &middot; Eigenvalues &middot; Dimensionality reduction",
        body:"Rebuild handwritten-digit images from a few <b>principal components</b>, see "
           + "what survives and where the missing part goes, and use the <b>eigenvalue "
           + "spectrum</b> to decide how many components to keep." }
    ]},

    { k:"k1", title:"Support Vector Machines (SVM)", demos:[
      { name:"Why This Line?",
        slug:"svm1",
        tags:"SVM &middot; Margin &middot; Support vectors",
        body:"Try to separate two classes with the widest possible street, then let the "
           + "<b>SVM</b> find the <b>maximum margin</b>. Drag points to see that only the "
           + "<b>support vectors</b> move the boundary, and turn <b>C</b> to trade margin "
           + "width against violations (<b>soft margin</b>)." },
      { name:"Bumps and Boundaries",
        slug:"svm2",
        tags:"SVM &middot; Kernels &middot; Overfitting",
        body:"Fit SVMs with <b>linear</b>, <b>polynomial</b> and <b>Gaussian (RBF) "
           + "kernels</b> to curved data, and sweep <b>C</b> and <b>&gamma;</b> from too "
           + "smooth to too wiggly while comparing <b>training and test accuracy</b>. A 3-D "
           + "view shows the <b>kernel trick</b>: a curved boundary becoming a flat plane." }
    ]},

    { k:"k5", title:"Neural Networks", demos:[
      { name:"The Hidden Layer Bends Space",
        slug:"nn1",
        tags:"Neural networks &middot; Hidden layer &middot; Backpropagation",
        body:"Train a small <b>neural network</b> and follow the same points in two views: "
           + "the <b>input space</b>, where the boundary curves, and the <b>hidden-layer "
           + "space</b>, where it is a straight line. A live diagram of the network shows "
           + "its <b>weights</b> and the values each <b>neuron</b> computes for any point." },
      { name:"Backpropagation, Step by Step",
        slug:"nn2",
        tags:"Neural networks &middot; Backpropagation &middot; Gradients",
        body:"Walk one <b>gradient-descent</b> step through a small network in eight "
           + "stages: the <b>forward pass</b> to the loss, the <b>backward pass</b> handing "
           + "each neuron its error <b>&delta;</b>, and the <b>weight update</b>. Every "
           + "number is shown, so a hand calculation can be checked line by line, including "
           + "a <b>ReLU</b> gate that blocks the error." }
    ]}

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

    var total = GROUPS.reduce(function(n,g){ return n + g.demos.length; }, 0);
    var h = [];

    h.push('<h1 class="dp-h1">Teaching Demos</h1>');
    h.push('<p class="dp-lede">' + INTRO + '</p>');

    GROUPS.forEach(function(g){
      h.push('<div class="dp-group">'
        + '<div class="dp-gh">'
        +   '<span class="dp-dot" style="background:var(--' + g.k + ')"></span>'
        +   '<h2>' + g.title + '</h2>'
        +   '<span class="dp-gn">' + g.demos.length
        +     (g.demos.length === 1 ? ' demo' : ' demos') + '</span>'
        + '</div>'
        + '<div class="dp-grid">'
        + g.demos.map(function(d){
            return '<div class="dp-card">'
              + '<div class="dp-tags">' + d.tags + '</div>'
              + '<div class="dp-ct">' + d.name + '</div>'
              + '<p class="dp-cb">' + d.body + '</p>'
              + '<a class="dp-open" style="color:var(--' + g.k + ')" '
              +    'href="' + BASE + d.slug + '/" target="_blank" rel="noopener">'
              +    'Open demo &rarr;</a>'
              + '</div>';
          }).join('')
        + '</div></div>');
    });

    root.innerHTML = h.join('');
    root.setAttribute('data-count', total);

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
    if(!document.getElementById("dp-style")){
      var st = document.createElement("style");
      st.id = "dp-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var root = document.getElementById("dp");
    if(!root){
      root = document.createElement("div");
      root.id = "dp";
      (MOUNT || document.body).appendChild(root);
    }
    root.className = "dp";
    build(root);
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
