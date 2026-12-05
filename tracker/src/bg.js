/* 3D wireframe backgrounds, one scene per tab. Hand-written projection, no libraries. */
(function () {
'use strict';
var PAL = { green: [47, 111, 79], blue: [47, 111, 179], amber: [200, 120, 20], purple: [120, 85, 175], red: [179, 38, 30], grey: [120, 125, 135] };
var SUBJ = [PAL.green, PAL.blue, PAL.purple, PAL.amber, PAL.red];
var cv = document.createElement('canvas');
cv.id = 'bg'; cv.setAttribute('aria-hidden', 'true');
document.body.insertBefore(cv, document.body.firstChild);
var ctx = cv.getContext('2d'), W = 0, H = 0, F = 600;
var mode = 'on';                       // on | still | off
try { mode = localStorage.getItem('fde-bg') || 'on'; } catch (e) {}
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce && mode === 'on') mode = 'still';
var mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0, t0 = performance.now(), data = {}, name = 'today';
var cur = null, prev = null, fade = 1;

function resize() {
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  W = window.innerWidth; H = window.innerHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  F = Math.min(W, H) * 0.95 + 160;
  draw();
}

/* ---------- geometry helpers (all return arrays of [x1,y1,z1,x2,y2,z2]) ---------- */
function box(cx, cy, cz, w, h, d) {
  var x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2, L = [];
  L.push([x0, y0, z0, x1, y0, z0], [x1, y0, z0, x1, y1, z0], [x1, y1, z0, x0, y1, z0], [x0, y1, z0, x0, y0, z0]);
  L.push([x0, y0, z1, x1, y0, z1], [x1, y0, z1, x1, y1, z1], [x1, y1, z1, x0, y1, z1], [x0, y1, z1, x0, y0, z1]);
  L.push([x0, y0, z0, x0, y0, z1], [x1, y0, z0, x1, y0, z1], [x1, y1, z0, x1, y1, z1], [x0, y1, z0, x0, y1, z1]);
  return L;
}
function poly(pts, closed) {
  var L = [];
  for (var i = 0; i < pts.length - 1; i++) L.push([pts[i][0], pts[i][1], pts[i][2], pts[i + 1][0], pts[i + 1][1], pts[i + 1][2]]);
  if (closed) L.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[pts.length - 1][2], pts[0][0], pts[0][1], pts[0][2]]);
  return L;
}
function circle(cx, cy, cz, r, n, plane) {
  var p = [];
  for (var i = 0; i < n; i++) {
    var a = i / n * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r;
    p.push(plane === 'xz' ? [cx + c, cy, cz + s] : [cx + c, cy + s, cz]);
  }
  return poly(p, true);
}
function seeded(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function obj(o) { o.pos = o.pos || [0, 0, 0]; o.lines = o.lines || []; o.dots = o.dots || []; o.labels = o.labels || []; o.col = o.col || PAL.green; return o; }

/* ---------- scenes ---------- */
function sceneToday() {   // floating code windows and FDE keywords
  var R = seeded(7), objs = [], i;
  var spots = [[-7.4, 1.8, 1], [7.2, 2.2, -1], [-6.4, -2.6, -2], [7.6, -1.6, 2], [0.6, 3.8, -5], [-9.4, -0.4, -4], [4.4, -3.4, -4], [-3.2, 0.4, -9]];
  spots.forEach(function (p, k) {
    var L = [].concat(poly([[-1.6, -1, 0], [1.6, -1, 0], [1.6, 1, 0], [-1.6, 1, 0]], true), [[-1.6, 0.68, 0, 1.6, 0.68, 0]]);
    var dots = [[-1.38, 0.84, 0, 0.05], [-1.2, 0.84, 0, 0.05], [-1.02, 0.84, 0, 0.05]];
    for (i = 0; i < 6; i++) { var ind = (R() > 0.55 ? 0.3 : 0) - 1.35, len = 0.6 + R() * 1.7; L.push([ind, 0.4 - i * 0.24, 0, ind + len, 0.4 - i * 0.24, 0]); }
    objs.push(obj({ pos: p, sway: [0.5, 0.25 + R() * 0.2, R() * 6], bob: [0.18, 0.4 + R() * 0.3, R() * 6], lines: L, dots: dots, col: [PAL.green, PAL.blue, PAL.purple][k % 3] }));
  });
  var words = ['API', 'RAG', 'MCP', 'SQL', 'eval', 'agent', 'deploy', 'JSON', 'git', '200 OK', '{ }', 'LLM', 'docker', 'prompt'];
  words.forEach(function (w, k) {
    var a = k / words.length * Math.PI * 2;
    objs.push(obj({ pos: [Math.cos(a) * 9 * (0.75 + R() * 0.4), (R() - 0.5) * 6, Math.sin(a) * 5 - 2], bob: [0.3, 0.3 + R() * 0.3, R() * 6], labels: [[w, 0, 0, 0, 20 + R() * 8]], col: SUBJ[k % 5] }));
  });
  return { objs: objs, pitch: 0.12, yaw: 0, D: 11, drift: 0.12 };
}
function scenePlan() {    // a road of 26 week-blocks climbing away, flags at milestones
  var objs = [], wd = data.weeks || [], cw = data.curWeek || 1, pts = [], i;
  for (i = 0; i < 26; i++) {
    var x = -9 + i * 0.72, y = -3.2 + i * 0.26, z = Math.sin(i * 0.45) * 1.4;
    pts.push([x, y, z]);
    var done = (wd[i] || 0) >= 7, part = (wd[i] || 0) > 0, col = done ? PAL.green : (i + 1 === cw ? PAL.amber : (part ? PAL.amber : PAL.blue));
    var L = box(0, 0, 0, 0.6, 0.6, 0.6);
    if (done) L = L.concat(box(0, 0, 0, 0.32, 0.32, 0.32));
    objs.push(obj({ pos: [x, y, z], spin: 0.3, lines: L, col: col, labels: [[String(i + 1), 0, 0.7, 0, 15]],
      dots: (i + 1 === cw) ? [[0, 0.95, 0, 0.1, 1]] : [] }));
  }
  objs.push(obj({ lines: poly(pts, false), col: PAL.grey }));
  [5, 11, 17, 23].forEach(function (k) {
    var p = pts[k];
    objs.push(obj({ pos: [p[0], p[1] + 0.3, p[2]], lines: [[0, 0, 0, 0, 1.6, 0], [0, 1.6, 0, 0.8, 1.35, 0], [0.8, 1.35, 0, 0, 1.1, 0]], col: PAL.red }));
  });
  var e = pts[25];
  objs.push(obj({ pos: [e[0], e[1] + 0.9, e[2]], spin: 0.9, bob: [0.12, 0.8, 0], col: PAL.amber,
    lines: [[0, 1, 0, 0.7, 0, 0], [0, 1, 0, -0.7, 0, 0], [0, 1, 0, 0, 0, 0.7], [0, 1, 0, 0, 0, -0.7], [0.7, 0, 0, 0, 0, 0.7], [0, 0, 0.7, -0.7, 0, 0], [-0.7, 0, 0, 0, 0, -0.7], [0, 0, -0.7, 0.7, 0, 0], [0, -0.9, 0, 0.7, 0, 0], [0, -0.9, 0, -0.7, 0, 0], [0, -0.9, 0, 0, 0, 0.7], [0, -0.9, 0, 0, 0, -0.7]] }));
  return { objs: objs, pitch: 0.12, yaw: -0.15, D: 12, drift: 0.08 };
}
function sceneTopics() {  // skill graph: every topic is a node, coloured by subject
  var T = data.topics || [], done = data.topicsDone || {}, n = T.length || 120, objs = [], pts = [], i, j;
  var R = seeded(11), lines = [], dots = [], rad = 4.6, ga = Math.PI * (3 - Math.sqrt(5));
  for (i = 0; i < n; i++) {
    var y = 1 - (i + 0.5) / n * 2, r = Math.sqrt(1 - y * y), th = i * ga;
    pts.push([Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad]);
  }
  for (i = 0; i < n; i++) {
    var best = [];
    for (j = 0; j < n; j++) if (j !== i) {
      var dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], dz = pts[i][2] - pts[j][2];
      best.push([dx * dx + dy * dy + dz * dz, j]);
    }
    best.sort(function (a, b) { return a[0] - b[0]; });
    for (j = 0; j < 2; j++) if (best[j][1] > i) lines.push([pts[i][0], pts[i][1], pts[i][2], pts[best[j][1]][0], pts[best[j][1]][1], pts[best[j][1]][2]]);
  }
  var subj = {}, sc = 0;
  for (i = 0; i < n; i++) {
    var t = T[i], k = 0;
    if (t) { if (!(t.subject in subj)) subj[t.subject] = sc++; k = subj[t.subject]; }
    dots.push([pts[i][0], pts[i][1], pts[i][2], (t && done[t.id]) ? 0.14 : 0.07, (t && done[t.id]) ? 1 : 0, k]);
  }
  objs.push(obj({ spin: 0.07, lines: lines, dots: dots, col: PAL.grey, perDotColor: true }));
  objs.push(obj({ spin: -0.05, lines: circle(0, 0, 0, 6.2, 60, 'xz').concat(circle(0, 0, 0, 6.2, 60, 'xy')), col: PAL.blue }));
  return { objs: objs, pitch: 0.2, yaw: 0, D: 12, drift: 0.05 };
}
function sceneProgress() { // isometric bar chart, one bar per week
  var objs = [], wd = data.weeks || [], i, g = [];
  for (i = -8; i <= 8; i++) { g.push([i, 0, -4, i, 0, 4], [-8, 0, i / 2, 8, 0, i / 2]); }
  objs.push(obj({ pos: [0, -2, 0], lines: g, col: PAL.grey, spin: 0.06 }));
  var bars = [];
  for (i = 0; i < 26; i++) {
    var c = i % 13, r = Math.floor(i / 13), done = wd[i] || 0, h = 0.25 + done * 0.5;
    var col = done >= 7 ? PAL.green : done > 0 ? PAL.amber : PAL.blue;
    bars.push({ l: box((c - 6) * 1.1, h / 2, (r - 0.5) * 1.8, 0.7, h, 0.7), c: col });
  }
  bars.forEach(function (b) { objs.push(obj({ pos: [0, -2, 0], lines: b.l, col: b.c, spin: 0.06 })); });
  return { objs: objs, pitch: 0.5, yaw: -0.3, D: 12, drift: 0.08 };
}
function sceneSettings() { // server racks, cables, a cloud and packets in flight
  var objs = [], racks = [-5, 0, 5], i, j;
  racks.forEach(function (x, k) {
    var L = box(0, 0, 0, 1.5, 3.2, 1.3), dots = [];
    for (j = 0; j < 7; j++) { L.push([-0.65, 1.2 - j * 0.38, 0.66, 0.35, 1.2 - j * 0.38, 0.66]); dots.push([0.52, 1.2 - j * 0.38, 0.66, 0.05, 1, 0, j * 1.7 + k]); }
    objs.push(obj({ pos: [x, -0.4, 0], sway: [0.2, 0.2, k], lines: L, dots: dots, col: [PAL.blue, PAL.green, PAL.purple][k] }));
  });
  var cab = [];
  for (i = 0; i < racks.length - 1; i++) {
    var p = [];
    for (j = 0; j <= 16; j++) { var u = j / 16; p.push([racks[i] + 0.75 + (racks[i + 1] - racks[i] - 1.5) * u, -1.9 - Math.sin(u * Math.PI) * 0.9, 0.2]); }
    cab = cab.concat(poly(p, false));
  }
  var cloud = [].concat(circle(-1.2, 4.3, 0, 1.0, 24), circle(0, 4.9, 0, 1.4, 24), circle(1.4, 4.4, 0, 1.1, 24), circle(0.1, 4, 0, 1.6, 24));
  racks.forEach(function (x) { cloud.push([x, 1.2, 0, x * 0.35, 3.6, 0]); });
  objs.push(obj({ lines: cab.concat(cloud), col: PAL.grey, sway: [0.15, 0.2, 0] }));
  objs.push(obj({ sway: [0.15, 0.2, 0], col: PAL.amber, dyn: function (t) {
    var d = [];
    for (var a = 0; a < 2; a++) for (var q = 0; q < 3; q++) {
      var u = ((t * 0.35 + q / 3) % 1), x = racks[a] + 0.75 + (racks[a + 1] - racks[a] - 1.5) * u;
      d.push([x, -1.9 - Math.sin(u * Math.PI) * 0.9, 0.2, 0.09, 1, 0]);
    }
    return d;
  } }));
  return { objs: objs, pitch: 0.1, yaw: 0, D: 12, drift: 0.1 };
}
function sceneCareer() {   // briefcase, resume pages and a rising arrow
  var objs = [], i;
  var L = box(0, 0, 0, 3, 2, 1.1).concat(poly([[-0.5, 1, 0], [-0.5, 1.5, 0], [0.5, 1.5, 0], [0.5, 1, 0]], false), [[-1.5, 0.1, 0.56, 1.5, 0.1, 0.56], [-0.2, 0.1, 0.56, -0.2, -0.15, 0.56], [0.2, 0.1, 0.56, 0.2, -0.15, 0.56], [-0.2, -0.15, 0.56, 0.2, -0.15, 0.56]]);
  objs.push(obj({ pos: [-6.6, -0.8, -3], sway: [0.5, 0.25, 0], bob: [0.15, 0.5, 0], lines: L, col: PAL.amber }));
  for (i = 0; i < 3; i++) {
    var P = poly([[-1, -1.4, 0], [1, -1.4, 0], [1, 1.4, 0], [-1, 1.4, 0]], true);
    for (var k = 0; k < 8; k++) P.push([-0.75, 1 - k * 0.27, 0, (k % 3 === 0 ? 0.2 : 0.7), 1 - k * 0.27, 0]);
    objs.push(obj({ pos: [6.2 + i * 0.8, 0.2 - i * 0.2, -i * 0.9], sway: [0.4, 0.3, i], bob: [0.12, 0.5, i * 2], lines: P, col: [PAL.blue, PAL.green, PAL.purple][i] }));
  }
  var path = [[-6, -3.6, -1], [-3, -2.8, -1.5], [0, -1.4, -2], [3, 0.2, -2.5], [6, 2.8, -3]];
  var A = poly(path, false), e = path[4];
  A.push([e[0], e[1], e[2], e[0] - 0.8, e[1] - 0.2, e[2]], [e[0], e[1], e[2], e[0] - 0.3, e[1] - 0.8, e[2]]);
  objs.push(obj({ lines: A, col: PAL.green, bob: [0.1, 0.6, 0] }));
  ['resume', 'GitHub', 'demo', 'offer'].forEach(function (w, k) { objs.push(obj({ pos: [-4.5 + k * 3, 3.2 - (k % 2) * 0.6, -3], bob: [0.2, 0.4, k], labels: [[w, 0, 0, 0, 22]], col: SUBJ[k] })); });
  return { objs: objs, pitch: 0.1, yaw: 0, D: 11, drift: 0.1 };
}
var BUILD = { today: sceneToday, plan: scenePlan, topics: sceneTopics, progress: sceneProgress, settings: sceneSettings, career: sceneCareer };

/* ---------- render ---------- */
function fogA(dz, D) { var a = 1.25 - dz / (D * 2.2); return a < 0.1 ? 0.1 : a > 1 ? 1 : a; }
function drawScene(sc, t, alpha) {
  if (!sc || alpha <= 0.01) return;
  var D = sc.D, yaw = sc.yaw + mx * 0.45 + Math.sin(t * sc.drift) * 0.35, pitch = sc.pitch + my * 0.22;
  var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cxs = W / 2, cys = H / 2 + H * 0.03;
  function proj(x, y, z, out) {   // camera yaw then pitch, camera sits at +D looking at origin
    var x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y1 = y * cp - z1 * sp, z2 = y * sp + z1 * cp, dz = D - z2;
    if (dz < 0.6) return false;
    var s = F / dz; out[0] = cxs + x1 * s; out[1] = cys - y1 * s; out[2] = s; out[3] = dz; return true;
  }
  ctx.lineWidth = 1.5; ctx.lineCap = 'round';
  var a = [0, 0, 0, 0], b = [0, 0, 0, 0];
  sc.objs.forEach(function (o, oi) {
    var ang = (o.spin ? o.spin * t : 0) + (o.sway ? Math.sin(t * o.sway[1] + o.sway[2]) * o.sway[0] : 0);
    var co = Math.cos(ang), so = Math.sin(ang), bob = o.bob ? Math.sin(t * o.bob[1] + o.bob[2]) * o.bob[0] : 0;
    function tr(x, y, z, out) { return proj(x * co + z * so + o.pos[0], y + o.pos[1] + bob, -x * so + z * co + o.pos[2], out); }
    var c = o.col, i;
    for (i = 0; i < o.lines.length; i++) {
      var l = o.lines[i];
      if (!tr(l[0], l[1], l[2], a) || !tr(l[3], l[4], l[5], b)) continue;
      ctx.strokeStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (0.85 * fogA((a[3] + b[3]) / 2, D) * alpha).toFixed(3) + ')';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    var dots = o.dyn ? o.dyn(t) : o.dots;
    for (i = 0; i < dots.length; i++) {
      var d = dots[i]; if (!tr(d[0], d[1], d[2], a)) continue;
      var cc = o.perDotColor ? SUBJ[(d[5] || 0) % 5] : c, fa = fogA(a[3], D) * alpha, rr = Math.max(1.2, d[3] * a[2]);
      if (d[6] !== undefined) fa *= 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + d[6]));
      ctx.beginPath(); ctx.arc(a[0], a[1], rr, 0, 6.2832);
      if (d[4]) { ctx.fillStyle = 'rgba(' + cc[0] + ',' + cc[1] + ',' + cc[2] + ',' + (0.9 * fa).toFixed(3) + ')'; ctx.fill(); }
      else { ctx.strokeStyle = 'rgba(' + cc[0] + ',' + cc[1] + ',' + cc[2] + ',' + (0.8 * fa).toFixed(3) + ')'; ctx.stroke(); }
    }
    if (o.labels.length) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      o.labels.forEach(function (lb) {
        if (!tr(lb[1], lb[2], lb[3], a)) return;
        ctx.font = '600 ' + Math.round(lb[4] * a[2] / 60) + 'px ui-monospace,Menlo,Consolas,monospace';
        ctx.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (0.8 * fogA(a[3], D) * alpha).toFixed(3) + ')';
        ctx.fillText(lb[0], a[0], a[1]);
      });
    }
  });
}
function draw() {
  if (mode === 'off') { ctx.clearRect(0, 0, W, H); return; }
  var t = mode === 'still' ? 3 : (performance.now() - t0) / 1000;
  ctx.clearRect(0, 0, W, H);
  drawScene(prev, t, 1 - fade);
  drawScene(cur, t, fade);
}
function loop() {
  mx += (tmx - mx) * 0.06; my += (tmy - my) * 0.06;
  if (fade < 1) { fade = Math.min(1, fade + 0.04); if (fade >= 1) prev = null; }
  draw();
  raf = requestAnimationFrame(loop);
}
function start() { cancelAnimationFrame(raf); raf = 0; if (mode === 'on' && !document.hidden) raf = requestAnimationFrame(loop); else draw(); }

var BG = {
  show: function (n) {
    name = BUILD[n] ? n : 'today';
    prev = cur; cur = BUILD[name](); fade = mode === 'on' ? 0 : 1; if (mode !== 'on') prev = null;
    start();
  },
  setData: function (d) { data = d; },
  refresh: function () { var keep = prev, f = fade; cur = BUILD[name](); prev = keep; fade = f; if (mode !== 'on') draw(); },
  mode: function (m) { if (m === undefined) return mode; mode = m; try { localStorage.setItem('fde-bg', m); } catch (e) {} if (m === 'off') cv.style.display = 'none'; else cv.style.display = ''; start(); },
  reduced: reduce
};
window.BG = BG;
window.addEventListener('resize', resize);
window.addEventListener('pointermove', function (e) { tmx = e.clientX / W - 0.5; tmy = e.clientY / H - 0.5; }, { passive: true });
document.addEventListener('visibilitychange', start);
if (mode === 'off') cv.style.display = 'none';
resize();
})();
