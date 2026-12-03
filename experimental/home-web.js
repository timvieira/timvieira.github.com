// The home page as a web (prototype). See home-web.html for the idea.
//
// Every box is a node. The page opens on the hub (who) and four sections (what): a whole portrait.
// Clicking a node opens it: its children grow out of it and the camera follows. Research and Writing
// lead to the same topics, so the web closes up where the papers and the posts meet; a topic leads to
// its papers and posts, which open to their details. Clicking an open node folds it again (children
// that another open node still holds stay).
(function() {
  var D = window.HOME_WEB, THEMES = D.themes;
  var stage = document.getElementById('stage'), world = document.getElementById('world'), svg = document.getElementById('edges');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- What each node is, and what it opens to ----
  var items = {};
  D.papers.forEach(function(p) { p.kind = 'paper'; items[p.id] = p; });
  D.posts.forEach(function(p) { p.kind = 'post'; items[p.id] = p; });
  function itemsOf(theme) {
    return Object.keys(items).map(function(k) { return items[k]; })
      .filter(function(it) { return it.themes.indexOf(theme) >= 0; })
      .sort(function(a, b) { return (b.year || 0) - (a.year || 0) || (a.kind === 'paper' ? -1 : 1); });
  }
  function count(theme, kind) { return itemsOf(theme).filter(function(it) { return it.kind === kind; }).length; }
  function themesWith(kind) {
    return Object.keys(THEMES).filter(function(t) { return count(t, kind) > 0; })
      .sort(function(a, b) { return count(b, kind) - count(a, kind); });
  }
  var INSTITUTIONS = [
    {logo: 'img/logos/eth.png', html: 'Consulting research scientist with <a href="http://rycolab.io">Ryan Cotterell</a> at ETH Zürich (remote from NYC).'},
    {logo: 'img/logos/jhu.png', html: 'PhD with <a href="http://cs.jhu.edu/~jason">Jason Eisner</a> at Johns Hopkins. Built <a href="https://github.com/timvieira/dyna-pi"><code>dyna-pi</code></a>, a system that analyzes and improves dynamic programs.'},
    {logo: 'img/logos/umass.png', html: 'Research programmer with <a href="http://www.cs.umass.edu/~mccallum/">Andrew McCallum</a> at UMass: Rexa (paper search) and <a href="http://factorie.cs.umass.edu/">Factorie</a> (probabilistic programming).'},
    {logo: 'img/logos/uiuc.png', html: 'BS in computer science at UIUC. Research with <a href="https://www.cis.upenn.edu/~danroth/">Dan Roth</a> on textual entailment.'}
  ];
  var PHOTOS = [
    {img: 'img/climb-kneepit.png', gif: 'img/double-kong.gif', href: 'https://www.instagram.com/tim.vieira/', title: 'Climbing'},
    {img: 'img/rambo-v-cider.jpg', gif: 'img/derby-pwnd.gif', href: null, title: 'Roller derby (as Mr. Sprinkles)'},
    {img: 'img/skate-and-break/TIM_bonertobs180.jpg', gif: 'img/table-bail.gif', href: 'http://www.youtube.com/watch?v=BFVBQBDtxUw', title: 'Snakeboarding'},
    {img: 'img/fifth-avenue.jpg', gif: 'img/lowrider1.gif', href: 'http://www.youtube.com/watch?v=iIXSJnfQK68', title: "My bouncing '84 Fifth Ave."},
    {img: 'img/rimz0rz.jpg', gif: 'img/spinnerz.gif', href: 'http://www.youtube.com/watch?v=HDZezucXcZg', title: 'The Big Bad Baby Blue Buick'}
  ];
  var SECTIONS = [
    {id: 'research', title: 'Research', sum: D.papers.length + ' papers on ' +
       themesWith('paper').slice(0, 4).map(function(t) { return THEMES[t].label.toLowerCase(); }).join(', ') + ', and more',
     dir: [1, -0.6]},
    {id: 'writing', title: 'Writing', sum: '<em>Graduate Descent</em>, a blog: ' + D.posts.length + ' tutorial-style posts', dir: [1, 0.6]},
    {id: 'path', title: 'Path', sum: 'ETH Zürich · Johns Hopkins · UMass · UIUC', dir: [-1, 0.6]},
    {id: 'fun', title: 'Personal', sum: 'Climbing, walking on my hands, roller derby, lowriders, and family', dir: [-1, -0.6]}
  ];

  // Each click adds a handful of nodes: past LIMIT, the rest wait behind a "more" node.
  var LIMIT = 6;
  function childrenOf(n) {
    var all = allChildrenOf(n);
    if (n.type === 'hub' || n.showAll || all.length <= LIMIT + 1) return all;
    return all.slice(0, LIMIT).concat(['more:' + n.id]);
  }
  function allChildrenOf(n) {
    switch (n.type) {
      case 'hub': return SECTIONS.map(function(s) { return 'sec:' + s.id; });
      case 'section':
        if (n.key === 'research') return themesWith('paper').map(function(t) { return 'theme:' + t; });
        if (n.key === 'writing') return themesWith('post').map(function(t) { return 'theme:' + t; });
        if (n.key === 'path') return INSTITUTIONS.map(function(_, i) { return 'inst:' + i; });
        if (n.key === 'fun') return PHOTOS.map(function(_, i) { return 'photo:' + i; });
        return [];
      case 'theme': return itemsOf(n.key).map(function(it) { return 'item:' + it.id; });
      default: return [];
    }
  }

  // ---- Making the boxes ----
  function esc(s) { return String(s).replace(/[&<>"]/g, function(c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function makeEl(id) {
    var el = document.createElement('div'), kind = id.split(':')[0], key = id.slice(kind.length + 1), n = {id: id, type: kind, key: key};
    el.className = 'node ' + kind;
    if (kind === 'hub') {
      el.className = 'node hub';
      el.appendChild(document.getElementById('hub-tpl').content.cloneNode(true));
      var b = document.createElement('button');
      b.className = 'about-toggle'; b.type = 'button'; b.textContent = 'About me';
      el.querySelector('.links').after(b);
      b.addEventListener('click', function(e) {
        e.stopPropagation();
        el.classList.toggle('open');
        b.textContent = el.classList.contains('open') ? 'Less' : 'About me';
        resized(n);
      });
    } else if (kind === 'sec') {
      var s = SECTIONS.filter(function(x) { return x.id === key; })[0];
      n.type = 'section'; n.sec = s;
      el.className = 'node section';
      el.innerHTML = '<span class="more"></span><h2>' + s.title + '</h2><div class="sum">' + s.sum + '</div>' +
        (key === 'fun' ? '<div class="thumbs">' + PHOTOS.map(function(p) { return '<img src="' + p.img + '" alt="">'; }).join('') + '</div>' : '');
    } else if (kind === 'theme') {
      var T = THEMES[key];
      el.innerHTML = '<span class="dot" style="background:' + T.color + '"></span>' + esc(T.label) +
        '<span class="n">' + itemsOf(key).length + '</span><span class="more"></span>';
      n.color = T.color;
    } else if (kind === 'item') {
      var it = items[key], c = THEMES[it.themes[0]] ? THEMES[it.themes[0]].color : '#ccc';
      el.className = 'node item ' + it.kind;
      el.style.borderLeftColor = c;
      n.color = c;
      var kindLine = it.kind === 'paper' ? (it.venue || 'Paper') : 'Blog post · ' + it.year;
      var detail = it.kind === 'paper'
        ? '<div class="authors">' + esc(it.authors.join(', ')) + '</div>' + (it.note ? '<div class="award">' + esc(it.note) + '</div>' : '') +
          '<a href="' + esc(it.url) + '">paper</a>' + it.links.filter(function(l) { return l.url !== it.url; })
            .map(function(l) { return '<a href="' + esc(l.url) + '">' + esc(l.label) + '</a>'; }).join('')
        : '<a href="' + esc(it.url) + '">read the post</a>';
      el.innerHTML = '<div class="kind">' + esc(kindLine) + '</div><div class="title">' + esc(it.title) + '</div><div class="detail">' + detail + '</div>';
    } else if (kind === 'more') {
      var parent = nodes[key], rest = allChildrenOf(parent).length - LIMIT;
      el.innerHTML = '+ ' + rest + ' more' + (parent.type === 'section' ? ' topics' : '');
      n.parentId = key;
    } else if (kind === 'inst') {
      var I = INSTITUTIONS[+key];
      el.innerHTML = '<img src="' + I.logo + '" alt="">' + I.html;
      el.style.cursor = 'default';
    } else if (kind === 'photo') {
      var P = PHOTOS[+key];
      el.innerHTML = (P.href ? '<a href="' + P.href + '" title="' + esc(P.title) + '">' : '') + '<img src="' + P.img + '" alt="' + esc(P.title) + '">' + (P.href ? '</a>' : '');
      var img = el.querySelector('img');
      el.addEventListener('mouseenter', function() { img.src = P.gif; });
      el.addEventListener('mouseleave', function() { img.src = P.img; });
      new Image().src = P.gif;
    }
    n.el = el;
    return n;
  }

  // ---- The web: nodes, edges, and the forces that place them ----
  var nodes = {}, edges = {}, sim, paths = {}, list = [];
  if (/[?&]debug/.test(location.search)) window.__hw = {nodes: nodes, homeX: function(c) { return homeX(c); }, homeY: function(c) { return homeY(c); }};
  function nodeList() { return Object.keys(nodes).map(function(k) { return nodes[k]; }); }
  function edgeList() { return Object.keys(edges).map(function(k) { return edges[k]; }); }
  function measure(n) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; bounds(n); }

  function addNode(id, from) {
    if (nodes[id]) { nodes[id].el.classList.remove('leaving'); delete nodes[id].leaving; delete nodes[id].died; return nodes[id]; }
    var n = makeEl(id);
    n.el.classList.add('entering');
    // Behind its parent, so it grows out from under it.
    if (from.el) world.insertBefore(n.el, from.el); else world.appendChild(n.el);
    if (from.el && !reduce) { n.born = performance.now(); n.from = from; }
    measure(n);
    // Start at the parent; the layout fans it out (see fan()).
    n.x = from.x + (hash(id) - 0.5) * 10; n.y = from.y + (hash(id + '.') - 0.5) * 10;
    nodes[id] = n;
    n.el.addEventListener('click', function(e) {
      if (moved || e.target.closest('a, button')) return;
      toggle(n);
    });
    n.el.addEventListener('mouseenter', function() { light(n.id); });
    n.el.addEventListener('mouseleave', function() { light(null); });
    requestAnimationFrame(function() { requestAnimationFrame(function() { n.el.classList.remove('entering'); }); });
    return n;
  }
  function addEdge(a, b, cross) {
    var k = a.id + '>' + b.id;
    if (!edges[k]) {
      edges[k] = {id: k, source: a, target: b, cross: !!cross};
      var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      if (cross) p.setAttribute('class', 'cross');
      if (b.color) p.style.stroke = b.type === 'item' ? (a.color || b.color) : b.color;
      svg.appendChild(p);
      paths[k] = p;
    }
  }
  function removeEdge(k) { if (paths[k]) paths[k].remove(); delete paths[k]; delete edges[k]; }

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  // Boxes keep clear of each other as rectangles, turned as they are drawn (d3's own collision is
  // for circles): by separating axes, each pair is pushed apart along the axis it overlaps least on.
  function mover(n) { return tilts(n) && n.par && nodes[n.par.id] ? n.par : n; }
  // Move a node, and the labels of its fan with it, so they stay where the fan puts them.
  function shift(n, dx, dy) {
    n.x += dx; n.y += dy;
    list.forEach(function(c) { if (c.par === n && tilts(c) && !c.leaving) { c.x += dx; c.y += dy; } });
  }
  function rectCollide(pad) {
    function axes(n) { var c = Math.cos(n.rot || 0), s = Math.sin(n.rot || 0); return [[c, s], [-s, c]]; }
    function half(n, u, ax) { return (n.w / 2) * Math.abs(u[0] * ax[0][0] + u[1] * ax[0][1]) + (n.h / 2) * Math.abs(u[0] * ax[1][0] + u[1] * ax[1][1]); }
    function force() {
      for (var i = 0; i < list.length; i++) for (var j = i + 1; j < list.length; j++) {
        var a = list[i], b = list[j];
        if (a.leaving || b.leaving) continue;
        if ((a.par && a.par === b.par && tilts(a) && tilts(b)) || (tilts(a) && a.par === b) || (tilts(b) && b.par === a)) continue;
        var dx = b.x - a.x, dy = b.y - a.y;
        if (Math.abs(dx) > (a.bw + b.bw) / 2 + pad || Math.abs(dy) > (a.bh + b.bh) / 2 + pad) continue;   // quick reject
        var aa = axes(a), ab = axes(b), cand = aa.concat(ab), best = Infinity, bu = null;
        for (var k = 0; k < cand.length; k++) {
          var u = cand[k], d = dx * u[0] + dy * u[1];
          var o = half(a, u, aa) + half(b, u, ab) + pad - Math.abs(d);
          if (o <= 0) { bu = null; break; }
          if (o < best) { best = o; bu = d >= 0 ? u : [-u[0], -u[1]]; }
        }
        if (!bu) continue;
        // A label is rigid in its parent's fan: what knocks it moves the parent, and the fan with it.
        var ma = mover(a), mb = mover(b);
        if (ma === mb) continue;
        var wa = ma.fx != null ? 0 : 1, wb = mb.fx != null ? 0 : 1, s = wa + wb;
        if (!s) continue;
        shift(ma, -bu[0] * best * wa / s, -bu[1] * best * wa / s);
        shift(mb, bu[0] * best * wb / s, bu[1] * best * wb / s);
      }
    }
    force.initialize = function(ns) { list = ns; };
    return force;
  }
  function radius(n) { return Math.hypot(n.w, n.h) / 2; }

  // Children fan out from their parent, symmetrically about the direction away from where the parent
  // came from (the hub, for a section): the first child (the biggest topic, the newest paper) in the
  // middle, the rest alternating to either side, all at one distance, evenly spaced. Each keeps a
  // home at its offset from the parent, held loosely, so the fan moves with its parent.
  // Topic labels lie along their edge, so a label continues its edge's line, and labels side by side
  // on the fan take only their height of room: the fan can be tight and stay readable.
  function tilts(c) { return c.type === 'theme' || c.type === 'more'; }
  // A topic label hangs from its dot: the dot is the anchor, on the fan, where the edge ends, and
  // the label runs on outward from it. On the left of its parent the dot moves to the label's right
  // end (`flip`), so the label still runs outward and stays the right way up.
  function setTilt(c, a) {
    var side = Math.cos(a) >= 0 ? 1 : -1;
    if (tilts(c) && side !== c.side) c.el.classList.toggle('flip', side < 0);
    c.side = side;
    if (!tilts(c)) { c.rot = 0; } else {
      var r = a;
      while (r > Math.PI / 2) r -= Math.PI;   // keep the text the right way up
      while (r < -Math.PI / 2) r += Math.PI;
      c.rot = r;
    }
    bounds(c);
  }
  // The box a node takes up on screen, tilted or not.
  function bounds(c) {
    var co = Math.abs(Math.cos(c.rot || 0)), si = Math.abs(Math.sin(c.rot || 0));
    c.bw = c.w * co + c.h * si; c.bh = c.w * si + c.h * co;
  }
  var SPAN = 2.2;   // radians: the widest a fan opens
  var CONE = 50 * Math.PI / 180;
  function fan(n, kids) {
    var up = edgeList().filter(function(e) { return e.target === n && !e.cross; })[0];
    var src = up ? up.source : {x: n.x - 1, y: n.y};
    var base = Math.atan2(n.y - src.y, n.x - src.x);
    // Only the children this node places: one another open node already holds keeps its place there.
    kids = kids.filter(function(c) { return !c.par || c.par === n || !nodes[c.par.id] || !c.par.open; });
    if (!kids.length) return;
    var m = kids.length;
    // Slots by distance from the middle: 0, +1, -1, +2, -2, ...
    var slot = kids.map(function(_, i) { return i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.ceil(i / 2); });
    var lo = Math.min.apply(null, slot), hi = Math.max.apply(null, slot), mid = (lo + hi) / 2;
    // Room: far enough out that neighbours, a step apart on the arc, clear each other.
    var labels = kids.every(tilts);
    var foot = kids.reduce(function(f, c) { return Math.max(f, tilts(c) ? c.h + 12 : Math.min(c.w, c.h) + 26); }, 0);
    var step = Math.min(labels ? 0.4 : 0.36, (labels ? 2 * CONE : SPAN) / Math.max(1, m - 1));
    var R = Math.max(radius(n) + (labels ? 34 : 40 + kids.reduce(function(r, c) { return Math.max(r, radius(c)); }, 0)),
                     m > 1 ? foot / step : 0);
    // A fan of labels stays within CONE of level, on the side it points to, so no label stands on end.
    if (labels) {
      var half = step * (hi - lo) / 2, right = Math.cos(base) >= 0;
      var b = right ? base : Math.atan2(Math.sin(base), -Math.cos(base));   // mirrored to the right
      b = Math.max(-CONE + half, Math.min(CONE - half, b));
      base = right ? b : Math.PI - b;
      if (!right) step = -step;   // mirrored: keep the first child nearest the original direction
    }
    kids.forEach(function(c, i) {
      var a = base + (slot[i] - mid) * step;
      setTilt(c, a);
      c.par = n; c.hdx = Math.cos(a) * R; c.hdy = Math.sin(a) * R;
      if (!c.placed) { c.x = n.x + Math.cos(a) * 20; c.y = n.y + Math.sin(a) * 20; c.placed = true; }
    });
    // How far the open node's fan reaches: the node itself makes way for it (see push()).
    n.reach = R + kids.reduce(function(r, c) { return Math.max(r, Math.max(c.w, c.h) / 2); }, 0);
  }
  // A node's children change its energy. An open node moves outward along its own edge, away from
  // where it came from, by part of its fan's reach, so its children get room instead of crowding back
  // toward the hub and its siblings; and it repels the nodes around it the more, the more it holds.
  // The push eases in and out over a few dozen ticks.
  var PUSH = 0.5;
  function easePush(n) {
    var want = n.open && n.reach ? n.reach * PUSH : 0;
    n.push = (n.push || 0) + (want - (n.push || 0)) * 0.08;
  }
  function pushDir(c) {
    var dx = c.par ? c.hdx : c.hx, dy = c.par ? c.hdy : c.hy, L = Math.hypot(dx, dy) || 1;
    return [dx / L, dy / L];
  }
  function held(n) {   // children on screen through a tree edge
    return edgeList().filter(function(e) { return e.source === n && !e.cross && !e.target.leaving; }).length;
  }
  // Repulsion acts only between the nodes that hold the web's shape (the hub, the sections, and any
  // node with children on screen), the more the more children each holds; it moves them, and their
  // fans move with them. A leaf is placed by its parent's fan alone, so it never gets shoved along
  // its ray or off it.
  function repel(dmax) {
    var list;
    function q(n) { return !n.leaving && (!n.par || n.kids > 0); }
    function strength(n) { return n.par ? 30 * n.kids : 60 * (1 + 0.5 * (n.kids || 0)); }
    function force(alpha) {
      var big = list.filter(q);
      for (var i = 0; i < big.length; i++) for (var j = i + 1; j < big.length; j++) {
        var a = big[i], b = big[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 > dmax * dmax) continue;
        if (d2 < 1) { dx = 1; dy = 0; d2 = 1; }
        var fa = strength(b) * alpha / d2, fb = strength(a) * alpha / d2;
        a.vx -= dx * fa; a.vy -= dy * fa; b.vx += dx * fb; b.vy += dy * fb;
      }
    }
    force.initialize = function(ns) { list = ns; };
    return force;
  }
  // A pull toward each node's home, read afresh every tick (d3.forceX would cache it).
  function homeForce(k) {
    var list;
    function force(alpha) {
      list.forEach(function(n) {
        easePush(n);
        if (!homed(n) || n.fx != null) return;
        n.vx += (homeX(n) - n.x) * k * alpha; n.vy += (homeY(n) - n.y) * k * alpha;
      });
    }
    force.initialize = function(ns) { list = ns; };
    return force;
  }
  // The anchor in the node's own frame (its dot, for a label; its centre otherwise), and on screen.
  function anchorLocal(c) { return tilts(c) && c.side ? [c.side * -(c.w / 2 - 15.5), 0] : [0, 0]; }
  function anchorAt(c) {
    var l = anchorLocal(c), co = Math.cos(c.rot || 0), si = Math.sin(c.rot || 0);
    return [c.x + l[0] * co - l[1] * si, c.y + l[0] * si + l[1] * co];
  }
  // Home: the anchor's place on the fan, so the centre goes where that puts it.
  function homeOff(c) {
    var l = anchorLocal(c), co = Math.cos(c.rot || 0), si = Math.sin(c.rot || 0);
    return [c.hdx - (l[0] * co - l[1] * si), c.hdy - (l[0] * si + l[1] * co)];
  }
  function homeX(c) { return (c.par ? c.par.x + homeOff(c)[0] : c.hx) + pushDir(c)[0] * (c.push || 0); }
  function homeY(c) { return (c.par ? c.par.y + homeOff(c)[1] : c.hy) + pushDir(c)[1] * (c.push || 0); }
  function homed(c) { return c.par || c.hx != null; }

  sim = d3.forceSimulation()
    .velocityDecay(0.45)
    .alphaDecay(0.035)
    .force('charge', repel(400))
    .force('collide', rectCollide(18))
    .force('home', homeForce(0.5))
    .on('tick', draw);

  function restart(alpha) {
    nodeList().forEach(function(n) { n.kids = held(n); });   // read by the charge strength
    sim.nodes(nodeList());
    sim.force('collide').initialize(nodeList());
    sim.force('home').initialize(nodeList());
    sim.force('charge').initialize(nodeList());
    sim.alpha(alpha).restart();
  }

  // A child's box sits where its centre is; edges run between the nearest points of two boxes' edges.
  function edgePoint(n, tx, ty) {
    var c = Math.cos(-(n.rot || 0)), s = Math.sin(-(n.rot || 0)), gx = tx - n.x, gy = ty - n.y;
    var dx = gx * c - gy * s, dy = gx * s + gy * c;   // the target in the node's own frame
    var t = Math.min(n.w / 2 / (Math.abs(dx) || 1e-9), n.h / 2 / (Math.abs(dy) || 1e-9), 1);
    var lx = dx * t, ly = dy * t, c2 = Math.cos(n.rot || 0), s2 = Math.sin(n.rot || 0);
    return [n.x + lx * c2 - ly * s2, n.y + lx * s2 + ly * c2];
  }
  // A new node sprouts: it is drawn growing out of its parent's centre along its edge to where the
  // layout has it, over SPROUT ms; a node that folds away shrinks back into its parent the same way.
  // Only the drawing moves: the simulation keeps the real positions.
  var SPROUT = 750, WILT = 400;
  function ease(t) { return 1 - Math.pow(1 - t, 2.2); }
  function draw() {
    var now = performance.now(), real = [];
    nodeList().forEach(function(n) {
      var f = 1, src = null;
      if (n.born) { f = ease(Math.min(1, (now - n.born) / SPROUT)); src = n.from; if (f >= 1) { delete n.born; delete n.from; } }
      if (n.died && n.par) { f = 1 - ease(Math.min(1, (now - n.died) / WILT)); src = n.par; }
      if (!src || f >= 1 || !nodes[src.id]) { if (n.faded) { n.el.style.opacity = ''; n.el.style.transition = ''; delete n.faded; } return; }
      // Visible from the start of the sprout (and to the end of the wilt), not after a separate fade.
      n.el.style.transition = 'box-shadow 0.25s ease'; n.el.style.opacity = Math.min(1, 0.25 + 1.5 * f).toFixed(3); n.faded = true;
      real.push([n, n.x, n.y, n.w, n.h]);
      var s = 0.15 + 0.85 * f;
      n.x = src.x + (n.x - src.x) * f; n.y = src.y + (n.y - src.y) * f; n.w *= s; n.h *= s; n.sc = s;
    });
    paint();
    real.forEach(function(r) { r[0].x = r[1]; r[0].y = r[2]; r[0].w = r[3]; r[0].h = r[4]; delete r[0].sc; });
    // Keep drawing until every sprout has finished, even if the layout has come to rest.
    if (!drawPending && nodeList().some(function(n) { return n.born || n.died; }))
      { drawPending = true; requestAnimationFrame(function() { drawPending = false; if (sim.alpha() < sim.alphaMin()) draw(); }); }
  }
  var drawPending = false;
  function paint() {
    // A label lies on the line from its parent's centre through its own: wherever the layout has
    // nudged it, it points along its edge, which runs on that same line to its dot.
    nodeList().forEach(function(n) {
      if (tilts(n) && n.par && nodes[n.par.id]) setTilt(n, Math.atan2(n.y - n.par.y, n.x - n.par.x));
    });
    nodeList().forEach(function(n) {
      n.el.style.transform = 'translate(' + (n.x - n.w / (n.sc || 1) / 2).toFixed(1) + 'px,' + (n.y - n.h / (n.sc || 1) / 2).toFixed(1) + 'px)' +
        (n.rot ? ' rotate(' + (n.rot * 180 / Math.PI).toFixed(2) + 'deg)' : '') +
        (n.sc ? ' scale(' + n.sc.toFixed(3) + ')' : '');
    });
    edgeList().forEach(function(e) {
      var a = e.source, b = e.target, hang = tilts(b) && !e.cross && b.par === a;
      var q = hang ? anchorAt(b) : edgePoint(b, a.x, a.y), p = edgePoint(a, q[0], q[1]);
      paths[e.id].setAttribute('d', 'M' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + 'L' + q[0].toFixed(1) + ',' + q[1].toFixed(1));
      paths[e.id].classList.toggle('out', !!(a.leaving || b.leaving));
      paths[e.id].classList.toggle('cross', e.cross || b.par !== a);   // to a topic another node placed
    });
  }

  // ---- Opening and folding ----
  function open(n, again) {
    // One topic open at a time, and one paper or post: the screen stays a picture, not a pile.
    if (!again && (n.type === 'theme' || n.type === 'item'))
      nodeList().forEach(function(o) { if (o !== n && o.type === n.type && o.open) close(o, true); });
    n.open = true;
    n.el.classList.add('open');
    if (n.type === 'item') { resized(n); return; }
    var kids = childrenOf(n).map(function(id) { var c = addNode(id, n); addEdge(n, c); return c; });
    fan(n, kids);
    // A paper or post also joins every other topic of its own that is on screen (a fainter edge):
    // that is where the web closes up.
    if (n.type === 'theme') kids.forEach(function(c) {
      if (c.type !== 'item') return;
      items[c.key].themes.forEach(function(t) { var o = nodes['theme:' + t]; if (o && o !== n && !o.leaving) addEdge(o, c, true); });
    });
    focusOn([n].concat(kids));
    restart(0.8);
  }
  // Fold: drop this node's edges to its children; a child that nothing open still holds folds too
  // and fades out.
  function close(n, quiet) {
    n.open = false; n.showAll = false;
    n.el.classList.remove('open');
    if (n.type === 'item') { if (!quiet) resized(n); else measure(n); return; }
    Object.keys(edges).forEach(function(k) { if (edges[k].source === n && !edges[k].cross) removeEdge(k); });
    sweep();
    var adopt = [];
    nodeList().forEach(function(c) {
      if (c.par !== n || c.leaving) return;
      var e = edgeList().filter(function(e) { return e.target === c && !e.cross && e.source.open; })[0];
      if (e && adopt.indexOf(e.source) < 0) adopt.push(e.source);
    });
    adopt.forEach(function(o) {
      fan(o, edgeList().filter(function(e) { return e.source === o && !e.cross; }).map(function(e) { return e.target; }));
    });
    if (!quiet) { focusOn([n]); restart(0.5); }
  }
  function sweep() {
    var held = true;
    while (held) {
      held = false;
      nodeList().forEach(function(c) {
        if (c.type === 'hub' || c.type === 'section' || c.leaving) return;
        var parents = edgeList().filter(function(e) { return e.target === c && !e.cross && e.source.open && !e.source.leaving; });
        if (!parents.length) {
          held = true;
          c.leaving = true; c.open = false;
          if (!reduce) c.died = performance.now();
          c.el.classList.add('leaving');
          Object.keys(edges).forEach(function(k) { if (edges[k].source === c || edges[k].target === c) removeEdge(k); });
          setTimeout(function() { if (c.leaving) { c.el.remove(); delete nodes[c.id]; restart(0.1); } }, 420);
        }
      });
    }
  }
  function toggle(n) {
    if (n.type === 'hub' || n.type === 'inst' || n.type === 'photo') return;
    if (n.type === 'more') {   // show the rest of its parent's children
      var parent = nodes[n.parentId];
      parent.showAll = true;
      removeNodeNow(n);
      open(parent, true);
      return;
    }
    n.open ? close(n) : open(n);
  }
  function removeNodeNow(n) {
    Object.keys(edges).forEach(function(k) { if (edges[k].source === n || edges[k].target === n) removeEdge(k); });
    n.el.remove(); delete nodes[n.id];
  }
  function resized(n) { measure(n); focusOn([n]); restart(0.3); }

  function light(id) {
    Object.keys(paths).forEach(function(k) { var e = edges[k]; paths[k].classList.toggle('lit', !!id && (e.source.id === id || e.target.id === id)); });
  }

  // ---- The camera ----
  // `cam` is drawn; `aim` is where it is heading. Zooms ease toward their aim; a release after a drag
  // keeps gliding (`vel`) and slows down; after a click that opens something, the camera follows
  // the new part of the web (`goal`) until the visitor moves it.
  var KMIN = 0.15, KMAX = 2.5;
  var cam = {x: 0, y: 0, k: 1}, aim = null, vel = null, goal = null, followUntil = 0, moved = false;
  // The dotted grid lies on the paper, under the web: it pans and zooms with it. Every fifth dot is
  // a little stronger, as in a notebook; zoomed far out, the fine dots fade so the grid stays light.
  var GRID = 24;
  function applyCam() {
    world.style.transform = 'translate(' + cam.x.toFixed(1) + 'px,' + cam.y.toFixed(1) + 'px) scale(' + cam.k.toFixed(4) + ')';
    var g = GRID * cam.k, G = g * 5, fine = Math.max(0, Math.min(1, (g - 7) / 8));
    var st = stage.style;
    st.backgroundSize = G + 'px ' + G + 'px, ' + g + 'px ' + g + 'px';
    st.backgroundPosition = cam.x + 'px ' + cam.y + 'px, ' + cam.x + 'px ' + cam.y + 'px';
    st.setProperty('--fine', (0.16 * fine).toFixed(3));
  }
  function focusOn(list) { goal = list; followUntil = performance.now() + 1600; vel = null; }
  function frameFor(list, kmin) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    list.forEach(function(n) { if (!n.leaving) { var bw = n.bw || n.w, bh = n.bh || n.h; x0 = Math.min(x0, n.x - bw / 2); x1 = Math.max(x1, n.x + bw / 2); y0 = Math.min(y0, n.y - bh / 2); y1 = Math.max(y1, n.y + bh / 2); } });
    var W = window.innerWidth, H = window.innerHeight - 40;
    var k = Math.max(kmin || 0.35, Math.min(1, (W - 120) / (x1 - x0), (H - 120) / (y1 - y0)));
    return {k: k, x: W / 2 - (x0 + x1) / 2 * k, y: H / 2 - (y0 + y1) / 2 * k};
  }
  // Zoom by `f` keeping the screen point (px, py) still.
  function zoomAt(px, py, f, now) {
    var base = aim || cam, k = Math.max(KMIN, Math.min(KMAX, base.k * f)), r = k / base.k;
    var next = {k: k, x: px - (px - base.x) * r, y: py - (py - base.y) * r};
    goal = null; vel = null;
    if (now || reduce) { cam = next; aim = null; applyCam(); } else aim = next;
  }
  function stopMotion() { goal = null; aim = null; vel = null; }
  var last = performance.now();
  (function frame(now) {
    var dt = Math.min(50, now - last); last = now;
    if (goal && now <= followUntil) aim = frameFor(goal);
    else if (goal) goal = null;
    if (aim) {
      var t = reduce ? 1 : 1 - Math.pow(1 - (goal ? 0.09 : 0.22), dt / 16.7);
      cam.k += (aim.k - cam.k) * t; cam.x += (aim.x - cam.x) * t; cam.y += (aim.y - cam.y) * t;
      if (!goal && Math.abs(aim.k - cam.k) < 1e-4 && Math.abs(aim.x - cam.x) < 0.3 && Math.abs(aim.y - cam.y) < 0.3) { cam = aim; aim = null; }
      applyCam();
    } else if (vel) {
      cam.x += vel.x * dt; cam.y += vel.y * dt;
      var decay = Math.pow(0.996, dt);   // the glide halves in about 170 ms
      vel.x *= decay; vel.y *= decay;
      if (Math.hypot(vel.x, vel.y) < 0.01) vel = null;
      applyCam();
    }
    requestAnimationFrame(frame);
  })(last);

  // Drag to pan (anywhere, boxes included: a drag is not a click); two fingers on a touch screen
  // pan and pinch together.
  var pts = {}, drag = null, pinch = null, trail = [];
  function center() { var ks = Object.keys(pts), x = 0, y = 0; ks.forEach(function(k) { x += pts[k].x; y += pts[k].y; }); return [x / ks.length, y / ks.length]; }
  function spread() { var ks = Object.keys(pts); return ks.length < 2 ? 0 : Math.hypot(pts[ks[0]].x - pts[ks[1]].x, pts[ks[0]].y - pts[ks[1]].y); }
  stage.addEventListener('pointerdown', function(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    pts[e.pointerId] = {x: e.clientX, y: e.clientY};
    stopMotion();
    if (Object.keys(pts).length === 1) { moved = false; drag = {x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y}; trail = [[performance.now(), e.clientX, e.clientY]]; }
    else { var c = center(); pinch = {c: c, d: spread(), cam: {x: cam.x, y: cam.y, k: cam.k}}; drag = null; moved = true; }
  });
  window.addEventListener('pointermove', function(e) {
    if (!pts[e.pointerId]) return;
    pts[e.pointerId] = {x: e.clientX, y: e.clientY};
    if (pinch) {
      var c = center(), d = spread() || pinch.d, k = Math.max(KMIN, Math.min(KMAX, pinch.cam.k * d / pinch.d)), r = k / pinch.cam.k;
      cam = {k: k, x: c[0] - (pinch.c[0] - pinch.cam.x) * r, y: c[1] - (pinch.c[1] - pinch.cam.y) * r};
      applyCam();
      return;
    }
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!moved && Math.hypot(dx, dy) < 4) return;
    if (!moved) { moved = true; stage.classList.add('dragging'); try { stage.setPointerCapture(e.pointerId); } catch (err) {} }
    cam.x = drag.cx + dx; cam.y = drag.cy + dy; applyCam();
    var now = performance.now();
    trail.push([now, e.clientX, e.clientY]);
    while (trail.length > 2 && now - trail[0][0] > 80) trail.shift();
  });
  function release(e) {
    if (!pts[e.pointerId]) return;
    delete pts[e.pointerId];
    var left = Object.keys(pts).length;
    if (pinch) { if (left < 2) pinch = null; if (left === 1) { var k = Object.keys(pts)[0]; drag = {x: pts[k].x, y: pts[k].y, cx: cam.x, cy: cam.y}; trail = []; } return; }
    if (drag && moved && trail.length > 1 && !reduce) {
      // Let go while moving: keep gliding at the speed of the last 80 ms.
      var a = trail[0], b = trail[trail.length - 1], dt = Math.max(16, b[0] - a[0]);
      if (performance.now() - b[0] < 60) vel = {x: (b[1] - a[1]) / dt, y: (b[2] - a[2]) / dt};
    }
    drag = null; stage.classList.remove('dragging');
    setTimeout(function() { moved = false; }, 0);
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  // A mouse wheel zooms about the pointer. On a trackpad, two fingers pan and a pinch zooms (the
  // browser reports a pinch as a wheel event with ctrlKey).
  function isMouseWheel(e) {
    return e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 40 && Number.isInteger(e.deltaY));
  }
  stage.addEventListener('wheel', function(e) {
    e.preventDefault();
    if (e.ctrlKey) { goal = null; vel = null; aim = null; zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.012), true); }
    else if (isMouseWheel(e)) zoomAt(e.clientX, e.clientY, Math.exp(-(e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY) * 0.0022));
    else { stopMotion(); cam.x -= e.deltaX; cam.y -= e.deltaY; applyCam(); }
  }, {passive: false});

  // Double-click empty space to zoom in there (shift: out).
  stage.addEventListener('dblclick', function(e) {
    if (e.target.closest('.node')) return;
    zoomAt(e.clientX, e.clientY, e.shiftKey ? 1 / 1.8 : 1.8);
  });

  function fitAll() { goal = null; vel = null; aim = frameFor(nodeList(), KMIN); }
  function zoomBy(f) { zoomAt(window.innerWidth / 2, (window.innerHeight - 40) / 2, f); }
  document.getElementById('zoom-in').addEventListener('click', function() { zoomBy(1.5); });
  document.getElementById('zoom-out').addEventListener('click', function() { zoomBy(1 / 1.5); });
  document.getElementById('fit').addEventListener('click', fitAll);
  window.addEventListener('keydown', function(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var step = 120;
    if (e.key === '+' || e.key === '=') zoomBy(1.5);
    else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.5);
    else if (e.key === '0' || e.key === 'f') fitAll();
    else if (e.key.indexOf('Arrow') === 0) {
      var b = aim || cam;
      aim = {k: b.k, x: b.x + (e.key === 'ArrowLeft' ? step : e.key === 'ArrowRight' ? -step : 0), y: b.y + (e.key === 'ArrowUp' ? step : e.key === 'ArrowDown' ? -step : 0)};
      goal = null; vel = null; e.preventDefault();
    }
  });

  // ---- Home: the portrait ----
  var hub;
  function home() {
    nodeList().forEach(function(n) { if (n.type === 'section' && n.open) { n.open = false; n.el.classList.remove('open'); Object.keys(edges).forEach(function(k) { if (edges[k].source === n) removeEdge(k); }); } });
    sweep();
    focusOn(nodeList().filter(function(n) { return n.type === 'hub' || n.type === 'section'; }));
    restart(0.5);
  }
  document.getElementById('home').addEventListener('click', home);
  window.addEventListener('keydown', function(e) { if (e.key === 'Escape') home(); });

  function start() {
    hub = addNode('hub', {x: 0, y: 0});
    hub.x = 0; hub.y = 0; hub.fx = 0; hub.fy = 0;
    hub.el.classList.remove('entering');
    SECTIONS.forEach(function(s) {
      var c = addNode('sec:' + s.id, hub);
      c.x = s.dir[0] * 420; c.y = s.dir[1] * 220; c.hx = c.x; c.hy = c.y; c.placed = true;
      addEdge(hub, c);
    });
    var first = frameFor(nodeList().map(function(n) { return {x: n.x, y: n.y, w: n.w, h: n.h}; }));
    cam = {x: first.x, y: first.y, k: first.k}; applyCam();
    focusOn(nodeList());
    restart(1);
  }
  window.addEventListener('resize', function() { focusOn(goal || nodeList()); });
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
