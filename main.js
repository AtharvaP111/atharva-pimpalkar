/* =====================================================================
   Portfolio behaviour: theme, nav, schematic, project cards, dialogs.
   Content lives in data.js.
   ===================================================================== */
(function () {
  'use strict';

  var SITE = window.SITE || {};
  var PROJECTS = window.PROJECTS || [];
  var CATEGORIES = window.CATEGORIES || [];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ------------------------------------------------------------------
     SVG drawing primitives (schematic style)
     ------------------------------------------------------------------ */
  function P(pts, cls) { return '<polyline class="w ' + (cls || '') + '" pathLength="1" points="' + pts + '"/>'; }
  function D(d, cls) { return '<path class="w ' + (cls || '') + '" pathLength="1" d="' + d + '"/>'; }
  function dot(x, y, cls) { return '<circle class="dot ' + (cls || '') + '" cx="' + x + '" cy="' + y + '" r="2.6"/>'; }
  function tx(x, y, t, a, cls) {
    return '<text class="t ' + (cls || '') + '" x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '">' + t + '</text>';
  }
  function box(x, y, w, h, t, cls) {
    var s = '<rect class="w blk ' + (cls || '') + '" pathLength="1" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3"/>';
    if (t) s += '<text class="t bl ' + (cls || '') + '" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 4) + '" text-anchor="middle">' + t + '</text>';
    return s;
  }
  function tri(pts, cls) { return '<polygon class="w blk ' + (cls || '') + '" pathLength="1" points="' + pts + '"/>'; }
  function circ(x, y, r, cls) { return '<circle class="w blk ' + (cls || '') + '" pathLength="1" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
  function resH(x, y, l, cls) {
    var n = 6, st = l / n, pts = [x + ',' + y];
    for (var i = 0; i < n; i++) pts.push((x + st * (i + 0.5)) + ',' + (y + (i % 2 ? 5 : -5)));
    pts.push((x + l) + ',' + y);
    return P(pts.join(' '), cls);
  }
  function resV(x, y, l, cls) {
    var n = 6, st = l / n, pts = [x + ',' + y];
    for (var i = 0; i < n; i++) pts.push((x + (i % 2 ? 5 : -5)) + ',' + (y + st * (i + 0.5)));
    pts.push(x + ',' + (y + l));
    return P(pts.join(' '), cls);
  }
  function capH(x, y, cls) { return P(x + ',' + (y - 11) + ' ' + x + ',' + (y + 11), cls) + P((x + 7) + ',' + (y - 11) + ' ' + (x + 7) + ',' + (y + 11), cls); }
  function capV(x, y, cls) { return P((x - 11) + ',' + y + ' ' + (x + 11) + ',' + y, cls) + P((x - 11) + ',' + (y + 7) + ' ' + (x + 11) + ',' + (y + 7), cls); }
  function gnd(x, y) { return P((x - 9) + ',' + y + ' ' + (x + 9) + ',' + y) + P((x - 6) + ',' + (y + 4) + ' ' + (x + 6) + ',' + (y + 4)) + P((x - 3) + ',' + (y + 8) + ' ' + (x + 3) + ',' + (y + 8)); }
  function coilV(x, y, n, r, cls) { var d = 'M' + x + ',' + y; for (var i = 0; i < n; i++) d += ' a' + r + ',' + r + ' 0 0 1 0,' + (2 * r); return D(d, cls); }
  function coilH(x, y, n, r, cls) { var d = 'M' + x + ',' + y; for (var i = 0; i < n; i++) d += ' a' + r + ',' + r + ' 0 0 1 ' + (2 * r) + ',0'; return D(d, cls); }

  /* MOSFET: channel at (x, y). Terminals at x ± 10s, y ± 22s.
     m = mirrored (gate on the right). p = PMOS (arrow into channel on the top leg). */
  function mos(x, y, o) {
    o = o || {};
    var d = o.m ? -1 : 1, s = o.s || 1, c = o.cls || '';
    var k = function (v) { return v * s; };
    var gx = x - d * k(6), tX = x + d * k(10), out = '';
    out += P((gx - d * k(14)) + ',' + y + ' ' + gx + ',' + y, c);
    out += P(gx + ',' + (y - k(11)) + ' ' + gx + ',' + (y + k(11)), c);
    out += P(x + ',' + (y - k(13)) + ' ' + x + ',' + (y + k(13)), c);
    out += P(x + ',' + (y - k(9)) + ' ' + tX + ',' + (y - k(9)) + ' ' + tX + ',' + (y - k(22)), c);
    out += P(x + ',' + (y + k(9)) + ' ' + tX + ',' + (y + k(9)) + ' ' + tX + ',' + (y + k(22)), c);
    var ax, yy;
    if (!o.p) {
      ax = x + d * k(3.5); yy = y + k(9);
      out += '<polygon class="arr ' + c + '" points="' + ax + ',' + (yy - k(2.6)) + ' ' + (ax + d * k(4.5)) + ',' + yy + ' ' + ax + ',' + (yy + k(2.6)) + '"/>';
    } else {
      ax = x + d * k(8); yy = y - k(9);
      out += '<polygon class="arr ' + c + '" points="' + ax + ',' + (yy - k(2.6)) + ' ' + (ax - d * k(4.5)) + ',' + yy + ' ' + ax + ',' + (yy + k(2.6)) + '"/>';
    }
    return out;
  }

  function svg(vb, body, label, cls) {
    return '<svg class="' + (cls || 'fig') + '" viewBox="' + vb + '" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid meet">' + body + '</svg>';
  }

  /* ------------------------------------------------------------------
     Hero: two-stage RC-compensated OTA on a drawing sheet
     ------------------------------------------------------------------ */
  function heroSchematic() {
    var f = '', i, x, y;
    f += '<rect class="frame" x="6" y="6" width="548" height="388"/>';
    f += '<rect class="frame" x="20" y="20" width="520" height="360"/>';
    for (i = 1; i < 6; i++) {
      x = 20 + i * 520 / 6;
      f += '<line class="frame" x1="' + x + '" y1="6" x2="' + x + '" y2="20"/><line class="frame" x1="' + x + '" y1="380" x2="' + x + '" y2="394"/>';
    }
    for (i = 0; i < 6; i++) {
      x = 20 + (i + 0.5) * 520 / 6;
      f += '<text class="zone" x="' + x + '" y="16.3" text-anchor="middle">' + (i + 1) + '</text>';
      f += '<text class="zone" x="' + x + '" y="390.3" text-anchor="middle">' + (i + 1) + '</text>';
    }
    for (i = 1; i < 4; i++) {
      y = 20 + i * 90;
      f += '<line class="frame" x1="6" y1="' + y + '" x2="20" y2="' + y + '"/><line class="frame" x1="540" y1="' + y + '" x2="554" y2="' + y + '"/>';
    }
    for (i = 0; i < 4; i++) {
      y = 20 + (i + 0.5) * 90 + 3;
      f += '<text class="zone" x="13" y="' + y + '" text-anchor="middle">' + 'ABCD'[i] + '</text>';
      f += '<text class="zone" x="547" y="' + y + '" text-anchor="middle">' + 'ABCD'[i] + '</text>';
    }

    var c = '';
    // rails
    c += P('130,50 500,50') + P('130,350 500,350');
    c += tx(124, 54, 'VDD', 'end') + tx(124, 354, 'GND', 'end');
    // PMOS mirror load
    c += mos(166, 110, { p: true, m: true }) + mos(234, 110, { p: true });
    c += P('156,88 156,50') + P('244,88 244,50');
    c += P('186,110 214,110') + P('200,110 200,150 156,150') + dot(200, 110) + dot(156, 150);
    // NMOS input pair
    c += mos(146, 210) + mos(254, 210, { m: true });
    c += P('156,132 156,188') + P('244,132 244,188');
    // tail
    c += P('156,232 156,250 244,250 244,232') + P('200,250 200,268') + dot(200, 250);
    c += mos(190, 290) + P('200,312 200,350');
    // second stage
    c += mos(420, 110, { p: true }) + P('430,88 430,50');
    c += mos(420, 290) + P('430,312 430,350');
    c += P('244,160 370,160 370,110 400,110') + dot(244, 160);
    c += P('430,132 430,268');
    // RC (Miller) compensation, highlighted
    c += P('300,160 300,190', 'hl') + resH(300, 190, 40, 'hl') + P('340,190 352,190', 'hl') + capH(352, 190, 'hl') + P('359,190 430,190', 'hl');
    c += dot(300, 160, 'hl') + dot(430, 190, 'hl');
    c += tx(320, 178, 'Rz', 'middle', 'hl') + tx(356, 172, 'Cc', 'middle', 'hl');
    // output + load
    c += P('430,190 505,190') + P('490,190 490,262') + capV(490, 262) + P('490,269 490,350') + dot(490, 190);
    c += tx(508, 194, 'Vout') + tx(504, 272, 'CL');
    // terminal labels
    c += tx(122, 214, 'Vin−', 'end') + tx(278, 214, 'Vin+') + tx(166, 294, 'Vb', 'end') + tx(396, 294, 'Vb', 'end');
    // device names
    c += tx(150, 114, 'M3', 'end', 'dev') + tx(250, 114, 'M4', 'start', 'dev');
    c += tx(162, 214, 'M1', 'start', 'dev') + tx(238, 214, 'M2', 'end', 'dev');
    c += tx(206, 294, 'M5', 'start', 'dev') + tx(436, 114, 'M6', 'start', 'dev') + tx(436, 294, 'M7', 'start', 'dev');

    return svg('0 0 560 400', f + c, 'Schematic of a two-stage RC-compensated OTA: NMOS input pair with PMOS current-mirror load, PMOS common-source second stage, and a series Rz and Cc compensation network', 'schem');
  }

  /* ------------------------------------------------------------------
     Card line drawings (one per project type)
     ------------------------------------------------------------------ */
  var VB = '0 0 320 140';
  var FIG = {
    dsm: function () {
      var s = '';
      s += P('12,62 42,62') + tx(12, 55, 'u');
      s += circ(50, 62, 8) + P('46,62 54,62') + P('50,58 50,66');
      s += P('58,62 74,62') + box(74, 46, 36, 32, '∫');
      s += P('110,62 130,62') + box(130, 46, 36, 32, '∫');
      s += P('166,62 182,62') + circ(190, 62, 8) + P('186,62 194,62') + P('190,58 190,66');
      s += P('120,62 120,24 190,24 190,54', 'hl') + dot(120, 62, 'hl') + tx(155, 18, 'feed-forward', 'middle', 'hl');
      s += P('198,62 210,62') + tri('210,46 210,78 236,62');
      s += P('236,62 300,62') + tx(304, 66, 'v');
      s += P('262,62 262,112 180,112') + box(140, 100, 40, 24, 'DAC') + P('140,112 50,112 50,70') + dot(262, 62);
      s += tx(58, 84, '−');
      return svg(VB, s, 'Block diagram of a second-order CIFF delta-sigma modulator with two integrators, a 1-bit quantizer and a DAC feedback path');
    },
    ota: function () {
      var s = '';
      s += P('30,52 70,52') + P('30,88 70,88');
      s += tri('70,34 70,106 130,70') + tx(76, 56, '−') + tx(76, 92, '+') + tx(94, 74, 'A1');
      s += P('130,70 170,70') + tri('170,48 170,92 216,70') + tx(178, 74, 'A2');
      s += P('216,70 296,70');
      s += P('150,70 150,26', 'hl') + dot(150, 70, 'hl') + resH(150, 26, 36, 'hl') + P('186,26 198,26', 'hl') + capH(198, 26, 'hl') + P('205,26 254,26 254,70', 'hl') + dot(254, 70, 'hl');
      s += tx(168, 14, 'Rz', 'middle', 'hl') + tx(202, 50, 'Cc', 'middle', 'hl');
      return svg(VB, s, 'Two-stage amplifier with series Rz and Cc compensation around the second stage');
    },
    vco: function () {
      var s = '';
      s += P('90,12 230,12');
      s += coilV(110, 14, 4, 5.5, 'hl') + coilV(210, 14, 4, 5.5, 'hl');
      s += P('110,58 152,58', 'hl') + capH(152, 58, 'hl') + P('159,58 210,58', 'hl') + P('145,69 167,47', 'hl');
      s += tx(102, 38, 'L', 'end', 'hl') + tx(222, 38, 'L', 'start', 'hl') + tx(171, 44, 'Cvar', 'start', 'hl');
      s += P('110,58 110,74.4') + P('210,58 210,74.4');
      s += mos(118, 92, { m: true, s: 0.8 }) + mos(202, 92, { s: 0.8 });
      s += P('134,92 196,66 210,66') + P('186,92 124,66 110,66') + dot(110, 66) + dot(210, 66);
      s += P('110,109.6 110,116 210,116 210,109.6') + P('160,116 160,120') + circ(160, 127, 7) + P('160,131 160,123');
      s += '<polygon class="arr" points="157,125.5 160,121.5 163,125.5"/>';
      return svg(VB, s, 'LC cross-coupled VCO: inductors and a varactor form the tank, with a cross-coupled NMOS pair and a tail current source');
    },
    lnaInd: function () {
      var s = '';
      s += P('130,10 190,10') + coilV(160, 12, 4, 5) + P('160,52 160,58');
      s += mos(150, 80);
      s += P('160,55 240,55') + dot(160, 55) + tx(244, 59, 'RFout');
      s += P('34,80 82,80') + coilH(82, 80, 4, 5, 'hl') + P('122,80 130,80') + tx(34, 72, 'RFin');
      s += coilV(160, 102, 3, 4, 'hl') + P('160,126 160,128') + gnd(160, 128);
      s += tx(102, 70, 'Lg', 'middle', 'hl') + tx(172, 118, 'Ls', 'start', 'hl') + tx(172, 34, 'Ld');
      return svg(VB, s, 'Common-source LNA with gate inductor Lg and source degeneration inductor Ls');
    },
    sar: function () {
      var s = '';
      s += P('8,65 24,65') + tx(6, 56, 'Vin');
      s += box(24, 50, 44, 30, 'S/H');
      s += P('68,65 80,65 80,56 96,56');
      s += tri('96,42 96,88 128,65');
      s += P('128,65 150,65') + box(150, 48, 66, 34, 'SAR');
      s += P('216,65 300,65') + tx(258, 58, 'D[7:0]', 'middle');
      s += box(150, 100, 66, 26, 'CDAC', 'hl') + P('183,82 183,100', 'hl') + P('150,113 84,113 84,74 96,74', 'hl');
      return svg(VB, s, 'SAR ADC loop: sample-and-hold, comparator, SAR logic and a charge-redistribution DAC in feedback');
    },
    ina: function () {
      var s = '';
      s += P('20,54 64,54') + P('20,82 64,82') + tx(20, 47, 'in+') + tx(20, 98, 'in−');
      s += box(64, 38, 62, 60, 'Gm');
      s += P('126,54 172,54', 'hl') + P('126,82 172,82', 'hl');
      s += '<polygon class="arr hl" points="146,50.5 152,54 146,57.5"/><polygon class="arr hl" points="146,78.5 152,82 146,85.5"/>';
      s += box(172, 38, 62, 60, 'TI') + P('234,68 300,68') + tx(300, 61, 'Vout', 'end');
      s += box(172, 108, 62, 22, 'CMFB') + P('203,98 203,108');
      s += tx(95, 116, 'FVF', 'middle');
      return svg(VB, s, 'Current-mode instrumentation amplifier: a Gm stage drives a transimpedance stage with common-mode feedback');
    },
    strongarm: function () {
      var s = '';
      s += P('40,56 92,56') + P('40,86 92,86') + tx(40, 49, 'Vin+') + tx(40, 102, 'Vin−');
      s += tri('92,30 92,112 156,71');
      s += P('124,128 124,91.5') + tx(130, 132, 'clk');
      s += P('156,71 198,71') + dot(198, 71);
      s += tri('206,52 206,72 224,62', 'hl') + circ(227, 62, 3, 'hl');
      s += tri('260,72 260,92 242,82', 'hl') + circ(239, 82, 3, 'hl');
      s += P('230,62 268,62 268,82 260,82', 'hl') + P('236,82 198,82 198,62 206,62', 'hl');
      s += P('268,72 300,72') + dot(268, 72);
      return svg(VB, s, 'Clocked comparator followed by a cross-coupled inverter latch');
    },
    lnaRfb: function () {
      var s = '';
      s += P('130,10 190,10') + resV(160, 12, 36) + P('160,48 160,62');
      s += mos(150, 84);
      s += P('160,56 260,56') + dot(160, 56) + tx(264, 60, 'out');
      s += P('34,84 130,84') + tx(34, 76, 'RFin');
      s += P('160,106 160,112') + gnd(160, 112);
      s += P('200,56 200,70', 'hl') + resV(200, 70, 36, 'hl') + P('200,106 200,128 100,128 100,84', 'hl');
      s += dot(200, 56, 'hl') + dot(100, 84, 'hl');
      s += tx(210, 92, 'Rf', 'start', 'hl') + tx(172, 34, 'Rd');
      return svg(VB, s, 'Common-source LNA with feedback resistor Rf from drain to gate');
    },
    iv: function () {
      var s = '';
      s += P('30,70 290,70', 'ax') + P('160,10 160,130', 'ax');
      s += tx(286, 84, 'V', 'end') + tx(166, 18, 'I');
      s += D('M160,70 C190,67 214,42 236,28 C250,20 263,28 271,40 C250,54 208,66 160,70 Z', 'hl');
      s += D('M160,70 C130,73 106,98 84,112 C70,120 57,112 49,100 C70,86 112,74 160,70 Z', 'hl');
      return svg(VB, s, 'Sketch of a symmetric butterfly-shaped current-voltage curve');
    },
    layout: function () {
      var s = '';
      s += '<rect class="ly-nwell" x="14" y="8" width="292" height="64" rx="2"/>';
      s += '<rect class="ly-pdiff" x="36" y="34" width="224" height="22"/>';
      s += '<rect class="ly-ndiff" x="36" y="86" width="224" height="20"/>';
      s += '<rect class="ly-m1" x="14" y="10" width="292" height="14"/>';
      s += '<rect class="ly-m1" x="14" y="116" width="292" height="14"/>';
      s += '<rect class="ly-m1" x="52" y="22" width="9" height="28"/>';
      s += '<rect class="ly-m1" x="150" y="22" width="9" height="28"/>';
      s += '<rect class="ly-m1" x="52" y="90" width="9" height="28"/>';
      s += '<rect class="ly-m1" x="196" y="90" width="9" height="28"/>';
      s += '<rect class="ly-m1" x="100" y="40" width="9" height="36"/><rect class="ly-m1" x="100" y="68" width="78" height="8"/>';
      s += '<rect class="ly-m1" x="170" y="40" width="9" height="36"/>';
      s += '<rect class="ly-m1" x="240" y="40" width="9" height="62"/>';
      [80, 126, 218].forEach(function (x) { s += '<rect class="ly-poly" x="' + x + '" y="28" width="8" height="84"/>'; });
      s += '<rect class="ly-poly" x="178" y="64" width="44" height="7"/>';
      [[53, 41], [101, 41], [151, 41], [171, 41], [241, 41], [53, 93], [197, 93], [241, 93]].forEach(function (p) {
        s += '<rect class="ly-ct" x="' + p[0] + '" y="' + p[1] + '" width="7" height="7"/>';
      });
      s += '<text class="ly-t" x="276" y="20.5">VDD</text><text class="ly-t" x="276" y="126.5">GND</text>';
      s += '<text class="ly-t" x="84" y="82" text-anchor="middle">A</text><text class="ly-t" x="130" y="82" text-anchor="middle">B</text><text class="ly-t" x="258" y="82">Y</text>';
      return svg(VB, s, 'Stylised standard-cell layout with power rails, diffusion, polysilicon gates, metal and contacts');
    },
    soc: function () {
      var s = '';
      s += box(16, 18, 152, 74, '') + tx(26, 34, 'RV32IM core');
      s += box(26, 46, 54, 34, 'RV32I') + box(90, 46, 68, 34, 'M-unit');
      s += box(200, 28, 104, 54, 'ChaCha20', 'hl');
      s += P('16,116 304,116') + P('92,92 92,116') + P('252,82 252,116', 'hl') + dot(252, 116, 'hl') + dot(92, 116);
      s += tx(304, 132, 'PYNQ-Z2', 'end');
      return svg(VB, s, 'SoC block diagram: RV32IM core with M-extension unit and a ChaCha20 accelerator on a shared bus');
    },
    axi: function () {
      var s = '';
      s += box(14, 40, 84, 56, '') + tx(56, 64, 'AXI4-Lite', 'middle') + tx(56, 79, 'master', 'middle');
      [48, 58, 68, 78, 88].forEach(function (y) { s += P('98,' + y + ' 140,' + y, 'hl'); });
      s += box(140, 40, 76, 56, '') + tx(178, 64, 'AXI BRAM', 'middle') + tx(178, 79, 'controller', 'middle');
      s += P('216,56 228,56 228,37 240,37') + box(240, 20, 66, 34, 'BRAM');
      s += P('273,54 273,84') + box(240, 84, 66, 34, 'Dadda ×16');
      return svg(VB, s, 'AXI4-Lite master connected over five AXI channels to an AXI BRAM controller, BRAM and a Dadda multiplier');
    }
  };

  function drawFig(key) { return (FIG[key] || FIG.ota)(); }

  /* ------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------ */
  var root = document.documentElement;
  var themeBtn = $('#theme-btn');
  function syncThemeBtn() {
    var dark = root.getAttribute('data-theme') !== 'light';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#121920' : '#f4f6f9');
  }
  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();

  /* ------------------------------------------------------------------
     Intro: skip on any input, remove once finished
     ------------------------------------------------------------------ */
  var intro = $('#intro');
  if (intro && root.classList.contains('intro')) {
    var skip = function () {
      root.classList.add('intro-skip');
      window.removeEventListener('keydown', skip);
      intro.removeEventListener('click', skip);
    };
    window.addEventListener('keydown', skip);
    intro.addEventListener('click', skip);
    intro.addEventListener('animationend', function (e) {
      if (e.target === intro) intro.style.display = 'none';
    });
    setTimeout(function () { intro.style.display = 'none'; }, 3000);
  }

  /* ------------------------------------------------------------------
     Nav: mobile menu, scrolled border, current section
     ------------------------------------------------------------------ */
  var nav = $('#nav'), menuBtn = $('#menu-btn'), links = $('#nav-links');
  function setMenu(open) {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!links.classList.contains('open')); });
  $$('a', links).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var navLinks = $$('a', links);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(function (s) { io.observe(s); });
  }

  /* ------------------------------------------------------------------
     Hero schematic
     ------------------------------------------------------------------ */
  var schem = $('#schematic');
  if (schem) schem.innerHTML = heroSchematic();

  /* ------------------------------------------------------------------
     Projects: filters + cards
     ------------------------------------------------------------------ */
  var grid = $('#project-grid'), filters = $('#filters');

  function linkButtons(p, small) {
    var out = '', l = p.links || {}, cls = 'btn' + (small ? ' btn-sm' : '');
    if (l.repo) out += '<a class="' + cls + '" href="' + esc(l.repo) + '" target="_blank" rel="noopener">GitHub repo</a>';
    if (l.report) out += '<a class="' + cls + '" href="' + esc(l.report) + '" target="_blank" rel="noopener">Technical report (PDF)</a>';
    return out;
  }

  function badges(p) {
    return '<ul class="badges">' + p.badges.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>';
  }

  function card(p) {
    var key = p.specs.slice(0, p.key || 4);
    var kspecs = '<dl class="kspecs">' + key.map(function (s) {
      return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>';
    }).join('') + '</dl>';
    return '' +
      '<article class="card' + (p.featured ? ' card--wide' : '') + '" data-cats="' + p.cats.join(' ') + '">' +
        '<div class="card-fig">' + drawFig(p.fig) + '</div>' +
        '<div class="card-body">' +
          '<div class="card-meta"><span>' + esc(p.kind) + (p.status ? ' <span class="status">(' + esc(p.status.toLowerCase()) + ')</span>' : '') + '</span><time>' + esc(p.date) + '</time></div>' +
          '<h3>' + esc(p.title) + '</h3>' +
          '<p class="card-course">' + esc(p.course) + '</p>' +
          (p.featured ? '<p class="goal">' + esc(p.goal) + '</p>' : '') +
          badges(p) + kspecs +
          '<div class="card-actions"><button class="btn btn-sm" type="button" data-open="' + p.id + '">View details</button>' + linkButtons(p, true) + '</div>' +
        '</div>' +
      '</article>';
  }

  if (grid) {
    grid.innerHTML = PROJECTS.map(card).join('');
    filters.innerHTML = CATEGORIES.map(function (c, i) {
      var n = c.id === 'all' ? PROJECTS.length : PROJECTS.filter(function (p) { return p.cats.indexOf(c.id) > -1; }).length;
      if (!n) return '';
      return '<button class="chip" type="button" data-filter="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.label) + '<span class="n">' + n + '</span></button>';
    }).join('');
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('[data-filter]');
      if (!b) return;
      var f = b.getAttribute('data-filter');
      $$('.chip', filters).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      $$('.card', grid).forEach(function (cardEl) {
        var cats = cardEl.getAttribute('data-cats').split(' ');
        cardEl.hidden = !(f === 'all' || cats.indexOf(f) > -1);
      });
    });
  }

  /* ------------------------------------------------------------------
     Project dialog
     ------------------------------------------------------------------ */
  var modal = $('#modal'), mBody = $('#modal-body'), lastFocus = null;
  var PH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>';

  function detail(p) {
    var hasCond = p.specs.some(function (s) { return s[2]; });
    var table = '<div class="spec-wrap"><table class="spec"><thead><tr><th scope="col">Parameter</th><th scope="col">Value</th>' +
      (hasCond ? '<th scope="col">Conditions / notes</th>' : '') + '</tr></thead><tbody>' +
      p.specs.map(function (s) {
        return '<tr><td>' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td>' + (hasCond ? '<td>' + esc(s[2] || '') + '</td>' : '') + '</tr>';
      }).join('') + '</tbody></table></div>';

    var list = function (arr) { return '<ul class="m-list">' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    var results = p.results && p.results.length ? list(p.results) : '<p class="m-note">' + esc(p.status || 'Results to be added.') + '. Results will be added as the work is completed.</p>';

    var figs = (p.figures || []).map(function (f, i) {
      return '<figure class="gfig" data-i="' + i + '"><button class="gfig-btn" type="button" data-src="' + esc(f[0]) + '" data-cap="' + esc(f[1]) + '" aria-label="Enlarge figure: ' + esc(f[1]) + '">' +
        '<img src="' + esc(f[0]) + '" alt="' + esc(f[1] + ', ' + p.title) + '" loading="lazy"></button><figcaption>' + esc(f[1]) + '</figcaption></figure>';
    }).join('');

    var links = linkButtons(p, false);

    return '' +
      '<div class="m-meta"><span>' + esc(p.kind) + '</span><time>' + esc(p.date) + '</time></div>' +
      '<h2 id="m-title">' + esc(p.title) + '</h2>' +
      '<p class="m-course">' + esc(p.course) + '</p>' +
      badges(p) +
      '<button class="m-fig" type="button" data-zoom-svg aria-label="Enlarge drawing" style="width:100%;cursor:zoom-in">' + drawFig(p.fig) + '</button>' +
      '<p class="m-goal">' + esc(p.goal) + '</p>' +
      '<h3>' + esc(p.specTitle || 'Specifications') + '</h3>' + table +
      '<div class="m-cols"><div><h3>Design</h3>' + list(p.design) + '</div><div><h3>Verification and results</h3>' + results + '</div></div>' +
      (figs ? '<h3 class="figs-h">Figures</h3><div class="gallery">' + figs + '</div>' : '') +
      (links ? '<div class="m-links">' + links + '</div>' : '');
  }

  function wireFigures() {
    $$('.gfig', mBody).forEach(function (fig) {
      var img = $('img', fig), btn = $('.gfig-btn', fig);
      var fail = function () {
        if (!SITE.showMissingFigures) { fig.remove(); tidyGallery(); return; }
        var ph = document.createElement('div');
        ph.className = 'ph';
        ph.innerHTML = PH_ICON + '<span>Image placeholder</span><code>' + esc(btn.getAttribute('data-src')) + '</code>';
        btn.replaceWith(ph);
      };
      img.addEventListener('error', fail);
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) fail();
    });
  }
  function tidyGallery() {
    var g = $('.gallery', mBody);
    if (g && !g.children.length) { g.remove(); var h = $('.figs-h', mBody); if (h) h.remove(); }
  }

  function openModal(id) {
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    lastFocus = document.activeElement;
    mBody.innerHTML = detail(p);
    wireFigures();
    modal.hidden = false;
    document.body.classList.add('locked');
    $('.modal-panel', modal).scrollTop = 0;
    $('.modal-close', modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { openModal(o.getAttribute('data-open')); return; }
    if (e.target.closest('[data-close]')) { closeModal(); return; }
    var g = e.target.closest('.gfig-btn');
    if (g) { openLightbox({ src: g.getAttribute('data-src'), cap: g.getAttribute('data-cap') }, g); return; }
    var z = e.target.closest('[data-zoom-svg]');
    if (z) { openLightbox({ svg: z.innerHTML, cap: $('#m-title').textContent }, z); }
  });

  function trap(container, e) {
    var f = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', container).filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------------ */
  var lb = $('#lightbox'), lbMedia = $('#lb-media'), lbCap = $('#lb-cap'), lbReturn = null;
  function openLightbox(item, from) {
    lbReturn = from || null;
    if (item.svg) lbMedia.innerHTML = '<div class="lb-svg">' + item.svg + '</div>';
    else lbMedia.innerHTML = '<img src="' + esc(item.src) + '" alt="' + esc(item.cap) + '">';
    lbCap.textContent = item.cap || '';
    lb.hidden = false;
    document.body.classList.add('locked');
    $('.lb-close', lb).focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    lbMedia.innerHTML = '';
    if (modal.hidden) document.body.classList.remove('locked');
    if (lbReturn && lbReturn.focus) lbReturn.focus();
  }
  lb.addEventListener('click', function (e) {
    if (e.target.closest('.lb-close') || !e.target.closest('img, .lb-svg')) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!lb.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'Tab') { e.preventDefault(); $('.lb-close', lb).focus(); }
      return;
    }
    if (!modal.hidden) {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'Tab') trap($('.modal-panel', modal), e);
    }
    if (e.key === 'Escape' && links.classList.contains('open')) setMenu(false);
  });

  /* ------------------------------------------------------------------
     Copy email
     ------------------------------------------------------------------ */
  var copyBtn = $('#copy-email'), copyStatus = $('#copy-status');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = SITE.email || 'atharvapimpalkar2@gmail.com';
      var done = function (ok) {
        var label = $('span', copyBtn);
        label.textContent = ok ? 'Copied' : 'Press Ctrl+C to copy';
        copyStatus.textContent = ok ? 'Email address copied to clipboard' : '';
        copyBtn.classList.toggle('copied', ok);
        setTimeout(function () { label.textContent = 'Copy email'; copyBtn.classList.remove('copied'); copyStatus.textContent = ''; }, 2200);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(fallback(email)); });
      } else { done(fallback(email)); }
    });
  }
  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove();
    return ok;
  }

  var yr = $('#year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
