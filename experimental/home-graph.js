// Home page as a graph (desktop prototype): the page's boxes become nodes placed by a small force
// layout, joined by thin curved edges. Some boxes sprout: clicking Fun sends its photos out as small
// cards of their own, and clicking About sends out the places on its career path; a second click
// folds them back. Below DESKTOP px the page keeps its usual stacked layout.
(function() {
  var DESKTOP = 1100;
  // Width (px) and a loose target for each main box: its centre across (a fraction of the layout's
  // width) and its top (px), which keep the reading order sensible. Targeting the top, not the
  // centre, lets a box that grows (the publications list opened) grow downward.
  var MAIN = {
    'name-container': {w: 400, tx: 0.24, ty: 40},
    'mugshot':        {w: 330, tx: 0.56, ty: 20},
    'interests':      {w: 470, tx: 0.25, ty: 200},
    'blogbox':        {w: 300, tx: 0.84, ty: 300},
    'publications':   {w: 500, tx: 0.68, ty: 440},
    'fun':            {w: 420, tx: 0.27, ty: 780}
  };
  var EDGES = [
    ['name-container', 'mugshot'], ['name-container', 'interests'],
    ['interests', 'publications'], ['interests', 'blogbox'],
    ['blogbox', 'publications'], ['interests', 'fun']
  ];
  var GAP = 46, CHILD_GAP = 26;   // the space springs aim for between joined boxes (edge to edge)
  var SHOWN = 5;                  // publications shown while the list is collapsed
  var MS = 900;                   // glide time (ms)

  var container = document.getElementById('container');
  var nodes = {}, pos = {}, size = {}, open = {}, leaving = {}, svg, edgeEls = {}, on = false, anim = 0;
  Object.keys(MAIN).forEach(function(id) { MAIN[id].el = document.getElementById(id); nodes[id] = MAIN[id]; });

  // A deterministic pseudo-random number per string, for gaps that vary a little.
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1000) / 1000; }

  // ---- Sprouts: child cards made from parts of a box, put back when the graph is turned off ----
  var SPROUTS = {
    // arc: the directions (degrees; 0 = right, 90 = down) the children fan out over.
    fun: {w: 210, arc: [-10, 120], wrap: '<div class="project"></div>', items: function() { return [].slice.call(document.querySelectorAll('#fun .project .thumbnail')); },
          hint: 'Photos'},
    interests: {w: 330, arc: [250, 150], wrap: '<ul class="trajectory"></ul>', items: function() { return [].slice.call(document.querySelectorAll('#interests .trajectory li')); },
                hint: null}   // its summary line is the hint
  };
  Object.keys(SPROUTS).forEach(function(pid) {
    var S = SPROUTS[pid];
    S.items = S.items();
    S.homes = S.items.map(function(el) { return [el.parentNode, el.nextSibling]; });
    S.kids = S.items.map(function(el, i) {
      var card = document.createElement('div');
      card.className = 'box hg-child hg-child-' + pid;
      card.innerHTML = S.wrap;   // keeps the part's own styles (thumbnail size, institution logo)
      var id = pid + '-' + i;
      var n = S.items.length, deg = S.arc[0] + (S.arc[1] - S.arc[0]) * (n > 1 ? i / (n - 1) : 0.5);
      nodes[id] = {el: card, w: S.w, parent: pid, angle: deg * Math.PI / 180};
      return id;
    });
    if (S.hint) {
      var b = document.createElement('button');
      b.className = 'hg-more hg-sprout-hint';
      b.textContent = S.hint;
      nodes[pid].el.appendChild(b);
      S.hintEl = b;
    }
  });
  var summary = document.querySelector('#interests details summary');
  SPROUTS.interests.hintEl = summary;

  function setHints() {
    Object.keys(SPROUTS).forEach(function(pid) {
      var h = SPROUTS[pid].hintEl;
      if (h) { h.classList.toggle('hg-open', !!open[pid]); h.setAttribute('aria-expanded', !!open[pid]); }
    });
  }

  function toggleSprout(pid) {
    open[pid] = !open[pid];
    var S = SPROUTS[pid];
    S.kids.forEach(function(id) {
      var el = nodes[id].el;
      if (open[pid]) {
        delete leaving[id];
        if (!pos[id]) {   // sprout from the parent's centre
          container.appendChild(el);
          el.style.width = nodes[id].w + 'px';
          size[id] = [el.offsetWidth, el.offsetHeight];
          pos[id] = pos[pid].slice();
        }
        el.classList.add('hg-entering');
        requestAnimationFrame(function() { requestAnimationFrame(function() { el.classList.remove('hg-entering'); }); });
      } else {
        leaving[id] = true;
        el.classList.add('hg-entering');   // fades out while it glides home
      }
    });
    setHints();
    relayout(true);
  }

  Object.keys(SPROUTS).forEach(function(pid) {
    // A click anywhere on the box (not on a link, a button or the photos) or on its hint toggles.
    nodes[pid].el.addEventListener('click', function(e) {
      if (!on) return;
      if (e.target.closest('summary') === summary && pid === 'interests') { e.preventDefault(); toggleSprout(pid); return; }
      if (e.target.closest('a, button:not(.hg-sprout-hint), img, .hg-more:not(.hg-sprout-hint)')) return;
      if (String(window.getSelection())) return;   // selecting text is not a click
      toggleSprout(pid);
    });
  });

  // ---- Collapsing the publications list ----
  var pubs = [].slice.call(document.querySelectorAll('#publications > ul > li'));
  var toggle = document.createElement('button');
  toggle.className = 'hg-more';
  document.querySelector('#publications > ul').after(toggle);
  function setPubs(o) {
    pubs.forEach(function(li, i) { li.classList.toggle('hg-hidden', !o && i >= SHOWN); });
    toggle.textContent = o ? 'Fewer publications' : 'All ' + pubs.length + ' publications';
    toggle.setAttribute('aria-expanded', o);
  }
  setPubs(true);   // the full list to start with; the link folds it to the 5 most recent
  toggle.addEventListener('click', function() {
    setPubs(toggle.getAttribute('aria-expanded') !== 'true');
    if (on) relayout(true);
  });

  // ---- The graph: which nodes and edges are shown ----
  function shown() {
    var ids = Object.keys(MAIN);
    Object.keys(SPROUTS).forEach(function(pid) {
      SPROUTS[pid].kids.forEach(function(id) { if (open[pid] || leaving[id]) ids.push(id); });
    });
    return ids;
  }
  function edges() {
    var es = EDGES.slice();
    Object.keys(SPROUTS).forEach(function(pid) {
      SPROUTS[pid].kids.forEach(function(id) { if (open[pid] || leaving[id]) es.push([pid, id]); });
    });
    return es;
  }

  function measure(ids) {
    ids.forEach(function(id) {
      var el = nodes[id].el;
      el.style.width = nodes[id].w + 'px';
      size[id] = [el.offsetWidth, el.offsetHeight];
    });
  }

  // Run the forces to rest from `start` (centres); returns the final centres. Children that are
  // folding away are left out and sent to their parent's place.
  function solve(start, Wl) {
    var ids = shown().filter(function(id) { return !leaving[id]; }), es = edges().filter(function(e) { return !leaving[e[1]]; });
    var p = {}; ids.forEach(function(id) { p[id] = start[id].slice(); });
    // Children start at their spots on the ring, not on top of their parent (where pushing them
    // out of it would send them all the same way).
    ids.forEach(function(id) { if (nodes[id].parent) p[id] = ringSpot(id, p); });
    for (var it = 0; it < 500; it++) {
      var a = 1 - it / 500;
      // A weak pull toward each main box's target. Each child is pulled to its own spot on a ring
      // around its parent, so the children fan out instead of queueing in a line.
      ids.forEach(function(id) {
        var n = nodes[id];
        if (n.parent) {
          var t = ringSpot(id, p);
          p[id][0] += (t[0] - p[id][0]) * 0.08 * a;
          p[id][1] += (t[1] - p[id][1]) * 0.08 * a;
          return;
        }
        p[id][0] += (n.tx * Wl - p[id][0]) * 0.02 * a;
        p[id][1] += (n.ty + size[id][1] / 2 - p[id][1]) * 0.02 * a;
      });
      // Springs: joined boxes drift to about GAP apart, measured and pulled between their nearest
      // edges (not their centres, which for a tall box would drag its neighbours down its length).
      es.forEach(function(e) {
        if (nodes[e[1]].parent) return;   // children: the ring above
        var A = p[e[0]], B = p[e[1]], sa = size[e[0]], sb = size[e[1]], child = false;
        var dx = B[0] - A[0], dy = B[1] - A[1];
        var gx = Math.max(0, Math.abs(dx) - (sa[0] + sb[0]) / 2) * Math.sign(dx);
        var gy = Math.max(0, Math.abs(dy) - (sa[1] + sb[1]) / 2) * Math.sign(dy);
        var gap = Math.hypot(gx, gy);
        if (!gap) return;
        var f = (gap - (child ? CHILD_GAP : GAP)) * 0.03 * a;
        // A child moves; its parent mostly holds its place.
        var wa = child ? 0.15 : 1;
        A[0] += gx / gap * f * wa; A[1] += gy / gap * f * wa; B[0] -= gx / gap * f; B[1] -= gy / gap * f;
      });
      // No overlaps: push apart along the axis that needs the smaller move; gaps vary per pair.
      // A main box gives way less than a child does.
      for (var i = 0; i < ids.length; i++) for (var j = i + 1; j < ids.length; j++) {
        var u = ids[i], v = ids[j], P = p[u], Q = p[v];
        var g = (nodes[u].parent && nodes[v].parent ? 12 : 26) + 22 * hash(u + v);
        var ox = (size[u][0] + size[v][0]) / 2 + g - Math.abs(Q[0] - P[0]);
        var oy = (size[u][1] + size[v][1]) / 2 + g - Math.abs(Q[1] - P[1]);
        if (ox > 0 && oy > 0) {
          var mu = nodes[u].parent ? 1 : 0.35, mv = nodes[v].parent ? 1 : 0.35, s = mu + mv;
          if (ox < oy) { var sx = Q[0] >= P[0] ? 1 : -1; P[0] -= sx * ox * mu / s; Q[0] += sx * ox * mv / s; }
          else { var sy = Q[1] >= P[1] ? 1 : -1; P[1] -= sy * oy * mu / s; Q[1] += sy * oy * mv / s; }
        }
      }
      // Inside the layout's width, below its top.
      ids.forEach(function(id) {
        var hw = size[id][0] / 2, hh = size[id][1] / 2;
        p[id][0] = Math.max(hw, Math.min(Wl - hw, p[id][0]));
        p[id][1] = Math.max(hh, p[id][1]);
      });
    }
    Object.keys(leaving).forEach(function(id) { p[id] = p[nodes[id].parent].slice(); });
    return p;
  }

  // A child's spot: on an ellipse around its parent, in the child's direction (its place on the arc).
  function ringSpot(id, p) {
    var n = nodes[id], P = p[n.parent], ps = size[n.parent], cs = size[id], R = 50;
    return [P[0] + Math.cos(n.angle) * (ps[0] / 2 + cs[0] / 2 + R), P[1] + Math.sin(n.angle) * (ps[1] / 2 + cs[1] / 2 + R)];
  }

  function layoutWidth() { return Math.min(1320, window.innerWidth - 80); }

  function place(p) {
    var bottom = 0;
    shown().forEach(function(id) {
      var s = size[id];
      nodes[id].el.style.transform = 'translate(' + (p[id][0] - s[0] / 2).toFixed(1) + 'px,' + (p[id][1] - s[1] / 2).toFixed(1) + 'px)';
      if (!leaving[id]) bottom = Math.max(bottom, p[id][1] + s[1] / 2);
    });
    container.style.height = (bottom + 40) + 'px';
    svg.setAttribute('height', bottom + 40);
    drawEdges(p);
  }

  // The nearest points of two boxes (centres c, sizes s), one on each: along an axis where their
  // extents overlap, the middle of the overlap; otherwise their facing edges. When two corners face
  // each other, each point moves 14 px off its corner, so the edge does not start at a corner.
  function nearest(c1, s1, c2, s2) {
    var a = [], b = [], apart = 0;
    for (var k = 0; k < 2; k++) {
      var lo1 = c1[k] - s1[k] / 2, hi1 = c1[k] + s1[k] / 2, lo2 = c2[k] - s2[k] / 2, hi2 = c2[k] + s2[k] / 2;
      var lo = Math.max(lo1, lo2), hi = Math.min(hi1, hi2);
      if (lo <= hi) a[k] = b[k] = (lo + hi) / 2;
      else { apart++; if (hi1 < lo2) { a[k] = hi1; b[k] = lo2; } else { a[k] = lo1; b[k] = hi2; } }
    }
    if (apart === 2) {
      var k2 = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]) ? 1 : 0, sg = Math.sign(c2[k2] - c1[k2]);
      a[k2] -= sg * 14; b[k2] += sg * 14;
    }
    return [a, b];
  }

  function edgeEl(key, child) {
    if (edgeEls[key]) return edgeEls[key];
    var ns = svg.namespaceURI, g = document.createElementNS(ns, 'g');
    var line = document.createElementNS(ns, 'path'), d0 = document.createElementNS(ns, 'circle'), d1 = document.createElementNS(ns, 'circle');
    d0.setAttribute('r', child ? 2 : 2.6); d1.setAttribute('r', child ? 2 : 2.6);
    g.appendChild(line); g.appendChild(d0); g.appendChild(d1); svg.appendChild(g);
    if (child) g.setAttribute('class', 'hg-child-edge');
    return (edgeEls[key] = {g: g, line: line, d0: d0, d1: d1});
  }

  function drawEdges(p) {
    var keep = {};
    edges().forEach(function(e) {
      var key = e[0] + '>' + e[1], A = p[e[0]], B = p[e[1]], E = edgeEl(key, !!nodes[e[1]].parent);
      keep[key] = true;
      var ab = nearest(A, size[e[0]], B, size[e[1]]), a = ab[0], b = ab[1];
      var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      var bend = (hash(key) < 0.5 ? 1 : -1) * Math.min(40, L * 0.18);   // a gentle curve, either side
      var mx = (a[0] + b[0]) / 2 - dy / L * bend, my = (a[1] + b[1]) / 2 + dx / L * bend;
      E.line.setAttribute('d', 'M' + a[0].toFixed(1) + ',' + a[1].toFixed(1) + 'Q' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + b[0].toFixed(1) + ',' + b[1].toFixed(1));
      E.d0.setAttribute('cx', a[0]); E.d0.setAttribute('cy', a[1]);
      E.d1.setAttribute('cx', b[0]); E.d1.setAttribute('cy', b[1]);
      E.g.style.opacity = leaving[e[1]] ? 0 : '';
    });
    Object.keys(edgeEls).forEach(function(k) { if (!keep[k]) { edgeEls[k].g.remove(); delete edgeEls[k]; } });
  }

  function current(ids) {
    var p = {};
    ids.forEach(function(id) { p[id] = pos[id] ? pos[id].slice() : [nodes[id].tx * layoutWidth(), nodes[id].ty + size[id][1] / 2]; });
    return p;
  }

  // Children that finished folding away leave the page.
  function finishLeaving() {
    Object.keys(leaving).forEach(function(id) { nodes[id].el.remove(); delete pos[id]; delete leaving[id]; });
    drawEdges(pos);
  }

  // Lay out again (after a resize, a box changing size or a sprout); `animate` glides from the old places.
  function relayout(animate) {
    var ids = shown();
    measure(ids);
    var Wl = layoutWidth(), from = current(ids), to = solve(from, Wl);
    container.style.width = Wl + 'px';
    svg.setAttribute('width', Wl);
    cancelAnimationFrame(anim);
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || reduce) { pos = to; place(to); finishLeaving(); return; }
    var t0 = performance.now();
    (function step(now) {
      var u = Math.min(1, (now - t0) / MS), e = 1 - Math.pow(1 - u, 3), p = {};
      ids.forEach(function(id) { p[id] = [from[id][0] + (to[id][0] - from[id][0]) * e, from[id][1] + (to[id][1] - from[id][1]) * e]; });
      pos = p; place(p);
      if (u < 1) anim = requestAnimationFrame(step); else finishLeaving();
    })(t0);
  }

  // ---- Hover: a box brings out its edges ----
  function hover(id) {
    container.classList.toggle('hg-hovering', !!id);
    Object.keys(edgeEls).forEach(function(k) {
      var e = k.split('>');
      edgeEls[k].g.classList.toggle('hg-lit', !!id && (e[0] === id || e[1] === id));
    });
  }

  function enable() {
    on = true;
    document.body.classList.add('hg');
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'hg-edges');
      Object.keys(nodes).forEach(function(id) {
        nodes[id].el.addEventListener('mouseenter', function() { if (on) hover(id); });
        nodes[id].el.addEventListener('mouseleave', function() { if (on) hover(null); });
      });
    }
    container.prepend(svg);
    Object.keys(MAIN).forEach(function(id) { container.appendChild(nodes[id].el); });   // out of the two columns
    // The sprouting parts move into their cards.
    Object.keys(SPROUTS).forEach(function(pid) {
      var S = SPROUTS[pid];
      S.items.forEach(function(el, i) { nodes[S.kids[i]].el.firstChild.appendChild(el); });
    });
    setHints();
    // The opening settle: from a slightly drawn-in arrangement out to the resting layout.
    var ids = Object.keys(MAIN);
    measure(ids);
    var Wl = layoutWidth(), start = {};
    ids.forEach(function(id) { start[id] = [Wl / 2 + (MAIN[id].tx * Wl - Wl / 2) * 0.85, MAIN[id].ty * 0.85 + 40 + size[id][1] / 2]; });
    pos = start;
    relayout(true);
  }

  function disable() {
    on = false;
    cancelAnimationFrame(anim);
    document.body.classList.remove('hg');
    var c1 = document.getElementById('column-1'), c2 = document.getElementById('column-2');
    ['name-container', 'interests', 'fun'].forEach(function(id) { c1.appendChild(nodes[id].el); });
    ['mugshot', 'blogbox', 'publications'].forEach(function(id) { c2.appendChild(nodes[id].el); });
    Object.keys(SPROUTS).forEach(function(pid) {
      var S = SPROUTS[pid];
      S.items.forEach(function(el, i) { S.homes[i][0].insertBefore(el, S.homes[i][1]); });
      S.kids.forEach(function(id) { nodes[id].el.remove(); });
      open[pid] = false;
    });
    leaving = {};
    Object.keys(MAIN).forEach(function(id) { nodes[id].el.style.transform = ''; nodes[id].el.style.width = ''; });
    container.style.width = ''; container.style.height = '';
    if (svg) svg.remove();
    Object.keys(edgeEls).forEach(function(k) { edgeEls[k].g.remove(); });
    edgeEls = {}; pos = {};
  }

  function check() {
    var want = window.innerWidth >= DESKTOP;
    if (want && !on) enable();
    else if (!want && on) disable();
    else if (on) relayout(false);
  }
  var t; window.addEventListener('resize', function() { clearTimeout(t); t = setTimeout(check, 150); });
  // Wait for the fonts and photos, so the boxes are measured at their real heights.
  window.addEventListener('load', check);
})();
