/* =====================================================================
   BIBTEX PARSER AND IEEE FORMATTER
   gorthi-iittp.github.io/website/bib.js

   Shared by publications.js (which renders the list) and cv.js (which
   only counts). Neither holds a parser of its own, so there is one
   place where a citation's shape is decided.

   It defines one global, SGBIB, with:

     SGBIB.load(url, cb)   fetch a .bib and hand back parsed entries
     SGBIB.parse(text)     text -> array of entries
     SGBIB.ieee(entry, o)  entry -> an IEEE-style citation, as HTML

   An entry looks like:

     { type:'article', key:'gorthi2013weighted', raw:'@article{...}',
       f:{ code:'J6', author:'...', title:'...', ... },
       people:[ {last:'Gorthi', given:'S.'}, ... ],
       year:2013 }

   Nothing here is specific to this site: the only thing it knows
   about a person is what SGBIB.ieee is told to emphasise.
   ===================================================================== */

(function(){
  var S = {};

  /* ---------- small helpers ---------- */

  function esc(t){
    return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')
                    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  /* LaTeX-isms that survive in a hand-kept .bib. The file itself is
     UTF-8, so this is a safety net, not the main path.              */
  var ACCENT = {
    '\\"o':'ö','\\"a':'ä','\\"u':'ü','\\"O':'Ö','\\"A':'Ä','\\"U':'Ü',
    "\\'e":'é',"\\'a":'á',"\\'i":'í',"\\'o":'ó',"\\'u":'ú',"\\'E":'É',
    '\\`e':'è','\\^e':'ê','\\^o':'ô','\\~n':'ñ','\\~a':'ã','\\c c':'ç',
    '\\ss':'ß','\\v s':'š','\\v c':'č','\\v z':'ž','\\o':'ø','\\aa':'å'
  };

  function detex(v){
    v = String(v);
    /* {\"o} and {\'e} forms */
    v = v.replace(/\{\\(.)\s*([A-Za-z])\}/g, function(m,a,b){
      return ACCENT['\\'+a+b] || ACCENT['\\'+a+' '+b] || b;
    });
    v = v.replace(/\\([`'"^~])\{?([A-Za-z])\}?/g, function(m,a,b){
      return ACCENT['\\'+a+b] || b;
    });
    v = v.replace(/\{\\(ss|o|aa)\}/g, function(m,a){ return ACCENT['\\'+a] || a; });
    v = v.replace(/---/g,'\u2014').replace(/--/g,'\u2013');
    v = v.replace(/\\&/g,'&').replace(/\\_/g,'_').replace(/\\%/g,'%')
         .replace(/\\\$/g,'$').replace(/\\#/g,'#');
    v = v.replace(/[{}]/g,'');            /* title-protection braces */
    return v.replace(/\s+/g,' ').trim();
  }

  /* split "A and B and C" on top-level " and " only */
  function splitAnd(s){
    var out = [], d = 0, start = 0;
    for (var i = 0; i < s.length; i++){
      var c = s[i];
      if (c === '{') d++;
      else if (c === '}') d--;
      else if (d === 0 && /\s/.test(c) &&
               s.substr(i, 5).toLowerCase() === ' and ' ){
        out.push(s.slice(start, i)); i += 4; start = i + 1;
      }
    }
    out.push(s.slice(start));
    return out.map(function(x){ return x.trim(); }).filter(Boolean);
  }

  /* "Gorthi, Subrahmanyam" or "Subrahmanyam Gorthi" -> {last, given} */
  function person(s){
    s = detex(s);
    if (s.toLowerCase() === 'others') return {last:'others', given:''};
    var last, given;
    if (s.indexOf(',') > -1){
      var bits = s.split(',');
      last  = bits[0].trim();
      given = bits.slice(1).join(',').trim();
    } else {
      var t = s.split(/\s+/);
      last  = t.pop();
      given = t.join(' ');
    }
    return {last:last, given:given};
  }

  /* "Jean-Philippe" -> "J.-P." ; "Rama Krishna Sai S." -> "R. K. S. S." */
  function initials(given){
    return given.split(/\s+/).map(function(tok){
      return tok.split('-').map(function(p){
        var m = p.match(/[A-Za-z\u00C0-\u024F]/);
        return m ? m[0].toUpperCase() + '.' : '';
      }).filter(Boolean).join('-');
    }).filter(Boolean).join(' ');
  }

  function nameOf(p){
    var i = initials(p.given);
    return i ? i + ' ' + p.last : p.last;
  }

  /* ---------- the parser ---------- */

  function fieldsOf(body){
    var f = {}, i = 0, n = body.length;
    while (i < n){
      var eq = body.indexOf('=', i);
      if (eq < 0) break;
      var name = body.slice(i, eq).replace(/^[\s,]+|[\s,]+$/g, '').toLowerCase();
      var j = eq + 1;
      while (j < n && /\s/.test(body[j])) j++;
      var val = '';
      if (body[j] === '{'){
        var d = 1, k = j + 1;
        while (k < n && d > 0){
          if (body[k] === '{') d++; else if (body[k] === '}') d--;
          k++;
        }
        val = body.slice(j + 1, k - 1); j = k;
      } else if (body[j] === '"'){
        var k2 = j + 1;
        while (k2 < n && body[k2] !== '"') k2++;
        val = body.slice(j + 1, k2); j = k2 + 1;
      } else {
        var k3 = j;
        while (k3 < n && body[k3] !== ',' && body[k3] !== '\n') k3++;
        val = body.slice(j, k3).trim(); j = k3;
      }
      if (name && !/[{}@]/.test(name)) f[name] = val;
      i = j + 1;
    }
    return f;
  }

  S.parse = function(text){
    var out = [], i = 0, n = text.length;
    while (i < n){
      var at = text.indexOf('@', i);
      if (at < 0) break;
      /* a % anywhere earlier on the line makes this a comment */
      var ls = text.lastIndexOf('\n', at) + 1;
      if (text.slice(ls, at).indexOf('%') > -1){
        var nl = text.indexOf('\n', at);
        if (nl < 0) break;
        i = nl + 1; continue;
      }
      var ob = text.indexOf('{', at);
      if (ob < 0) break;
      var type = text.slice(at + 1, ob).trim().toLowerCase();
      if (!/^[a-z]+$/.test(type)){ i = at + 1; continue; }
      var d = 1, j = ob + 1;
      while (j < n && d > 0){
        if (text[j] === '{') d++; else if (text[j] === '}') d--;
        j++;
      }
      var raw   = text.slice(at, j);
      var inner = text.slice(ob + 1, j - 1);
      var comma = inner.indexOf(',');
      var key   = (comma < 0 ? inner : inner.slice(0, comma)).trim();
      var f     = fieldsOf(comma < 0 ? '' : inner.slice(comma + 1));

      if (type !== 'comment' && type !== 'string' && type !== 'preamble'){
        var clean = {};
        for (var k in f) clean[k] = detex(f[k]);
        /* URLs must not be de-TeXed - braces and dashes matter */
        ['url','pdf','doi'].forEach(function(u){
          if (f[u]) clean[u] = String(f[u]).replace(/\s+/g,'').replace(/[{}]/g,'');
        });
        out.push({
          type   : type,
          key    : key,
          raw    : raw,
          f      : clean,
          people : f.author ? splitAnd(f.author).map(person) : [],
          year   : parseInt(clean.year, 10) || 0
        });
      }
      i = j;
    }
    return out;
  };

  S.load = function(url, cb){
    fetch(url, {cache:'no-cache'})
      .then(function(r){
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.text();
      })
      .then(function(t){ cb(null, S.parse(t)); })
      .catch(function(e){ cb(e, null); });
  };

  /* ---------- IEEE formatting ---------- */

  var MONTH = {jan:'Jan.',feb:'Feb.',mar:'Mar.',apr:'Apr.',may:'May',
               jun:'Jun.',jul:'Jul.',aug:'Aug.',sep:'Sep.',oct:'Oct.',
               nov:'Nov.',dec:'Dec.'};

  /* opts: { bold:[...surnames or 'Initials Surname'...], max:N,
             expandable:true }                                       */
  S.authors = function(e, opts){
    opts = opts || {};
    var bold = opts.bold || [];
    var list = e.people.slice();
    var etal = false;

    function mark(p){
      var nm = nameOf(p);
      var hit = bold.some(function(b){
        return b === nm || b === p.last;
      });
      return hit ? '<b>' + esc(nm) + '</b>' : esc(nm);
    }

    if (list.length && list[list.length - 1].last === 'others'){
      list.pop(); etal = true;
    }

    var max = opts.max || 0, shown = list, cut = false;
    if (max && list.length > max){
      cut = true;
      var head = list.slice(0, 2);
      var tail = list.slice(-1);
      /* keep the emphasised author visible even in a long list */
      var mid = list.filter(function(p, i){
        return i >= 2 && i < list.length - 1 &&
               bold.some(function(b){ return b === nameOf(p) || b === p.last; });
      });
      shown = head.concat(mid, tail);
    }

    var names = shown.map(mark), s;
    if (cut){
      s = names.slice(0, 2).join(', ') + ', \u2026, '
        + (names.length > 3 ? names.slice(2, -1).join(', ') + ', ' : '')
        + names[names.length - 1];
    } else if (names.length === 1){
      s = names[0];
    } else if (names.length === 2){
      s = names[0] + ' and ' + names[1];
    } else {
      s = names.slice(0, -1).join(', ') + ', and ' + names[names.length - 1];
    }
    if (etal) s += ' <i>et al.</i>';
    return {html:s, cut:cut || etal, n:e.people.length};
  };

  S.ieee = function(e, opts){
    opts = opts || {};
    var f = e.f, p = [];
    var a = S.authors(e, opts);
    if (a.html) p.push(a.html + ',');

    if (f.title) p.push('&ldquo;' + esc(f.title) + ',&rdquo;');

    var tail = [];
    function push(x){ if (x) tail.push(x); }

    if (e.type === 'article'){
      push('<i>' + esc(f.journal || '') + '</i>');
      push(f.volume ? 'vol.&nbsp;' + esc(f.volume) : '');
      push(f.number ? 'no.&nbsp;'  + esc(f.number) : '');
      push(f.pages  ? (/[-\u2013]/.test(f.pages) ? 'pp.&nbsp;' : 'p.&nbsp;')
                      + esc(f.pages) : '');
    } else if (e.type === 'inproceedings' || e.type === 'incollection'){
      push('in <i>' + esc(f.booktitle || '') + '</i>');
      push(f.series  ? esc(f.series) : '');
      push(f.volume  ? 'vol.&nbsp;' + esc(f.volume) : '');
      push(f.address ? esc(f.address) : '');
      push(f.publisher ? esc(f.publisher) : '');
      push(f.pages   ? (/[-\u2013]/.test(f.pages) ? 'pp.&nbsp;' : 'p.&nbsp;')
                       + esc(f.pages) : '');
    } else if (e.type === 'phdthesis'){
      push('Ph.D. dissertation');
      push(esc(f.school || ''));
    } else if (e.type === 'mastersthesis'){
      push('M.S. thesis');
      push(esc(f.school || ''));
    } else if (e.type === 'techreport'){
      push(esc(f.institution || ''));
      push('Tech. Rep.');
    } else {
      push(f.howpublished ? '<i>' + esc(f.howpublished) + '</i>' : '');
      push(f.address ? esc(f.address) : '');
    }

    var when = (f.month ? (MONTH[String(f.month).toLowerCase()] || esc(f.month)) + ' ' : '')
             + esc(f.year || '');
    push(when.trim());

    if (tail.length) p.push(tail.join(', '));
    return p.join(' ').replace(/,\s*$/, '') + '.';
  };

  S.esc = esc;
  S.nameOf = nameOf;
  window.SGBIB = S;
})();
