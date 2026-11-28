/* Chibi Maker – portable, tanpa dependensi online. Karakter digambar sebagai SVG. */
(function () {
'use strict';

var OL = '#1d1626', OW = 4;
var $ = function (s, r) { return (r || document).querySelector(s); };

/* ---------- palet ---------- */
var SKIN = ['#ffe3cf', '#f6caa4', '#e8b48a', '#c98b5e', '#9a6240', '#6b4228'];
var HAIR = ['#16110e', '#2b1d14', '#4a2e1b', '#7a4a26', '#b5793a', '#d9b45e', '#ecdca0', '#b3302b', '#3d6fb5', '#7d4fc0', '#e86aa5', '#f2f2f2'];
var CLOTH = ['#1f2d5c', '#2e4aa8', '#3b82c4', '#2f8f5b', '#7bc257', '#e0b43a', '#e8793a', '#c93a3a', '#d9648f', '#7b4fb0', '#f2f2f2', '#2a2a2e', '#6b4a2a'];
var DENIM = ['#3b5b92', '#2a3f6b', '#5b83b8', '#2a2a2e', '#6b5a45', '#8a8a8a', '#f2f2f2', '#7a2a2a', '#2f6b4a'];
var EYEC = ['#4a6fa5', '#3a8a5a', '#7a4a26', '#2a2a2e', '#8a4fc0', '#c9482f'];
var GLASS = ['#111111', '#2a2a2e', '#c93a3a', '#2e4aa8', '#e0b43a', '#f2f2f2', '#2f8f5b'];
var HATC = ['#161616', '#1f2d5c', '#c93a3a', '#2f8f5b', '#e0b43a', '#f2f2f2', '#7b4fb0', '#e8793a'];

/* ---------- daftar kontrol ---------- */
function ch(k, l, o) { return { k: k, t: 'choice', l: l, o: o }; }
function co(k, l, p) { return { k: k, t: 'color', l: l, p: p }; }
var FIELDS = [
  { tab: 'Kepala', items: [
    ch('headShape', 'Bentuk kepala', [['round', 'Bulat'], ['square', 'Kotak'], ['oval', 'Lonjong']]),
    co('skin', 'Warna kulit', SKIN),
    ch('blush', 'Pipi merah', [['off', 'Tidak'], ['on', 'Ya']])] },
  { tab: 'Rambut', items: [
    ch('hairStyle', 'Gaya rambut', [['bald', 'Botak'], ['short', 'Pendek'], ['spiky', 'Jabrik'], ['bangs', 'Poni'], ['long', 'Panjang'], ['ponytail', 'Kuncir'], ['mohawk', 'Mohawk'], ['afro', 'Afro']]),
    co('hairColor', 'Warna rambut', HAIR),
    ch('brows', 'Alis', [['none', 'Tanpa'], ['normal', 'Biasa'], ['angry', 'Marah'], ['sad', 'Sedih']])] },
  { tab: 'Mata', items: [
    ch('eyeStyle', 'Gaya mata', [['dot', 'Titik'], ['big', 'Besar'], ['happy', 'Senang'], ['sleepy', 'Ngantuk'], ['wink', 'Kedip']]),
    co('eyeColor', 'Warna mata (gaya Besar)', EYEC)] },
  { tab: 'Mulut', items: [
    ch('mouth', 'Mulut', [['smile', 'Senyum'], ['open', 'Tertawa'], ['flat', 'Datar'], ['smirk', 'Menyeringai'], ['o', 'Bulat'], ['sad', 'Cemberut']])] },
  { tab: 'Janggut', items: [
    ch('beard', 'Janggut', [['none', 'Tidak ada'], ['stubble', 'Tipis'], ['full', 'Lebat'], ['goatee', 'Jenggot'], ['mustache', 'Kumis']]),
    co('beardColor', 'Warna janggut', HAIR)] },
  { tab: 'Baju', items: [
    ch('shirt', 'Baju', [['tee', 'Kaos'], ['stripe', 'Kaos belang'], ['hoodie', 'Hoodie'], ['tank', 'Singlet']]),
    co('shirtColor', 'Warna baju', CLOTH),
    co('stripeColor', 'Warna belang', CLOTH)] },
  { tab: 'Celana', items: [
    ch('pants', 'Celana', [['long', 'Panjang'], ['shorts', 'Pendek']]),
    co('pantsColor', 'Warna celana', DENIM),
    co('shoeColor', 'Warna sepatu', DENIM)] },
  { tab: 'Aksesoris', items: [
    ch('hat', 'Topi', [['none', 'Tanpa'], ['beanie', 'Beanie'], ['cap', 'Topi baseball'], ['headband', 'Bando']]),
    co('hatColor', 'Warna topi', HATC),
    ch('glasses', 'Kacamata', [['none', 'Tanpa'], ['pixel', 'Pixel'], ['round', 'Bulat'], ['square', 'Kotak']]),
    co('glassColor', 'Warna kacamata', GLASS)] },
  { tab: 'Pose', items: [
    ch('pose', 'Pose', [['idle', 'Berdiri'], ['walk', 'Jalan'], ['punch', 'Pukul'], ['kick', 'Tendang'], ['wave', 'Sapa']]),
    ch('flip', 'Menghadap', [['right', 'Kanan'], ['left', 'Kiri']])] }
];

/* karakter bawaan: Kang Bewok */
var DEFAULT = {
  headShape: 'round', skin: '#e8b48a', blush: 'off',
  hairStyle: 'short', hairColor: '#2b1d14', brows: 'normal',
  eyeStyle: 'dot', eyeColor: '#4a6fa5', mouth: 'smile',
  beard: 'full', beardColor: '#3a2418',
  shirt: 'tee', shirtColor: '#1f2d5c', stripeColor: '#f2f2f2',
  pants: 'long', pantsColor: '#3b5b92', shoeColor: '#2a2a2e',
  hat: 'beanie', hatColor: '#161616', glasses: 'pixel', glassColor: '#111111',
  pose: 'idle', flip: 'right'
};

/* ---------- pose ---------- */
// aL/aR = lengan, lL/lR = kaki: [x1,y1,x2,y2]
var POSES = {
  idle:  { aL: [94, 186, 82, 236], aR: [146, 186, 158, 236], lL: [107, 242, 105, 286], lR: [133, 242, 135, 286] },
  walk:  { aL: [94, 186, 106, 230], aR: [146, 186, 140, 234], lL: [107, 242, 102, 276], lR: [133, 242, 138, 286] },
  punch: { aL: [94, 186, 106, 226], aR: [146, 188, 210, 196], lL: [107, 242, 94, 286], lR: [133, 242, 150, 286], fistR: 1 },
  kick:  { aL: [94, 186, 74, 222], aR: [146, 186, 168, 214], lL: [107, 242, 105, 286], lR: [133, 244, 196, 262] },
  wave:  { aL: [94, 186, 82, 236], aR: [146, 186, 178, 148], lL: [107, 242, 105, 286], lR: [133, 242, 135, 286] }
};
// frame animasi untuk atlas game
var ATLAS_ROWS = {
  atk: [
    { aL: [94, 186, 106, 226], aR: [146, 188, 160, 214], lL: [107, 242, 94, 286], lR: [133, 242, 150, 286], fistR: 1 },
    { aL: [94, 186, 106, 226], aR: [146, 188, 186, 198], lL: [107, 242, 94, 286], lR: [133, 242, 150, 286], fistR: 1 },
    { aL: [94, 186, 106, 226], aR: [146, 188, 212, 196], lL: [107, 242, 94, 286], lR: [133, 242, 152, 286], fistR: 1 },
    { aL: [94, 186, 106, 226], aR: [146, 188, 176, 206], lL: [107, 242, 94, 286], lR: [133, 242, 150, 286], fistR: 1 }
  ],
  def: [
    { aL: [94, 186, 118, 204], aR: [146, 186, 124, 204], lL: [107, 242, 98, 286], lR: [133, 242, 142, 286], fistL: 1, fistR: 1 },
    { aL: [94, 186, 118, 206], aR: [146, 186, 124, 206], lL: [107, 242, 98, 286], lR: [133, 242, 142, 286], fistL: 1, fistR: 1, dy: 2 },
    { aL: [94, 186, 118, 208], aR: [146, 186, 124, 208], lL: [107, 242, 98, 286], lR: [133, 242, 142, 286], fistL: 1, fistR: 1, dy: 4 },
    { aL: [94, 186, 118, 206], aR: [146, 186, 124, 206], lL: [107, 242, 98, 286], lR: [133, 242, 142, 286], fistL: 1, fistR: 1, dy: 2 }
  ],
  walk: [
    { aL: [94, 186, 104, 228], aR: [146, 186, 142, 234], lL: [107, 242, 102, 276], lR: [133, 242, 138, 286] },
    { aL: [94, 186, 88, 232], aR: [146, 186, 152, 232], lL: [107, 242, 110, 286], lR: [133, 242, 130, 286], dy: -2 },
    { aL: [94, 186, 80, 234], aR: [146, 186, 158, 228], lL: [107, 242, 102, 286], lR: [133, 242, 138, 276] },
    { aL: [94, 186, 88, 232], aR: [146, 186, 152, 232], lL: [107, 242, 110, 286], lR: [133, 242, 130, 286], dy: -2 }
  ],
  run: [
    { aL: [94, 186, 116, 214], aR: [146, 186, 128, 226], lL: [107, 242, 94, 270], lR: [133, 242, 140, 286], dy: -4 },
    { aL: [94, 186, 100, 224], aR: [146, 186, 142, 224], lL: [107, 242, 108, 284], lR: [133, 242, 132, 284], dy: 0 },
    { aL: [94, 186, 112, 226], aR: [146, 186, 124, 214], lL: [107, 242, 100, 286], lR: [133, 242, 146, 270], dy: -4 },
    { aL: [94, 186, 100, 224], aR: [146, 186, 142, 224], lL: [107, 242, 108, 284], lR: [133, 242, 132, 284], dy: 0 }
  ]
};
var POSE_LABEL = { idle: 'Berdiri', walk: 'Jalan', punch: 'Pukul', kick: 'Tendang', wave: 'Sapa' };

/* ---------- util ---------- */
function shade(hex, f) {
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  var t = f < 0 ? 0 : 255, p = Math.abs(f);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
function f1(n) { return Math.round(n * 10) / 10; }

var HEAD = {
  round:  { hw: 68, ey: 110, my: 138, ear: 52,  el: function (a) { return '<ellipse cx="120" cy="108" rx="68" ry="62" ' + a + '/>'; } },
  square: { hw: 66, ey: 112, my: 140, ear: 54,  el: function (a) { return '<rect x="54" y="48" width="132" height="120" rx="46" ' + a + '/>'; } },
  oval:   { hw: 60, ey: 116, my: 146, ear: 60,  el: function (a) { return '<ellipse cx="120" cy="110" rx="60" ry="68" ' + a + '/>'; } }
};

var ST = 'stroke="' + OL + '" stroke-width="' + OW + '" stroke-linejoin="round" stroke-linecap="round"';

/* anggota badan dengan outline; over=[pecahan,warna] menutup sebagian dari pangkal */
function limb(a, w, base, over) {
  var x1 = a[0], y1 = a[1], x2 = a[2], y2 = a[3];
  var o = '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + OL + '" stroke-width="' + (w + OW * 1.6) + '" stroke-linecap="round"/>';
  o += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + base + '" stroke-width="' + w + '" stroke-linecap="round"/>';
  if (over && over[0] > 0) {
    var f = over[0], xm = f1(x1 + (x2 - x1) * f), ym = f1(y1 + (y2 - y1) * f);
    o += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + xm + '" y2="' + ym + '" stroke="' + over[1] + '" stroke-width="' + w + '"/>';
    o += '<circle cx="' + x1 + '" cy="' + y1 + '" r="' + w / 2 + '" fill="' + over[1] + '"/>';
    var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L * w / 2, py = dx / L * w / 2;
    o += '<line x1="' + f1(xm - px) + '" y1="' + f1(ym - py) + '" x2="' + f1(xm + px) + '" y2="' + f1(ym + py) + '" stroke="' + OL + '" stroke-width="2.5"/>';
  }
  return o;
}
function shoe(a, color) {
  var x2 = a[2], y2 = a[3];
  if (Math.abs(a[2] - a[0]) > Math.abs(a[3] - a[1])) {
    return '<ellipse cx="' + (x2 + 8) + '" cy="' + y2 + '" rx="11" ry="15" fill="' + color + '" ' + ST + '/>';
  }
  return '<ellipse cx="' + (x2 + (x2 > 120 ? 3 : -3)) + '" cy="' + (y2 + 3) + '" rx="16" ry="9" fill="' + color + '" ' + ST + '/>';
}
function hand(a, skin, big) {
  return '<circle cx="' + a[2] + '" cy="' + a[3] + '" r="' + (big ? 11 : 9) + '" fill="' + skin + '" ' + ST + '/>';
}

/* ---------- rambut ---------- */
function hatCovers(s) { return s.hat === 'beanie' || s.hat === 'cap'; }
function hairBack(s) {
  var f = 'fill="' + s.hairColor + '" ' + ST;
  if (s.hairStyle === 'long') return '<path d="M46,100 Q38,196 60,226 Q82,214 100,206 L140,206 Q158,214 180,226 Q202,196 194,100 Z" ' + f + '/>';
  if (s.hairStyle === 'ponytail') return '<path d="M168,70 Q228,64 216,136 Q212,172 190,162 Q206,126 176,106 Z" ' + f + '/>';
  if (s.hairStyle === 'afro' && !hatCovers(s)) return '<ellipse cx="120" cy="86" rx="84" ry="68" ' + f + '/>';
  return '';
}
function hairFront(s) {
  if (hatCovers(s)) return '';
  var f = 'fill="' + s.hairColor + '" ' + ST;
  switch (s.hairStyle) {
    case 'short': case 'long': case 'ponytail':
      return '<path d="M50,104 Q44,44 120,40 Q196,44 190,104 Q178,74 150,70 Q120,86 92,70 Q64,76 50,104 Z" ' + f + '/>';
    case 'spiky':
      return '<path d="M50,104 L46,66 L68,74 L72,44 L94,64 L108,34 L124,62 L148,40 L152,68 L176,52 L178,80 L192,100 Q176,78 150,76 Q120,90 90,76 Q64,80 50,104 Z" ' + f + '/>';
    case 'bangs':
      return '<path d="M48,102 Q44,42 120,38 Q196,42 192,102 Q172,94 160,84 L144,102 L124,82 L104,102 L84,84 Q66,96 48,102 Z" ' + f + '/>';
    case 'mohawk':
      return '<path d="M94,62 L98,12 L110,32 L120,4 L130,32 L142,12 L146,62 Q120,72 94,62 Z" ' + f + '/>';
  }
  return '';
}

/* ---------- topi ---------- */
function hatSvg(s) {
  var c = s.hatColor, d = shade(c, -0.25);
  if (s.hat === 'beanie') {
    var o = '<path d="M50,84 Q48,26 120,24 Q192,26 190,84 Z" fill="' + c + '" ' + ST + '/>';
    o += '<rect x="46" y="62" width="148" height="26" rx="12" fill="' + d + '" ' + ST + '/>';
    for (var x = 62; x < 190; x += 14) o += '<line x1="' + x + '" y1="66" x2="' + x + '" y2="84" stroke="' + shade(d, -0.3) + '" stroke-width="2"/>';
    return o;
  }
  if (s.hat === 'cap') {
    return '<path d="M52,92 Q52,32 120,30 Q188,32 188,92 Z" fill="' + c + '" ' + ST + '/>' +
      '<circle cx="120" cy="30" r="5" fill="' + d + '" ' + ST + '/>' +
      '<path d="M56,92 Q120,108 184,92 Q194,118 120,120 Q46,118 56,92 Z" fill="' + d + '" ' + ST + '/>';
  }
  if (s.hat === 'headband') {
    return '<path d="M50,82 Q120,68 190,82 L190,98 Q120,84 50,98 Z" fill="' + c + '" ' + ST + '/>';
  }
  return '';
}

/* ---------- kacamata ---------- */
function glassesSvg(s, ey) {
  var c = s.glassColor, xs = [96, 144], o = '';
  if (s.glasses === 'pixel') {
    o += '<rect x="113" y="' + (ey - 8) + '" width="14" height="6" fill="' + c + '" ' + ST + '/>';
    o += '<line x1="76" y1="' + (ey - 4) + '" x2="56" y2="' + (ey - 4) + '" stroke="' + c + '" stroke-width="5"/>';
    o += '<line x1="164" y1="' + (ey - 4) + '" x2="184" y2="' + (ey - 4) + '" stroke="' + c + '" stroke-width="5"/>';
    xs.forEach(function (x) {
      o += '<rect x="' + (x - 20) + '" y="' + (ey - 12) + '" width="40" height="24" fill="' + c + '" ' + ST + '/>';
      o += '<rect x="' + (x - 15) + '" y="' + (ey - 8) + '" width="6" height="6" fill="#fff" opacity=".85"/>';
      o += '<rect x="' + (x - 7) + '" y="' + (ey - 2) + '" width="4" height="4" fill="#fff" opacity=".55"/>';
    });
  } else if (s.glasses === 'round') {
    o += '<path d="M113,' + ey + ' Q120,' + (ey - 6) + ' 127,' + ey + '" fill="none" stroke="' + c + '" stroke-width="4"/>';
    xs.forEach(function (x) { o += '<circle cx="' + x + '" cy="' + ey + '" r="17" fill="#fff" fill-opacity=".25" stroke="' + c + '" stroke-width="4"/>'; });
  } else if (s.glasses === 'square') {
    o += '<line x1="113" y1="' + (ey - 3) + '" x2="127" y2="' + (ey - 3) + '" stroke="' + c + '" stroke-width="4"/>';
    xs.forEach(function (x) { o += '<rect x="' + (x - 18) + '" y="' + (ey - 13) + '" width="36" height="26" rx="6" fill="#fff" fill-opacity=".25" stroke="' + c + '" stroke-width="4"/>'; });
  }
  return o;
}

/* ---------- mata, alis, mulut ---------- */
function eyesSvg(s, ey) {
  var o = '';
  [96, 144].forEach(function (x, i) {
    switch (s.eyeStyle) {
      case 'big':
        o += '<ellipse cx="' + x + '" cy="' + ey + '" rx="10" ry="12" fill="#fff" ' + ST + '/>' +
          '<circle cx="' + x + '" cy="' + (ey + 1) + '" r="7" fill="' + s.eyeColor + '"/>' +
          '<circle cx="' + x + '" cy="' + (ey + 1) + '" r="3.5" fill="' + OL + '"/>' +
          '<circle cx="' + (x + 2.5) + '" cy="' + (ey - 3) + '" r="2.5" fill="#fff"/>';
        break;
      case 'happy':
        o += '<path d="M' + (x - 9) + ',' + (ey + 4) + ' Q' + x + ',' + (ey - 9) + ' ' + (x + 9) + ',' + (ey + 4) + '" fill="none" ' + ST + '/>';
        break;
      case 'sleepy':
        o += '<path d="M' + (x - 9) + ',' + (ey + 1) + ' L' + (x + 9) + ',' + (ey + 1) + '" fill="none" ' + ST + '/>' +
          '<path d="M' + (x - 9) + ',' + (ey + 1) + ' l-3,3 M' + (x + 9) + ',' + (ey + 1) + ' l3,3" fill="none" stroke="' + OL + '" stroke-width="2.5" stroke-linecap="round"/>';
        break;
      case 'wink':
        if (i === 1) { o += '<path d="M' + (x - 9) + ',' + (ey + 4) + ' Q' + x + ',' + (ey - 9) + ' ' + (x + 9) + ',' + (ey + 4) + '" fill="none" ' + ST + '/>'; break; }
        /* falls through */
      default:
        o += '<ellipse cx="' + x + '" cy="' + ey + '" rx="5.5" ry="8" fill="' + OL + '"/>' +
          '<circle cx="' + (x + 1.8) + '" cy="' + (ey - 3) + '" r="2" fill="#fff"/>';
    }
  });
  return o;
}
function browsSvg(s, ey) {
  if (s.brows === 'none') return '';
  var y = ey - 22, c = s.hairStyle === 'bald' && false ? OL : s.hairColor, o = '';
  [[96, -1], [144, 1]].forEach(function (p) {
    var x = p[0], d = p[1], l = x - 11, r = x + 11, yl = y, yr = y, q = y - 4;
    if (s.brows === 'angry') { yl = y + (d < 0 ? -4 : 4); yr = y + (d < 0 ? 4 : -4); q = y; }
    if (s.brows === 'sad') { yl = y + (d < 0 ? 4 : -4); yr = y + (d < 0 ? -4 : 4); q = y; }
    o += '<path d="M' + l + ',' + yl + ' Q' + x + ',' + q + ' ' + r + ',' + yr + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/>';
  });
  return o;
}
function mouthSvg(s, mc) {
  var st = 'fill="none" ' + ST;
  switch (s.mouth) {
    case 'open':
      return '<path d="M104,' + (mc - 3) + ' Q120,' + (mc + 20) + ' 136,' + (mc - 3) + ' Z" fill="#5a1f2b" ' + ST + '/><ellipse cx="120" cy="' + (mc + 9) + '" rx="6" ry="3.5" fill="#e0707d"/>';
    case 'flat': return '<path d="M108,' + mc + ' L132,' + mc + '" ' + st + '/>';
    case 'smirk': return '<path d="M108,' + mc + ' Q122,' + (mc + 6) + ' 134,' + (mc - 5) + '" ' + st + '/>';
    case 'o': return '<ellipse cx="120" cy="' + (mc + 2) + '" rx="5" ry="6" fill="#5a1f2b" ' + ST + '/>';
    case 'sad': return '<path d="M106,' + (mc + 4) + ' Q120,' + (mc - 6) + ' 134,' + (mc + 4) + '" ' + st + '/>';
  }
  return '<path d="M106,' + (mc - 2) + ' Q120,' + (mc + 10) + ' 134,' + (mc - 2) + '" ' + st + '/>';
}
function beardSvg(s, my, mc) {
  var c = s.beardColor, hole = 'M100,' + mc + ' a20,9 0 1,0 40,0 a20,9 0 1,0 -40,0 Z';
  var full = 'M40,' + (my - 14) + ' Q70,' + (my - 22) + ' 94,' + (my - 8) + ' Q120,' + (my - 14) + ' 146,' + (my - 8) + ' Q170,' + (my - 22) + ' 200,' + (my - 14) + ' L200,230 L40,230 Z ' + hole;
  var must = 'M92,' + (my - 8) + ' Q120,' + (my - 20) + ' 148,' + (my - 8) + ' Q135,' + my + ' 120,' + (my - 6) + ' Q105,' + my + ' 92,' + (my - 8) + ' Z';
  var goat = 'M96,' + (my + 8) + ' Q120,' + (my + 4) + ' 144,' + (my + 8) + ' Q140,' + (my + 40) + ' 120,' + (my + 44) + ' Q100,' + (my + 40) + ' 96,' + (my + 8) + ' Z';
  switch (s.beard) {
    case 'stubble': return '<path d="' + full + '" fill="' + c + '" fill-opacity=".35" fill-rule="evenodd"/>';
    case 'full': return '<path d="' + full + '" fill="' + c + '" fill-rule="evenodd"/>';
    case 'goatee': return '<path d="' + goat + '" fill="' + c + '"/><path d="' + must + '" fill="' + c + '"/>';
    case 'mustache': return '<path d="' + must + '" fill="' + c + '"/>';
  }
  return '';
}

/* ---------- badan ---------- */
function torsoSvg(s, uid) {
  var c = s.shirtColor, t = s.shirt, x0 = t === 'tank' ? 98 : 94, x1 = t === 'tank' ? 142 : 146;
  var d = 'M' + x0 + ',176 Q120,182 ' + x1 + ',176 L' + (x1 + 3) + ',248 Q120,254 ' + (x0 - 3) + ',248 Z';
  var o = '';
  if (t === 'hoodie') o += '<path d="M90,178 Q120,160 150,178 L148,190 Q120,176 92,190 Z" fill="' + shade(c, -0.2) + '" ' + ST + '/>';
  o += '<path d="' + d + '" fill="' + c + '" ' + ST + '/>';
  if (t === 'stripe') {
    o += '<clipPath id="tc' + uid + '"><path d="' + d + '"/></clipPath><g clip-path="url(#tc' + uid + ')">';
    for (var y = 186; y < 250; y += 14) o += '<rect x="80" y="' + y + '" width="80" height="7" fill="' + s.stripeColor + '"/>';
    o += '</g><path d="' + d + '" fill="none" ' + ST + '/>';
  }
  if (t === 'hoodie') {
    o += '<path d="M104,224 L136,224 L141,242 L99,242 Z" fill="' + shade(c, -0.12) + '" ' + ST + '/>';
    o += '<path d="M112,186 L110,206 M128,186 L130,206" stroke="' + shade(c, 0.5) + '" stroke-width="2.5" stroke-linecap="round"/>';
  } else {
    o += '<path d="M106,177 Q120,194 134,177" fill="' + s.skin + '" ' + ST + '/>';
  }
  return o;
}

/* ---------- render utama ---------- */
var uidN = 0;
function limbsOf(pose) {
  return typeof pose === 'string' ? (POSES[pose] || POSES.idle) : pose;
}
function body(s, P, uid) {
  var o = '', skin = s.skin, shirtArm;
  var legW = 24, armW = 17;
  var legBase = s.pants === 'shorts' ? skin : s.pantsColor;
  var legOver = s.pants === 'shorts' ? [0.6, s.pantsColor] : null;
  if (s.shirt === 'hoodie') shirtArm = [s.shirtColor, null];
  else if (s.shirt === 'tank') shirtArm = [skin, null];
  else shirtArm = [skin, [0.4, s.shirtColor]];
  o += limb(P.lL, legW, legBase, legOver) + shoe(P.lL, s.shoeColor);
  o += limb(P.lR, legW, legBase, legOver) + shoe(P.lR, s.shoeColor);
  o += torsoSvg(s, uid);
  o += limb(P.aL, armW, shirtArm[0], shirtArm[1]) + hand(P.aL, skin, P.fistL);
  o += limb(P.aR, armW, shirtArm[0], shirtArm[1]) + hand(P.aR, skin, P.fistR);
  return o;
}
function head(s, uid) {
  var H = HEAD[s.headShape] || HEAD.round, ey = H.ey, my = H.my, mc = my + 6;
  var sx = (H.hw / 70).toFixed(3), skin = s.skin;
  var wrap = function (c) { return c ? '<g transform="translate(120 0) scale(' + sx + ' 1) translate(-120 0)">' + c + '</g>' : ''; };
  var o = wrap(hairBack(s));
  o += '<circle cx="' + H.ear + '" cy="' + (ey + 2) + '" r="10" fill="' + skin + '" ' + ST + '/>';
  o += '<circle cx="' + (240 - H.ear) + '" cy="' + (ey + 2) + '" r="10" fill="' + skin + '" ' + ST + '/>';
  o += H.el('fill="' + skin + '" ' + ST);
  if (s.blush === 'on') o += '<ellipse cx="80" cy="' + (ey + 18) + '" rx="10" ry="6" fill="#ff7a8a" opacity=".5"/><ellipse cx="160" cy="' + (ey + 18) + '" rx="10" ry="6" fill="#ff7a8a" opacity=".5"/>';
  var bd = beardSvg(s, my, mc);
  if (bd) o += '<clipPath id="hc' + uid + '">' + H.el('') + '</clipPath><g clip-path="url(#hc' + uid + ')">' + bd + '</g>';
  o += H.el('fill="none" ' + ST);
  o += '<path d="M117,' + (ey + 17) + ' Q120,' + (ey + 22) + ' 124,' + (ey + 17) + '" fill="none" stroke="' + shade(skin, -0.35) + '" stroke-width="2.5" stroke-linecap="round"/>';
  o += eyesSvg(s, ey);
  o += mouthSvg(s, mc);
  o += wrap(hairFront(s));
  o += browsSvg(s, ey);
  o += wrap(hatSvg(s));
  o += glassesSvg(s, ey);
  return o;
}
/* inner: isi tanpa tag <svg> */
function inner(s, pose, flip) {
  var uid = 'u' + (++uidN), P = limbsOf(pose);
  var o = '<g transform="translate(0 ' + (P.dy || 0) + ')">' + body(s, P, uid) + head(s, uid) + '</g>';
  if (flip) o = '<g transform="translate(240 0) scale(-1 1)">' + o + '</g>';
  return o;
}
function svgDoc(s, pose, opt) {
  opt = opt || {};
  var vb = opt.viewBox || '0 -8 240 320';
  var size = opt.w ? ' width="' + opt.w + '" height="' + opt.h + '"' : '';
  var flip = opt.flip !== undefined ? opt.flip : s.flip === 'left';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '"' + size + '>' + inner(s, pose, flip) + '</svg>';
}

/* ---------- state ---------- */
var state = {};
(function init() {
  var k; for (k in DEFAULT) state[k] = DEFAULT[k];
  try {
    var saved = JSON.parse(localStorage.getItem('chibimaker.v1') || 'null');
    if (saved) for (k in DEFAULT) if (typeof saved[k] === typeof DEFAULT[k]) state[k] = saved[k];
  } catch (e) {}
  /* mode render (dipakai bot Telegram): index.html#r=<json URL-encoded> menampilkan hanya karakter itu */
  var m = /^#r=(.+)$/.exec(location.hash);
  if (m) {
    try {
      var o = JSON.parse(decodeURIComponent(m[1]));
      for (k in DEFAULT) if (typeof o[k] === typeof DEFAULT[k]) state[k] = o[k];
      document.documentElement.className = 'render-only';
    } catch (e) {}
  }
})();
function save() { try { localStorage.setItem('chibimaker.v1', JSON.stringify(state)); } catch (e) {} }

var stage = $('#stage'), thumbs = $('#poseThumbs'), tabsEl = $('#tabs'), ctr = $('#controls'), exPane = $('#exportPane');
var curTab = 0, EXPORT_TAB = FIELDS.length;

function draw() {
  stage.innerHTML = svgDoc(state, state.pose);
  thumbs.innerHTML = '';
  Object.keys(POSES).forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button'; b.title = POSE_LABEL[p]; b.className = p === state.pose ? 'on' : '';
    b.innerHTML = svgDoc(state, p) + '<span>' + POSE_LABEL[p] + '</span>';
    b.onclick = function () { state.pose = p; save(); draw(); if (FIELDS[curTab] && FIELDS[curTab].tab === 'Pose') showTab(curTab); };
    thumbs.appendChild(b);
  });
}

/* ---------- UI ---------- */
function showTab(i) {
  curTab = i;
  Array.prototype.forEach.call(tabsEl.children, function (b, j) { b.className = j === i ? 'on' : ''; });
  if (i === EXPORT_TAB) { ctr.hidden = true; exPane.hidden = false; return; }
  exPane.hidden = true; ctr.hidden = false; ctr.innerHTML = '';
  FIELDS[i].items.forEach(function (it) {
    var box = document.createElement('div'); box.className = 'field';
    var lab = document.createElement('div'); lab.className = 'label'; lab.textContent = it.l; box.appendChild(lab);
    if (it.t === 'choice') {
      var w = document.createElement('div'); w.className = 'chips';
      it.o.forEach(function (o) {
        var b = document.createElement('button'); b.type = 'button';
        b.className = 'chip' + (state[it.k] === o[0] ? ' on' : ''); b.textContent = o[1];
        b.onclick = function () { state[it.k] = o[0]; save(); draw(); showTab(curTab); };
        w.appendChild(b);
      });
      box.appendChild(w);
    } else {
      var sw = document.createElement('div'); sw.className = 'swatches';
      it.p.forEach(function (c) {
        var b = document.createElement('button'); b.type = 'button';
        b.className = 'sw' + (state[it.k].toLowerCase() === c ? ' on' : ''); b.style.background = c; b.title = c; b.setAttribute('aria-label', c);
        b.onclick = function () { state[it.k] = c; save(); draw(); showTab(curTab); };
        sw.appendChild(b);
      });
      var inp = document.createElement('input'); inp.type = 'color'; inp.value = state[it.k]; inp.title = 'Warna lain';
      inp.oninput = function () { state[it.k] = inp.value; save(); draw(); };
      sw.appendChild(inp); box.appendChild(sw);
    }
    ctr.appendChild(box);
  });
}
function buildTabs() {
  FIELDS.concat([{ tab: 'Ekspor' }]).forEach(function (g, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = g.tab; b.setAttribute('role', 'tab');
    b.onclick = function () { showTab(i); };
    tabsEl.appendChild(b);
  });
}

function toast(msg) {
  var t = $('#toast'); t.textContent = msg; t.className = 'toast on';
  clearTimeout(toast.t); toast.t = setTimeout(function () { t.className = 'toast'; }, 2600);
}
function randomize() {
  FIELDS.forEach(function (g) {
    g.items.forEach(function (it) {
      if (it.k === 'pose' || it.k === 'flip') return;
      if (it.t === 'choice') state[it.k] = it.o[Math.floor(Math.random() * it.o.length)][0];
      else state[it.k] = it.p[Math.floor(Math.random() * it.p.length)];
    });
  });
  save(); draw(); showTab(curTab);
}
$('#btnRandom').onclick = randomize;
$('#btnReset').onclick = function () { for (var k in DEFAULT) state[k] = DEFAULT[k]; save(); draw(); showTab(curTab); toast('Kembali ke Kang Bewok'); };

/* ---------- ekspor ---------- */
var scale = 2;
(function buildScale() {
  var w = $('#scaleChips');
  [1, 2, 4].forEach(function (n) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (n === scale ? ' on' : '');
    b.textContent = n + '× (' + 240 * n + '×' + 320 * n + ')';
    b.onclick = function () { scale = n; Array.prototype.forEach.call(w.children, function (c) { c.className = 'chip'; }); b.className = 'chip on'; };
    w.appendChild(b);
  });
})();

function download(blob, name) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
function svgToImage(svg) {
  return new Promise(function (res, rej) {
    var im = new Image(); im.onload = function () { res(im); }; im.onerror = rej;
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
}
function bgFill(c, w, h) {
  if (!$('#bgTransparent').checked) { var x = c.getContext('2d'); x.fillStyle = $('#bgColor').value; x.fillRect(0, 0, w, h); }
}
function canvasBlob(c) { return new Promise(function (r) { c.toBlob(r, 'image/png'); }); }
function nameBase() { return 'chibi-' + state.pose; }

$('#exPng').onclick = function () {
  var w = 240 * scale, h = 320 * scale;
  svgToImage(svgDoc(state, state.pose, { w: w, h: h })).then(function (im) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; bgFill(c, w, h);
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    return canvasBlob(c);
  }).then(function (b) { download(b, nameBase() + '.png'); toast('PNG diekspor'); }).catch(function () { toast('Gagal ekspor PNG'); });
};
$('#exSvg').onclick = function () {
  download(new Blob([svgDoc(state, state.pose, { w: 240 * scale, h: 320 * scale })], { type: 'image/svg+xml' }), nameBase() + '.svg');
  toast('SVG diekspor');
};
$('#exSheet').onclick = function () {
  var names = Object.keys(POSES), w = 240 * scale, h = 320 * scale;
  Promise.all(names.map(function (p) { return svgToImage(svgDoc(state, p, { w: w, h: h })); })).then(function (ims) {
    var c = document.createElement('canvas'); c.width = w * names.length; c.height = h; bgFill(c, c.width, h);
    var x = c.getContext('2d'); ims.forEach(function (im, i) { x.drawImage(im, i * w, 0, w, h); });
    return canvasBlob(c);
  }).then(function (b) { download(b, 'chibi-spritesheet.png'); toast('Sprite sheet diekspor (' + names.join(', ') + ')'); }).catch(function () { toast('Gagal ekspor'); });
};
$('#exJson').onclick = function () {
  download(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }), 'karakter-chibi.json');
  toast('Karakter disimpan');
};
$('#inJson').onchange = function (e) {
  var f = e.target.files[0]; if (!f) return;
  var r = new FileReader();
  r.onload = function () {
    try {
      var d = JSON.parse(r.result), n = 0;
      for (var k in DEFAULT) if (typeof d[k] === typeof DEFAULT[k]) { state[k] = d[k]; n++; }
      save(); draw(); showTab(curTab); toast('Karakter dimuat');
    } catch (err) { toast('File tidak valid'); }
  };
  r.readAsText(f); e.target.value = '';
};

/* atlas untuk game (format "claude game": sel 195×150, baris atk/def/walk/run × 4 frame, menghadap kanan) */
(function addAtlasButton() {
  var grid = $('#exSheet').parentNode, b = document.createElement('button');
  b.type = 'button'; b.className = 'btn'; b.id = 'exAtlas'; b.textContent = 'Atlas game (atk/def/walk/run)';
  grid.appendChild(b);
  b.onclick = function () {
    var rows = ['atk', 'def', 'walk', 'run'], m = scale, cw = 195 * m, chh = 150 * m, k = 0.47;
    var vb = f1(120 - 90 / k) + ' ' + f1(300 - 150 / k) + ' ' + f1(195 / k) + ' ' + f1(150 / k);
    var jobs = [];
    rows.forEach(function (r, ri) {
      ATLAS_ROWS[r].forEach(function (fr, ci) {
        jobs.push(svgToImage(svgDoc(state, fr, { viewBox: vb, w: cw, h: chh, flip: false })).then(function (im) { return { im: im, x: ci * cw, y: ri * chh }; }));
      });
    });
    Promise.all(jobs).then(function (cells) {
      var c = document.createElement('canvas'); c.width = cw * 4; c.height = chh * 4; bgFill(c, c.width, c.height);
      var x = c.getContext('2d'); cells.forEach(function (o) { x.drawImage(o.im, o.x, o.y, cw, chh); });
      return canvasBlob(c);
    }).then(function (bl) { download(bl, 'chibi-atlas-' + 195 * m + 'x' + 150 * m + '.png'); toast('Atlas: sel ' + 195 * m + '×' + 150 * m + ', baris atk, def, walk, run'); })
      .catch(function () { toast('Gagal ekspor atlas'); });
  };
})();

buildTabs(); draw(); showTab(0);
})();
