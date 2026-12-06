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
    ch('backHair', 'Rambut belakang', [['none', 'Tanpa'], ['short', 'Pendek'], ['medium', 'Sedang'], ['long', 'Panjang']]),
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
    co('pantsColor', 'Warna celana', DENIM)] },
  { tab: 'Sepatu', items: [
    ch('shoeStyle', 'Model sepatu', [['boot', 'Bertali (Kang Bewok)'], ['sneaker', 'Sneaker'], ['high', 'Bot tinggi'], ['loafer', 'Pantofel']]),
    ch('shoeSize', 'Ukuran sepatu', [['m', 'Normal'], ['l', 'Besar'], ['xl', 'Ekstra besar']]),
    co('shoeColor', 'Warna sepatu', DENIM.concat(['#24262c', '#c93a3a', '#e0b43a']))] },
  { tab: 'Aksesoris', items: [
    ch('hat', 'Topi', [['none', 'Tanpa'], ['beanie', 'Beanie'], ['cap', 'Topi baseball'], ['headband', 'Bando']]),
    co('hatColor', 'Warna topi', HATC),
    ch('glasses', 'Kacamata', [['none', 'Tanpa'], ['pixel', 'Pixel'], ['round', 'Bulat'], ['square', 'Kotak']]),
    co('glassColor', 'Warna kacamata', GLASS)] },
  { tab: 'Pose', items: [
    ch('flip', 'Menghadap (berlaku untuk semua pose & gerakan)', [['left', 'Kiri'], ['right', 'Kanan']])] }
];

/* karakter bawaan: Kang Bewok */
var DEFAULT = {
  headShape: 'round', skin: '#e8b48a', blush: 'off',
  hairStyle: 'short', hairColor: '#2b1d14', brows: 'normal',
  eyeStyle: 'dot', eyeColor: '#4a6fa5', mouth: 'smile',
  beard: 'full', beardColor: '#17191f',
  shirt: 'tee', shirtColor: '#1f2d5c', stripeColor: '#f2f2f2',
  pants: 'long', pantsColor: '#292c32', shoeColor: '#24262c', shoeStyle: 'boot', shoeSize: 'l',
  hat: 'beanie', hatColor: '#161616', glasses: 'pixel', glassColor: '#111111',
  backHair: 'none',
  pose: 'idle', flip: 'left', faceV: 2
};

/* ---------- pose & animasi (diukur dari sprite sheet referensi) ---------- */
// aL/aR (lengan) & lL/lR (kaki): [x1,y1,x2,y2] atau dengan sendi [x1,y1,xs,ys,x2,y2] (siku/lutut)
// dx/dy geser, rot miring badan (derajat, poros kaki), sx/sy squash-stretch, hrot/hdx kepala,
// face (-1..1) kepala menoleh, turn (0..1) badan menyamping, side: sepatu menghadap depan, lk:0 kaki bebas
var IDLE = { aL: [98, 188, 92, 214, 86, 238], aR: [142, 188, 148, 214, 154, 238], lL: [108, 244, 107, 266, 105, 286], lR: [132, 244, 133, 266, 135, 286],
  dx: 0, dy: 0, rot: 0, sc: 1, sx: 1, sy: 1, tx: 0, tl: 0, hrot: 0, hdx: 0, face: 0, turn: 0, side: 0, fistL: 0, fistR: 0, lk: 1, fx: [], prop: '', mo: '', ey: '', br: '' };
function K(o, w) {
  var p = {}, k;
  for (k in IDLE) p[k] = IDLE[k];
  for (k in o) p[k] = o[k];
  ['aL', 'aR', 'lL', 'lR'].forEach(function (q) { var a = p[q]; if (a.length === 4) p[q] = [a[0], a[1], f1((a[0] + a[2]) / 2), f1((a[1] + a[3]) / 2), a[2], a[3]]; });
  if (!o.px) {
    var sh = { aL: [-14, -9, -5], aR: [14, 9, 5] };
    ['aL', 'aR', 'lL', 'lR'].forEach(function (q) {
      var a = p[q].slice(), i;
      for (i = 0; i < a.length; i += 2) { a[i + 1] = f1(legacyY(a[i + 1])); if (sh[q]) a[i] = f1(a[i] + sh[q][i / 2]); }
      p[q] = a;
    });
  }
  p.w = w || 1; return p;
}
function legacyY(y) { return y <= 244 ? 183 + (y - 176) * 0.72 : 232 + (y - 244) * 0.95; }
/* koordinat piksel referensi (sel 176px, tanah y=167) -> unit dunia */
function RX(x) { return f1(120 + (x - 88) * 1.88); }
function RY(y) { return f1(286 - (167 - y) * 1.88); }
function PX(a) { var o = [], i; for (i = 0; i < a.length; i += 2) o.push(RX(a[i]), RY(a[i + 1])); return o; }
/* key diukur dari referensi: semua titik dalam piksel referensi */
var SP = { aL: [64, 116, 58, 126, 58, 134], aR: [112, 116, 118, 126, 118, 134], lL: [76, 140, 74, 150, 72, 158], lR: [100, 140, 102, 150, 102, 158] };
function KR(o, w) {
  var p = {}, k;
  for (k in SP) p[k] = SP[k];
  for (k in o) p[k] = o[k];
  ['aL', 'aR', 'lL', 'lR'].forEach(function (q) { if (p[q]) p[q] = PX(p[q]); });
  p.px = 1; p.nl = 1;   /* nl: pose dari sprite sheet referensi, aslinya menghadap KIRI */
  if (p.tx) p.tx = f1(p.tx * 1.88);
  p.fx = p.fx || [];
  return K(p, w);
}
var STAR = function (x, y, s) { return { k: 'star', x: x, y: y, s: s }; };
var DUST = function (x, y, a) { return { k: 'dust', x: x, y: y, a: a }; };
var CRES = function (x, y, s, r) { return { k: 'cres', x: x, y: y, s: s, r: r }; };
var LINES = function (x, y, s, r) { return { k: 'lines', x: x, y: y, s: s, r: r }; };
/* pose dasar tegak menghadap depan, kepalan di dada (dipakai Pukul/Tendang) */
var GL = { aL: [98, 188, 84, 212, 118, 206], aR: [142, 188, 156, 212, 124, 206], lL: [108, 244, 98, 266, 92, 286], lR: [132, 244, 142, 266, 148, 286], fistL: 1, fistR: 1, sy: 0.98 };
function G(o) { var p = {}, k; for (k in GL) p[k] = GL[k]; for (k in o) p[k] = o[k]; return p; }
var WALK = { face: 0.85, turn: 0.6, rot: 4, side: 1, lk: 1 };
function WK(o) { var p = {}, k; for (k in WALK) p[k] = WALK[k]; for (k in o) p[k] = o[k]; return p; }

var ANIMS = {
  idle: { n: 'Berdiri', dur: 700, thumb: 0, fl: ['Napas 1', 'Napas 2', 'Napas 3', 'Napas 4', 'Napas 5'], keys: [
    KR({ aL: [64, 116, 60.7, 127, 53.1, 124.4], aR: [112, 116, 121.3, 123.4, 114, 126.7], lL: [76, 140, 76, 150.2, 71, 156.8], lR: [100, 140, 100, 150.2, 103.4, 157.2], fistL: 1, fistR: 1, tl: 0, hrot: 0, dy: -0.3, dx: 0.3 }),
    KR({ aL: [64, 116, 61, 127.4, 53.4, 124.8], aR: [112, 116, 121.1, 123.1, 113.8, 126.4], lL: [76, 140, 75.8, 150.2, 71, 156.9], lR: [100, 140, 99.1, 150.2, 103.3, 157.1], fistL: 1, fistR: 1, tl: 0, hrot: 0, dy: 0.2, dx: -0.2 }),
    KR({ aL: [64, 116, 61.1, 127.5, 53.5, 124.9], aR: [112, 116, 121, 123.1, 113.7, 126.3], lL: [76, 140, 75.7, 150.2, 71, 156.9], lR: [100, 140, 98.9, 150.1, 103.3, 157.1], fistL: 1, fistR: 1, tl: 0, hrot: 0, dy: 0.3, dx: -0.3 }),
    KR({ aL: [64, 116, 60.9, 127.2, 53.3, 124.7], aR: [112, 116, 121.2, 123.2, 113.9, 126.5], lL: [76, 140, 75.9, 150.2, 71, 156.9], lR: [100, 140, 99.4, 150.2, 103.3, 157.1], fistL: 1, fistR: 1, tl: 0, hrot: 0, dy: 0, dx: 0 }),
    KR({ aL: [64, 116, 60.7, 127, 53.1, 124.4], aR: [112, 116, 121.3, 123.4, 114, 126.7], lL: [76, 140, 76, 150.2, 71, 156.8], lR: [100, 140, 100, 150.2, 103.4, 157.2], fistL: 1, fistR: 1, tl: 0, hrot: 0, dy: -0.3, dx: 0.3 }) ] },
  walk: { n: 'Jalan', dur: 920, thumb: 0, fl: [], keys: [] },
  run: { n: 'Lari', dur: 620, thumb: 0, fl: [], keys: [] },
  punch: { n: 'Pukul', dur: 780, thumb: 3, fl: ['Siap', 'Tarik', 'Dorong', 'Kontak', 'Lanjut', 'Tarik balik', 'Pulih', 'Siap lagi'], keys: [
    K(G({ face: 0.6, turn: 0.35 }), 1.2),
    K(G({ face: 0.6, turn: 0.5, tx: -5, tl: -4, hrot: 3, dy: 3, aR: [142,188,153,210,139,204] }), 0.8),
    K(G({ face: 0.65, turn: 0.3, tx: 2, tl: 2, aR: [142,188,170,197,185,194] }), 0.35),
    K(G({ face: 0.7, turn: 0.15, tx: 6, tl: 5, hrot: -3, aR: [142,188,179,187,213,186], aL: [98,188,88,208,110,202], fx: [CRES(224,190,22,0)] }), 0.3),
    K(G({ face: 0.7, turn: 0.2, tx: 5, tl: 4, hrot: -2, aR: [142,188,181,189,215,190] }), 0.65),
    K(G({ face: 0.65, turn: 0.3, tx: 2, tl: 2, aR: [142,188,169,205,165,201] }), 1.1),
    K(G({ face: 0.6, turn: 0.35, tx: 0, tl: 0, dy: 1 }), 1),
    K(G({ face: 0.6, turn: 0.35 }), 0.6)
  ] },
  kick: { n: 'Tendang', dur: 820, thumb: 2, fl: ['Siap', 'Angkat', 'Tendang', 'Kembali'], keys: [
    KR({ aL: [64, 116, 64.3, 126.8, 57.5, 131.1], aR: [112, 116, 120.9, 123.2, 114.8, 128.4], lL: [76, 140, 67.9, 146.2, 72.1, 152.1], lR: [100, 140, 99.1, 150.2, 104.9, 157.3], fistL: 1, fistR: 1 }, 1.3),
    KR({ aL: [64, 116, 57.9, 126.4, 51.1, 130.7], aR: [112, 116, 117.5, 126.1, 109.9, 128.5], lL: [76, 140, 66.5, 143.6, 61.4, 147.7], lR: [100, 140, 101, 150.1, 104.8, 157.2], fistL: 1, fistR: 1 }, 1.1),
    KR({ aL: [64, 116, 70.6, 125.7, 78.5, 124.5], aR: [112, 116, 117.3, 126.1, 109.7, 128.5], lL: [76, 140, 66, 142.1, 58.8, 135.6], lR: [100, 140, 102, 150, 104.9, 157.2], fistL: 1, fistR: 1, mo: 'open', fx: [CRES(218, 194, 30, 0)] }, 0.8),
    KR({ aL: [64, 116, 60.9, 126.6, 54.1, 130.9], aR: [112, 116, 119.3, 124.8, 112.4, 128.7], lL: [76, 140, 67.1, 145, 66.1, 151.9], lR: [100, 140, 100.1, 150.2, 104.8, 157.2], fistL: 1, fistR: 1 }, 1.1) ] },
  upper: { n: 'Uppercut', dur: 950, thumb: 2, fl: ['Siap', 'Tarik', 'Angkat', 'Naik', 'Puncak', 'Tahan', 'Turun', 'Kembali', 'Pulih', 'Siap lagi'], keys: [
    KR({ aL: [64, 116, 71.2, 124.5, 64.4, 128.7], aR: [112, 116, 123.1, 121.3, 117.1, 126.5], lL: [76, 140, 69.7, 148, 68.9, 154.2], lR: [100, 140, 98.9, 150.1, 104.6, 153.5], fistL: 1, fistR: 1, tl: -14, hrot: -13.6, dy: 12, dx: 5.1, lk: 0 }),
    KR({ aL: [64, 116, 61.3, 127.5, 53.9, 124.6], aR: [112, 116, 120.4, 122.9, 113.6, 127.1], lL: [76, 140, 70.3, 148.5, 69.4, 154.8], lR: [100, 140, 98.8, 150.1, 104.5, 153.7], fistL: 1, fistR: 1, tl: -13.9, hrot: -9.7, dy: 12, dx: 5.8, lk: 0 }),
    KR({ aL: [64, 116, 56, 122, 50.9, 115.8], aR: [112, 116, 117.6, 124.8, 110.9, 129.2], lL: [76, 140, 68.4, 146.7, 67.6, 153.3], lR: [100, 140, 100, 150.2, 104.3, 155.3], fistL: 1, fistR: 1, tl: -10.6, hrot: -1.7, dy: 12, dx: 0.7, lk: 0 }),
    KR({ aL: [64, 116, 54.4, 112.5, 50, 105.8], aR: [112, 116, 114.3, 127.1, 108.8, 133], lL: [76, 140, 65.9, 141.2, 66.6, 148.9], lR: [100, 140, 102.5, 149.9, 104, 158], fistL: 1, fistR: 1, tl: -5.6, hrot: 10.3, dy: 4.7, dx: -10.1, lk: 0 }),
    KR({ aL: [64, 116, 54.3, 112.1, 49.8, 105.4], aR: [112, 116, 113.3, 127.6, 107.9, 133.4], lL: [76, 140, 66.1, 142.5, 66.7, 149.8], lR: [100, 140, 101.7, 150.1, 103.7, 157.7], fistL: 1, fistR: 1, tl: -5.5, hrot: 10.3, dy: -12, dx: -10.9, lk: 0, mo: 'open', fx: [STAR(150, 70, 20)] }),
    KR({ aL: [64, 116, 54.2, 112.7, 49.7, 106], aR: [112, 116, 112.8, 127.8, 107.4, 133.7], lL: [76, 140, 66.3, 143.1, 66.8, 150.2], lR: [100, 140, 101.3, 150.1, 103.6, 157.6], fistL: 1, fistR: 1, tl: -5.5, hrot: 10.3, dy: -12, dx: -11.4, lk: 0 }),
    KR({ aL: [64, 116, 54.2, 112.7, 49.7, 106], aR: [112, 116, 112.8, 127.8, 107.4, 133.7], lL: [76, 140, 66.3, 143.1, 66.8, 150.2], lR: [100, 140, 101.3, 150.1, 103.6, 157.6], fistL: 1, fistR: 1, tl: -5.5, hrot: 10.3, dy: -12, dx: -11.4, lk: 0 }),
    KR({ aL: [64, 116, 54.4, 112.8, 49.9, 106.2], aR: [112, 116, 112.8, 127.8, 107.4, 133.7], lL: [76, 140, 66.3, 143.1, 66.8, 150.2], lR: [100, 140, 101.3, 150.1, 103.6, 157.6], fistL: 1, fistR: 1, tl: -5.5, hrot: 10.3, dy: -12, dx: -11.4, lk: 0 }),
    KR({ aL: [64, 116, 58.6, 124.3, 50.7, 125], aR: [112, 116, 113.6, 126.6, 109.5, 133.5], lL: [76, 140, 67.8, 146, 69.7, 152.9], lR: [100, 140, 99.6, 150.2, 102.1, 157.7], fistL: 1, fistR: 1, tl: -5.6, hrot: -2.4, dy: -12, dx: -10.5, lk: 0 }),
    KR({ aL: [64, 116, 64.5, 126, 58.1, 130.7], aR: [112, 116, 114, 126.1, 110.6, 133.3], lL: [76, 140, 68.8, 147.3, 71.5, 154.1], lR: [100, 140, 98.8, 150.1, 101.4, 157.7], fistL: 1, fistR: 1, tl: -5.6, hrot: -8.8, dy: 4.7, dx: -10.1, lk: 0 }) ] },
  smash: { n: 'Smash', dur: 900, thumb: 2, fl: ['Siap', 'Angkat', 'Ayun', 'Hantam', 'Tahan', 'Tarik', 'Turun', 'Siap lagi'], keys: [
    KR({ aL: [64, 116, 72.6, 106.6, 64.7, 105.5], aR: [112, 116, 101.2, 125.4, 97.7, 118.2], lL: [76, 140, 71, 148.9, 71, 154.1], lR: [100, 140, 98, 150, 103.5, 156.9], fistL: 1, fistR: 1, tl: -14, hrot: 5.9, dy: 5.7, dx: 4 }),
    KR({ aL: [64, 116, 72.6, 106.6, 64.7, 105.5], aR: [112, 116, 101.2, 125.4, 97.7, 118.2], lL: [76, 140, 71, 148.9, 71, 154.1], lR: [100, 140, 98, 150, 103.5, 156.9], fistL: 1, fistR: 1, tl: -14, hrot: 5.9, dy: 5.7, dx: 4 }),
    KR({ aL: [64, 116, 62.5, 108.1, 54.5, 108], aR: [112, 116, 104.8, 126.5, 100, 120.1], lL: [76, 140, 71.4, 149.1, 70.9, 154.3], lR: [100, 140, 98.6, 150.1, 103.6, 157], fistL: 1, fistR: 1, tl: -14, hrot: 2.9, dy: 4.8, dx: 4 }),
    KR({ aL: [64, 116, 55.6, 118.6, 47.8, 120.6], aR: [112, 116, 111.8, 128.6, 105, 124.3], lL: [76, 140, 72.4, 149.6, 70.7, 154.7], lR: [100, 140, 99.8, 150.2, 103.7, 157.2], fistL: 1, fistR: 1, tl: -14, hrot: -3, dy: 3, dx: 3.8, mo: 'open', fx: [CRES(214, 190, 30, 0)] }),
    KR({ aL: [64, 116, 55.6, 118.6, 47.8, 120.6], aR: [112, 116, 111.8, 128.6, 105, 124.3], lL: [76, 140, 72.4, 149.6, 70.7, 154.7], lR: [100, 140, 99.8, 150.2, 103.7, 157.2], fistL: 1, fistR: 1, tl: -14, hrot: -3, dy: 3, dx: 3.8 }),
    KR({ aL: [64, 116, 55.6, 118.6, 47.8, 120.6], aR: [112, 116, 111.8, 128.6, 105, 124.3], lL: [76, 140, 72.4, 149.6, 70.7, 154.7], lR: [100, 140, 99.8, 150.2, 103.7, 157.2], fistL: 1, fistR: 1, tl: -14, hrot: -3, dy: 3, dx: 3.8 }),
    KR({ aL: [64, 116, 62.5, 108.1, 54.5, 108], aR: [112, 116, 104.8, 126.5, 100, 120.1], lL: [76, 140, 71.4, 149.1, 70.9, 154.3], lR: [100, 140, 98.6, 150.1, 103.6, 157], fistL: 1, fistR: 1, tl: -14, hrot: 2.9, dy: 4.8, dx: 4 }),
    KR({ aL: [64, 116, 72.6, 106.6, 64.7, 105.5], aR: [112, 116, 101.2, 125.4, 97.7, 118.2], lL: [76, 140, 71, 148.9, 71, 154.1], lR: [100, 140, 98, 150, 103.5, 156.9], fistL: 1, fistR: 1, tl: -14, hrot: 5.9, dy: 5.7, dx: 4 }) ] },
  wkick: { n: 'Tendang Putar', dur: 900, thumb: 2, fl: ['Siap', 'Angkat', 'Tendang', 'Kembali'], keys: [
    KR({ aL: [64, 116, 70.9, 126, 64.1, 130.2], aR: [112, 116, 122.4, 122.6, 116.4, 127.9], lL: [76, 140, 69.7, 148, 70.4, 153.7], lR: [100, 140, 98.9, 150.1, 107.3, 154.9], fistL: 1, fistR: 1 }, 1.2),
    KR({ aL: [64, 116, 63.6, 127.8, 55.6, 127.3], aR: [112, 116, 104.8, 126.8, 97.1, 124.8], lL: [76, 140, 65.8, 140.4, 71.1, 147.4], lR: [100, 140, 96.5, 149.6, 104.9, 157], fistL: 1, fistR: 1 }, 1),
    KR({ aL: [64, 116, 55.6, 120.5, 47.6, 120.6], aR: [112, 116, 108.9, 126, 101.1, 124.2], lL: [76, 140, 67.9, 146.2, 62.6, 145.9], lR: [100, 140, 89.8, 140.7, 90.9, 148.6], fistL: 1, fistR: 1, mo: 'open', fx: [CRES(214, 190, 30, 0)] }, 0.8),
    KR({ aL: [64, 116, 60.2, 127.7, 53, 124.4], aR: [112, 116, 104.9, 125.5, 97.1, 123.7], lL: [76, 140, 66.5, 136.3, 62.6, 143.2], lR: [100, 140, 91, 144.9, 94, 152.4], fistL: 1, fistR: 1 }, 1.1) ] },
  def: { n: 'Bertahan', dur: 900, thumb: 0, fl: ['Siap', 'Rendah 1', 'Rendah 2', 'Rendah 3'], keys: [
    KR({ aL: [64, 116, 57, 124, 67, 127], aR: [112, 116, 122, 126, 117, 122], lL: [76, 140, 73, 150, 72, 158], lR: [100, 140, 103, 150, 102, 158], fistL: 1, fistR: 1 }), KR({ aL: [64, 116, 57, 124, 67, 127], aR: [112, 116, 122, 126, 117, 122], lL: [76, 140, 73, 150, 72, 158], lR: [100, 140, 103, 150, 102, 158], fistL: 1, fistR: 1, dy: 3 }), KR({ aL: [64, 116, 57, 124, 67, 127], aR: [112, 116, 122, 126, 117, 122], lL: [76, 140, 73, 150, 72, 158], lR: [100, 140, 103, 150, 102, 158], fistL: 1, fistR: 1, dy: 6 }), KR({ aL: [64, 116, 57, 124, 67, 127], aR: [112, 116, 122, 126, 117, 122], lL: [76, 140, 73, 150, 72, 158], lR: [100, 140, 103, 150, 102, 158], fistL: 1, fistR: 1, dy: 3 })] },
  wave: { n: 'Melambai', dur: 900, thumb: 0, fl: ['Angkat', 'Lambai 1', 'Lambai 2', 'Lambai 3'], keys: [
    K({ aR: [142, 188, 172, 176, 170, 148], hrot: 2, mo: 'open' }),
    K({ aR: [142, 188, 176, 174, 190, 148], hrot: 3, mo: 'open' }),
    K({ aR: [142, 188, 170, 176, 166, 146], hrot: 2, mo: 'open' }),
    K({ aR: [142, 188, 176, 174, 188, 146], hrot: 3, mo: 'open' })] },
  point: { n: 'Menunjuk', dur: 1100, thumb: 1, fl: ['Angkat', 'Tunjuk', 'Tahan', 'Tunjuk'], keys: [
    K({ aL: [98, 188, 84, 212, 112, 216], aR: [142, 188, 170, 196, 192, 196], hrot: 2, fistL: 1 }),
    K({ aL: [98, 188, 84, 212, 112, 216], aR: [142, 188, 180, 186, 226, 178], hrot: 3, dx: 2, mo: 'open', fistL: 1 }),
    K({ aL: [98, 188, 84, 212, 112, 216], aR: [142, 188, 176, 190, 220, 182], hrot: 3, dx: 2, mo: 'open', fistL: 1 }),
    K({ aL: [98, 188, 84, 212, 112, 216], aR: [142, 188, 180, 186, 226, 178], hrot: 3, dx: 2, mo: 'open', fistL: 1 })] },
  explain: { n: 'Menjelaskan', dur: 1500, thumb: 1, fl: ['Buka', 'Gerak 1', 'Tutup', 'Gerak 2'], keys: [
    K({ aL: [98, 188, 72, 206, 70, 226], aR: [142, 188, 168, 206, 172, 224], mo: 'open' }),
    K({ aL: [98, 188, 68, 196, 62, 214], aR: [142, 188, 174, 194, 186, 206], hrot: -2, mo: 'smile' }),
    K({ aL: [98, 188, 80, 210, 78, 228], aR: [142, 188, 160, 210, 164, 228], mo: 'open' }),
    K({ aL: [98, 188, 70, 198, 64, 216], aR: [142, 188, 176, 196, 190, 210], hrot: 2, mo: 'smile' })] },
  thumb: { n: 'Jempol', dur: 1200, thumb: 1, fl: ['Siap', 'Angkat', 'Jempol', 'Tahan'], keys: [
    K({ aR: [142, 188, 156, 212, 150, 226], fistR: 1 }),
    K({ aR: [142, 188, 164, 208, 160, 192], fistR: 1, prop: 'thumb' }),
    K({ aR: [142, 188, 168, 202, 164, 184], fistR: 1, prop: 'thumb', mo: 'smile', hrot: 2, fx: [LINES(184, 170, 28, -50)] }),
    K({ aR: [142, 188, 166, 204, 162, 188], fistR: 1, prop: 'thumb', mo: 'smile' })] },
  cross: { n: 'Tangan Silang', dur: 2200, thumb: 0, fl: ['Silang 1', 'Silang 2', 'Silang 3', 'Silang 4'], keys: [
    K({ aL: [98, 188, 112, 214, 142, 204], aR: [142, 188, 128, 214, 98, 202], fistL: 1, fistR: 1, br: 'angry' }),
    K({ aL: [98, 188, 112, 214, 142, 204], aR: [142, 188, 128, 214, 98, 202], fistL: 1, fistR: 1, br: 'angry', dy: 1.5, hrot: 1 }),
    K({ aL: [98, 188, 112, 214, 142, 204], aR: [142, 188, 128, 214, 98, 202], fistL: 1, fistR: 1, br: 'angry', dy: 3 }),
    K({ aL: [98, 188, 112, 214, 142, 204], aR: [142, 188, 128, 214, 98, 202], fistL: 1, fistR: 1, br: 'angry', dy: 1.5, hrot: -1 })] },
  phone: { n: 'Menelepon', dur: 1600, thumb: 0, fl: ['Angkat', 'Bicara 1', 'Bicara 2', 'Bicara 3'], keys: [
    K({ aR: [142, 188, 164, 190, 156, 150], prop: 'phone', mo: 'open', hrot: -2 }),
    K({ aR: [142, 188, 164, 190, 156, 150], prop: 'phone', mo: 'smile', hrot: 0 }),
    K({ aR: [142, 188, 164, 190, 156, 150], prop: 'phone', mo: 'open', hrot: 2 }),
    K({ aR: [142, 188, 164, 190, 156, 150], prop: 'phone', mo: 'smile', hrot: 0, fx: [LINES(186, 118, 24, -70)] })] },
  clap: { n: 'Tepuk Tangan', dur: 700, thumb: 0, fl: ['Buka', 'Tepuk', 'Buka', 'Tepuk'], keys: [
    K({ aL: [98, 188, 88, 214, 112, 206], aR: [142, 188, 152, 214, 130, 206], mo: 'open', ey: 'happy' }),
    K({ aL: [98, 188, 100, 214, 122, 204], aR: [142, 188, 144, 214, 124, 204], mo: 'open', ey: 'happy', fx: [LINES(150, 192, 26, -40)] }),
    K({ aL: [98, 188, 88, 214, 112, 206], aR: [142, 188, 152, 214, 130, 206], mo: 'open', ey: 'happy' }),
    K({ aL: [98, 188, 100, 214, 122, 204], aR: [142, 188, 144, 214, 124, 204], mo: 'open', ey: 'happy', fx: [LINES(150, 192, 26, -40)] })] },
  coffee: { n: 'Ngopi', dur: 2200, thumb: 2, fl: ['Pegang', 'Angkat', 'Minum', 'Turun'], keys: [
    K({ aL: [98, 188, 104, 214, 112, 224], aR: [142, 188, 160, 212, 150, 214], prop: 'cup', fx: [{ k: 'steam', a: 0 }] }, 1.2),
    K({ aL: [98, 188, 104, 214, 112, 224], aR: [142, 188, 166, 200, 156, 180], prop: 'cup', fx: [{ k: 'steam', a: 2 }] }),
    K({ aL: [98, 188, 104, 214, 112, 224], aR: [142, 188, 160, 176, 152, 150], prop: 'cup', hrot: -5, ey: 'happy', fx: [{ k: 'steam', a: 4 }] }, 1.6),
    K({ aL: [98, 188, 104, 214, 112, 224], aR: [142, 188, 164, 204, 154, 196], prop: 'cup', fx: [{ k: 'steam', a: 6 }] })] },
  sit: { n: 'Duduk', dur: 2400, thumb: 0, fl: ['Duduk 1', 'Duduk 2', 'Duduk 3', 'Duduk 4'], keys: [
    K({ dy: 20, lk: 0, aL: [98, 188, 90, 214, 100, 246], aR: [142, 188, 150, 214, 140, 246], lL: [112, 246, 62, 258, 104, 270], lR: [128, 246, 178, 258, 136, 270], sy: 0.98 }),
    K({ dy: 21.5, lk: 0, aL: [98, 188, 90, 214, 100, 246], aR: [142, 188, 150, 214, 140, 246], lL: [112, 246, 62, 258, 104, 270], lR: [128, 246, 178, 258, 136, 270], sy: 0.98, hrot: 2 }),
    K({ dy: 23, lk: 0, aL: [98, 188, 90, 214, 100, 246], aR: [142, 188, 150, 214, 140, 246], lL: [112, 246, 62, 258, 104, 270], lR: [128, 246, 178, 258, 136, 270], sy: 0.98 }),
    K({ dy: 21.5, lk: 0, aL: [98, 188, 90, 214, 100, 246], aR: [142, 188, 150, 214, 140, 246], lL: [112, 246, 62, 258, 104, 270], lR: [128, 246, 178, 258, 136, 270], sy: 0.98, hrot: -2 })] },
  hit: { n: 'Kena Hit', dur: 760, thumb: 0, fl: ['Kena', 'Terpental', 'Goyah', 'Pulih'], keys: [
    KR({ aL: [64, 118, 70, 130, 82, 127], aR: [112, 116, 126, 110, 118, 106], fistL: 1, fistR: 1, lL: [76, 140, 82, 150, 92, 159], lR: [100, 140, 114, 150, 124, 159], tl: -7, tx: -3, hrot: -13, face: -0.2, ey: 'sleepy', mo: 'o', br: 'sad', fx: [STAR(226, 112, 22)] }, 0.9),
    KR({ aL: [64, 118, 66, 130, 80, 126], aR: [112, 116, 128, 108, 122, 102], fistL: 1, fistR: 1, lL: [76, 140, 84, 150, 96, 159], lR: [100, 140, 116, 150, 128, 159], tl: -10, tx: -4, hrot: -17, face: -0.2, ey: 'sleepy', mo: 'o', br: 'sad', fx: [STAR(230, 100, 14)] }, 1.2),
    KR({ aL: [64, 118, 66, 130, 78, 128], aR: [112, 116, 124, 124, 126, 118], fistL: 1, lL: [76, 140, 80, 150, 90, 159], lR: [100, 140, 110, 150, 118, 159], tl: -5, hrot: -7, mo: 'sad', br: 'sad' }),
    KR({ aL: [64, 118, 60, 128, 62, 135], aR: [112, 116, 118, 126, 120, 134], tl: -2, hrot: -2, br: 'sad' })] },
  back: { n: 'Mundur', dur: 900, thumb: 0, fl: ['Mundur 1', 'Mundur 2', 'Mundur 3', 'Mundur 4'], keys: [
    KR({ aL: [64, 118, 72, 128, 86, 124], aR: [112, 116, 126, 104, 134, 97], fistL: 1, lL: [76, 140, 82, 150, 92, 159], lR: [100, 140, 114, 148, 124, 153], tl: -6, hrot: -10, mo: 'o', br: 'sad', fx: [DUST(34, 234, 0.3)] }),
    KR({ aL: [64, 118, 72, 128, 86, 124], aR: [112, 116, 126, 106, 133, 100], fistL: 1, lL: [76, 140, 80, 150, 88, 159], lR: [100, 140, 106, 150, 106, 158], tl: -6, hrot: -10, mo: 'o', br: 'sad' }),
    KR({ aL: [64, 118, 72, 128, 86, 124], aR: [112, 116, 126, 104, 134, 97], fistL: 1, lL: [76, 140, 86, 148, 96, 154], lR: [100, 140, 106, 150, 112, 158], tl: -6, hrot: -10, mo: 'o', br: 'sad', fx: [DUST(34, 234, 0.3)] }),
    KR({ aL: [64, 118, 72, 128, 86, 124], aR: [112, 116, 126, 106, 133, 100], fistL: 1, lL: [76, 140, 80, 150, 88, 159], lR: [100, 140, 106, 150, 106, 158], tl: -6, hrot: -10, mo: 'o', br: 'sad' })] },
  fall: { n: 'Jatuh', dur: 1100, once: 1, thumb: 3, fl: ['Kena', 'Oleng', 'Jatuh', 'Rebah'], keys: [
    K({ aL: [98, 188, 90, 204, 112, 198], aR: [142, 188, 172, 188, 198, 180], rot: -10, dx: 10, hrot: -14, ey: 'sleepy', mo: 'o', br: 'sad', fx: [STAR(200, 84, 18)] }),
    K({ aL: [98, 188, 84, 170, 72, 150], aR: [142, 188, 170, 176, 184, 156], rot: -28, dx: 40, dy: -8, sc: 0.96, hrot: -12, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad' }),
    K({ aL: [98, 188, 80, 204, 66, 218], aR: [142, 188, 164, 198, 182, 206], lL: [108, 244, 118, 264, 104, 284], lR: [132, 244, 150, 264, 148, 282], rot: -62, dx: 62, dy: -26, sc: 0.9, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad', fx: [LINES(176, 130, 26, -80)] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], lL: [108, 244, 112, 264, 108, 284], lR: [132, 244, 140, 266, 150, 284], rot: -90, dx: 66, dy: -44, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad', fx: [DUST(14, 292, 0.5), DUST(206, 292, 0.5)] })] },
  lie: { n: 'Terbaring', dur: 2600, thumb: 0, fl: ['Napas 1', 'Napas 2', 'Napas 3', 'Napas 4'], keys: [
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -44, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'flat', fx: [{ k: 'zzz', x: 30, y: 168, a: 0 }] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -42.5, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'flat', fx: [{ k: 'zzz', x: 32, y: 158, a: 1 }] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -41, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'flat', fx: [{ k: 'zzz', x: 34, y: 148, a: 2 }] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -42.5, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'flat', fx: [{ k: 'zzz', x: 32, y: 158, a: 3 }] })] },
  ko: { n: 'KO', dur: 1400, thumb: 0, fl: ['KO 1', 'KO 2', 'KO 3', 'KO 4'], keys: [
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -44, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad', fx: [{ k: 'xx', x: 52, y: 132 }, { k: 'swirl', x: 92, y: 112, a: 0 }] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -42, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad', fx: [{ k: 'xx', x: 52, y: 130 }, { k: 'swirl', x: 92, y: 108, a: 1 }] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -44, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad', fx: [{ k: 'xx', x: 52, y: 132 }, { k: 'swirl', x: 92, y: 112, a: 2 }] }),
    K({ aL: [98, 188, 86, 214, 78, 230], aR: [142, 188, 156, 214, 168, 228], rot: -90, dx: 66, dy: -42, sc: 0.84, lk: 0, ey: 'sleepy', mo: 'o', br: 'sad', fx: [{ k: 'xx', x: 52, y: 130 }, { k: 'swirl', x: 92, y: 108, a: 3 }] })] }
};
var ANIM_ORDER = ['idle', 'walk', 'run', 'punch', 'kick', 'upper', 'smash', 'wkick', 'def', 'wave', 'point', 'explain', 'thumb', 'cross', 'phone', 'clap', 'coffee', 'sit', 'hit', 'back', 'fall', 'lie', 'ko'];
var ATLAS_MAP = { atk: 'punch', def: 'def', walk: 'walk', run: 'run' };
var POSE_LABEL = {}; ANIM_ORDER.forEach(function (n) { POSE_LABEL[n] = ANIMS[n].n; });
var POSES = ANIMS; // kompatibilitas

/* Continuous gait: stance travels backwards, swing clears the floor.
   Two-link IK preserves shin/thigh lengths instead of stretching limbs. */
function jointChain(x, y, fx, fy, length, bend) {
  var dx = fx - x, dy = fy - y, d = Math.sqrt(dx * dx + dy * dy);
  d = Math.max(0.001, Math.min(d, length * 1.98));
  var angle = Math.atan2(dy, dx), offset = Math.acos(d / (2 * length));
  return [x, y, x + Math.cos(angle + bend * offset) * length,
    y + Math.sin(angle + bend * offset) * length,
    x + Math.cos(angle) * d, y + Math.sin(angle) * d];
}
function gait(name, u) {
  u = ((u % 1) + 1) % 1;
  var running = name === 'run', stance = running ? 0.38 : 0.62;
  var stride = running ? 34 : 23, lift = running ? 31 : 17;
  var theta = u * Math.PI * 2;
  var bob = running ? -7 + 5 * Math.cos(theta * 2) : -1.5 - 1.5 * Math.sin(theta * 2);
  var P = K({ px: 1, face: 0.85, turn: 0.65, side: 1, lk: 0,
    dy: bob, tl: running ? 8 : 2, hrot: running ? -5 : -1, fistL: 1, fistR: 1 });
  P.gait = 1; P.profile = running ? 1 : 0;
  if (running) P.turn = 1.2;
  ['L', 'R'].forEach(function (side, i) {
    var phase = (u + i * 0.5) % 1, q, footX, footY;
    var hipX = i ? 132 : 108;
    if (phase < stance) {
      q = phase / stance; footX = hipX + stride * (1 - 2 * q); footY = 278 - bob;
    } else {
      q = (phase - stance) / (1 - stance);
      var ease = q * q * (3 - 2 * q);
      footX = hipX + stride * (2 * ease - 1);
      footY = 278 - bob - lift * Math.sin(Math.PI * q);
    }
    P['l' + side] = jointChain(hipX, 232, footX, footY, running ? 33 : 29, -1);
    var swing = Math.cos(theta + i * Math.PI), shoulderX = running ? (i ? 132 : 112) : (i ? 156 : 84);
    var angle = Math.PI / 2 + swing * (running ? 0.65 : 0.45);
    var bend = running ? 1.35 : 0.45;
    var elbowX = shoulderX + Math.cos(angle) * 25;
    var elbowY = 192 + Math.sin(angle) * 25;
    P['a' + side] = [shoulderX, 192, elbowX, elbowY,
      elbowX + Math.cos(angle - bend) * 25, elbowY + Math.sin(angle - bend) * 25];
  });
  return P;
}
/* MOV reference: Untitled-1.mov (72 frames, 24 fps), 12-frame loops.
   Arm/thigh directions cross-checked against the matching source rig;
   shin axes and punch silhouettes manually adapted from decoded MOV frames.
   Discrete poses preserve the source holds without shape tweening. */
var MOV_RUN_DIRECTIONS = [{"armL":[1.4915637281452478,-0.1018906076518343],"thighL":2.28155763262785,"shinRotationL":-0.0,"armR":[2.5702714751836546,0.8499852878930876],"thighR":1.0301727085783754,"shinRotationR":-0.0},{"armL":[1.8116574503581746,0.16242240823884238],"thighL":2.119345834301316,"shinRotationL":0.2888073389449737,"armR":[2.328715193066279,0.5437403114759326],"thighR":1.2199343409336427,"shinRotationR":-0.2928907244810307},{"armL":[2.0869804173955915,0.4267354241295186],"thighL":1.9571340359747822,"shinRotationL":0.5776146778899474,"armR":[1.9798215036976536,0.23749533505877776],"thighR":1.40969597328891,"shinRotationR":-0.5857814489620615},{"armL":[2.3002641120569836,0.6910484400201955],"thighL":1.794922237648248,"shinRotationL":0.8664220168349211,"armR":[1.5664458252989542,-0.06874964135837704],"thighR":1.5994576056441772,"shinRotationR":-0.8786721734430922},{"armL":[2.3002641120569836,0.6910484400201955],"thighL":1.794922237648248,"shinRotationL":0.8664220168349211,"armR":[1.5664458252989542,-0.06874964135837704],"thighR":1.5994576056441772,"shinRotationR":-0.8786721734430922},{"armL":[2.3002641120569836,0.6910484400201955],"thighL":1.794922237648248,"shinRotationL":0.8664220168349211,"armR":[1.5664458252989542,-0.06874964135837704],"thighR":1.5994576056441772,"shinRotationR":-0.8786721734430922},{"armL":[2.3002641120569836,0.6910484400201955],"thighL":1.794922237648248,"shinRotationL":0.8664220168349211,"armR":[1.5664458252989544,-0.06874964135837704],"thighR":1.5994576056441772,"shinRotationR":-0.8786721734430922},{"armL":[2.0869804173955915,0.4267354241295186],"thighL":1.9571340359747822,"shinRotationL":0.5776146778899475,"armR":[1.9798215036976534,0.23749533505877776],"thighR":1.40969597328891,"shinRotationR":-0.5857814489620615},{"armL":[1.8116574503581746,0.16242240823884238],"thighL":2.119345834301316,"shinRotationL":0.2888073389449738,"armR":[2.3287151930662784,0.5437403114759327],"thighR":1.2199343409336427,"shinRotationR":-0.2928907244810308},{"armL":[1.4915637281452478,-0.1018906076518343],"thighL":2.28155763262785,"shinRotationL":-0.0,"armR":[2.5702714751836546,0.8499852878930876],"thighR":1.0301727085783754,"shinRotationR":-0.0},{"armL":[1.4915637281452478,-0.1018906076518343],"thighL":2.28155763262785,"shinRotationL":-0.0,"armR":[2.5702714751836546,0.8499852878930876],"thighR":1.0301727085783754,"shinRotationR":-0.0},{"armL":[1.4915637281452478,-0.1018906076518343],"thighL":2.28155763262785,"shinRotationL":-0.0,"armR":[2.5702714751836546,0.8499852878930876],"thighR":1.0301727085783754,"shinRotationR":-0.0}];
function boneChain(x,y,a,b,L) {
  var ex=x+Math.cos(a)*L,ey=y+Math.sin(a)*L;
  return [x,y,ex,ey,ex+Math.cos(b)*L,ey+Math.sin(b)*L];
}
function moviePose(name,u) {
  var frame=Math.min(11,Math.floor((((u%1)+1)%1)*12+1e-8)), r=Math.PI/180;
  var P=K({px:1,face:.9,turn:1.2,side:1,lk:0,fistL:1,fistR:1});
  P.profile=1;P.gait=1;
  if(name==='run') {
    var d=MOV_RUN_DIRECTIONS[frame];
    // Calf directions read from the visible silhouettes, mirrored to face right.
    var swing=frame<=3?frame/3:frame<=6?1:frame<=9?1-(frame-6)/3:0;
    ['L','R'].forEach(function(side,i){
      P['a'+side]=boneChain(i?132:112,192,d['arm'+side][0],d['arm'+side][1],25);
      var shin=(i?115-65*swing:40+65*swing)*r;
      P['l'+side]=boneChain(i?132:108,232,d['thigh'+side],shin,33);
    });
    P.dy=278-Math.max(P.lL[5],P.lR[5]);P.tl=8;P.hrot=-4;
  } else {
    var reach=[0,.1,0,0,.55,.9,1,1,.2,.1,0,0][frame];
    P.aL=boneChain(112,192,115*r,-65*r,25);
    P.aR=boneChain(132,192,(110-110*reach)*r,(-90+90*reach)*r,30);
    P.lL=boneChain(108,232,110*r,85*r,27);
    P.lR=boneChain(132,232,70*r,90*r,27);
    P.tx=4*reach;P.tl=2+4*reach;P.hrot=-2*reach;
    P.dy=278-Math.max(P.lL[5],P.lR[5]);
    if(frame===6)P.fx=[CRES(205,193,20,0)];
  }
  return P;
}
ANIMS.run.dur=500;ANIMS.punch.dur=500;
ANIMS.punch.keys=[];ANIMS.punch.fl=[];ANIMS.punch.thumb=6;
for(var mf=0;mf<12;mf++){
  var mp=moviePose('punch',mf/12);mp.w=1;ANIMS.punch.keys.push(mp);
  ANIMS.punch.fl.push(['Siap','Jaga','Tarik','Tarik','Dorong','Lurus','Kontak','Tahan','Tarik balik','Pulih','Jaga','Siap'][mf]);
}

['walk', 'run'].forEach(function (name) {
  for (var i = 0; i < 12; i++) {
    var pose = name === 'run' ? moviePose(name,i/12) : gait(name, i / 12); pose.w = 1;
    ANIMS[name].keys.push(pose); ANIMS[name].fl.push('Langkah ' + (i + 1));
  }
});

/* Menang: pose baru (antisipasi, lompat, mendarat, tangan V, fist pump). Menghadap depan. */
(function () {
  /* kepala chibi lebar: kepalan diangkat di samping kepala supaya tidak tertutup */
  var V = { aL: [91, 193, 68, 180, 50, 160], aR: [149, 193, 172, 180, 190, 160] };
  var LEGS = { lL: [108, 232, 103, 255, 97, 278], lR: [132, 232, 137, 255, 143, 278] };
  function W(o, w) { var p = { px: 1, fistL: 1, fistR: 1, ey: 'happy', mo: 'open' }, k; for (k in LEGS) p[k] = LEGS[k]; for (k in o) p[k] = o[k]; return K(p, w); }
  ANIMS.win = { n: 'Menang', dur: 1600, thumb: 3, fl: ['Ancang', 'Lompat', 'Mendarat', 'Tangan V', 'Kepal', 'Tahan'], keys: [
    W({ aL: [91, 193, 84, 212, 96, 224], aR: [149, 193, 156, 212, 144, 224], dy: 6, mo: 'smile' }, 0.8),
    W({ aL: V.aL, aR: V.aR, lk: 0, dy: -16, lL: [108, 232, 98, 251, 106, 270], lR: [132, 232, 142, 251, 134, 270], fx: [STAR(60, 120, 14), STAR(182, 112, 16)] }, 1),
    W({ aL: V.aL, aR: V.aR, dy: 3 }, 0.6),
    W({ aL: V.aL, aR: V.aR, fx: [STAR(56, 110, 14), STAR(184, 104, 16)] }, 1.4),
    W({ aL: V.aL, aR: [149, 193, 172, 196, 192, 182], hrot: 3, fx: [LINES(204, 160, 24, -40)] }, 0.8),
    W({ aL: V.aL, aR: V.aR, hrot: -2 }, 1.2)
  ] };
  ANIM_ORDER.splice(ANIM_ORDER.indexOf('punch') + 1, 0, 'win');
  POSE_LABEL.win = ANIMS.win.n;
})();

/* waktu tiap key: bobot -> fraksi kumulatif */
ANIM_ORDER.forEach(function (n) {
  var a = ANIMS[n], tot = 0, c = 0;
  a.keys.forEach(function (k) { tot += k.w; });
  a.tk = a.keys.map(function (k) { var t = c / tot; c += k.w; return t; });
  a.tot = tot;
});
function smooth(f) { return f * f * (3 - 2 * f); }
function lerp(a, b, f) { return a + (b - a) * f; }
function lerpArr(a, b, f) { return a.map(function (v, i) { return lerp(v, b[i], f); }); }
function mixFx(A, B, f, wrap) {
  var src = f < 0.5 ? A : B, out = [];
  src.forEach(function (e, i) {
    var o = {}, k;
    for (k in e) o[k] = e[k];
    if (A[i] && B[i] && A[i].k === B[i].k) {
      for (k in e) if (typeof e[k] === 'number') {
        var u = A[i][k], v = B[i][k];
        if (k === 'a' && wrap && v < u && e.k === 'dizzy') v += 360;
        o[k] = lerp(u, v, f);
      }
    }
    out.push(o);
  });
  return out;
}
/* sampel pose pada fase u (0..1) */
function sample(name, u) {
  var st = ANIMS[name];
  if (st && st.studio) { /* pose Studio yang disetujui: pergantian pose sesuai durasi, tanpa tween */
    u = ((u % 1) + 1) % 1;
    for (var si = st.keys.length - 1; si > 0; si--) if (u >= st.tk[si] - 1e-9) break;
    return st.keys[si];
  }
  if (name === 'run' || name === 'punch') return moviePose(name,u);
  if (name === 'walk') return gait(name,u);
  var a = ANIMS[name] || ANIMS.idle, n = a.keys.length, i, A, B, f, wrap = false, t0, t1;
  u = a.once ? Math.max(0, Math.min(1, u)) : ((u % 1) + 1) % 1;
  if (a.once) {
    var x = u * (n - 1); i = Math.min(Math.floor(x), n - 2); f = x - i; A = a.keys[i]; B = a.keys[i + 1];
  } else {
    for (i = n - 1; i > 0; i--) if (u >= a.tk[i]) break;
    t0 = a.tk[i]; t1 = i + 1 < n ? a.tk[i + 1] : 1; f = (u - t0) / (t1 - t0);
    A = a.keys[i]; B = a.keys[(i + 1) % n]; wrap = i + 1 >= n;
  }
  f = smooth(f);
  var P = {}, near = f < 0.5 ? A : B;
  ['aL', 'aR', 'lL', 'lR'].forEach(function (q) { P[q] = lerpArr(A[q], B[q], f); });
  ['dx', 'dy', 'rot', 'sc', 'sx', 'sy', 'tx', 'tl', 'hrot', 'hdx', 'face', 'turn'].forEach(function (q) { P[q] = lerp(A[q], B[q], f); });
  ['fistL', 'fistR', 'lk', 'side', 'prop', 'mo', 'ey', 'br', 'nl'].forEach(function (q) { P[q] = near[q]; });
  P.fx = mixFx(A.fx, B.fx, f, wrap);
  return P;
}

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

/* anggota badan dengan outline & sendi; over=[pecahan,warna] = lengan baju/celana pendek dari pangkal */
function limb(a, w, base, over) {
  var pts = [], i;
  for (i = 0; i < a.length; i += 2) pts.push([a[i], a[i + 1]]);
  var d = 'M' + pts.map(function (p) { return f1(p[0]) + ',' + f1(p[1]); }).join(' L');
  var o = '<path d="' + d + '" fill="none" stroke="' + OL + '" stroke-width="' + (w + OW * 1.6) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  o += '<path d="' + d + '" fill="none" stroke="' + base + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  if (over && over[0] > 0) {
    var p0 = pts[0], p1 = pts[1], f = pts.length === 3 ? Math.min(1, over[0] * 2) : over[0];
    var x1 = p0[0], y1 = p0[1], xm = f1(x1 + (p1[0] - x1) * f), ym = f1(y1 + (p1[1] - y1) * f);
    o += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + xm + '" y2="' + ym + '" stroke="' + over[1] + '" stroke-width="' + w + '"/>';
    o += '<circle cx="' + x1 + '" cy="' + y1 + '" r="' + w / 2 + '" fill="' + over[1] + '"/>';
    var dx = p1[0] - x1, dy = p1[1] - y1, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L * w / 2, py = dx / L * w / 2;
    o += '<line x1="' + f1(xm - px) + '" y1="' + f1(ym - py) + '" x2="' + f1(xm + px) + '" y2="' + f1(ym + py) + '" stroke="' + OL + '" stroke-width="2.5"/>';
  }
  return o;
}
function lastSeg(a) { var n = a.length; return [a[n - 4], a[n - 3], a[n - 2], a[n - 1]]; }
/* Sepatu besar untuk SEMUA karakter & pose: bentuk sepatu bertali + kerah yang menutup ujung kaki/celana
   (engsel pergelangan tidak terlihat). Skala bisa diatur per pose di Studio (shoeScale). */
var SHOE_SCALE = 1.55;
var SHOE_SIZE = { m: 0.85, l: 1, xl: 1.2 };
/* Arah ujung sepatu mengikuti hadap karakter: profil/menoleh kanan -> kanan, menoleh kiri -> kiri,
   menghadap depan -> kedua ujung mengarah keluar (kaki jauh/kiri ke kiri, kaki dekat/kanan ke kanan). */
function shoeDirs(P) {
  /* Arah hadap global (pengguna): semua pose menghadap arah yang sama. Pose digambar menghadap kanan,
     pilihan "Menghadap: Kiri" mencerminkan seluruh karakter (termasuk sepatu) di semua pose & thumbnail.
     Saat rebah (Jatuh/Terbaring/KO) arah kanan berputar menjadi ujung sepatu ke atas. */
  return P.nl ? [-1, -1] : [1, 1];   /* ujung sepatu = arah asli pose; flip global membalik keduanya bersama */
}
function bootSvg(x, y, s, k, angle, dir) {
  var ink = '#17191f', color = s.shoeColor || '#24262c', st = s.shoeStyle || 'boot', fill = '" fill="' + color + '" stroke="' + ink + '" stroke-width="2.6"/>';
  k = f1((k === undefined ? SHOE_SCALE : k) * (SHOE_SIZE[s.shoeSize] || 1) * 100) / 100;
  /* semua model punya kerah (elips) yang menutup ujung kaki/celana = engsel tidak terlihat */
  var o = '<ellipse cx="-1" cy="-6" rx="16" ry="12' + fill;
  if (st === 'high') o += '<path d="M-15 -26 Q-1 -30 13 -26 L14 -4 L-16 -4Z' + fill + '<path d="M-15 -19 h28 M-15 -12 h29" stroke="' + shade(color, 0.3) + '" stroke-width="1.6"/>';
  if (st === 'sneaker') {
    o += '<path d="M-15 -10 Q-2 -15 9 -9 L16 -2 Q30 0 28 8 Q10 15 -17 10 L-18 3Z' + fill;
    o += '<path d="M-16 6 Q8 11 27 5 L27 11 Q6 17 -17 12Z" fill="#f4f4f4" stroke="' + ink + '" stroke-width="1.8"/>';
    o += '<path d="M-8 3 Q6 -2 18 2" fill="none" stroke="#f4f4f4" stroke-width="3" stroke-linecap="round"/>';
  } else if (st === 'loafer') {
    o += '<path d="M-14 -8 Q0 -11 10 -6 Q27 -3 27 6 Q10 12 -17 9 L-18 2Z' + fill;
    o += '<path d="M-16 7 Q8 11 26 5 L26 9 Q6 14 -17 11Z" fill="#4a2e1b" stroke="' + ink + '" stroke-width="1.8"/>';
    o += '<path d="M4 -5 q6 3 12 0" fill="none" stroke="' + shade(color, 0.45) + '" stroke-width="1.6"/>';
  } else {
    o += '<path d="M-14 -11 Q-3 -14 8 -9 L14 -3 Q28 -2 28 8 Q10 16 -17 10 L-18 3Z' + fill;
    o += '<path d="M-15 7 Q8 12 25 6 L25 11 Q6 17 -16 12Z" fill="#898d92" stroke="' + ink + '" stroke-width="1.8"/>';
    o += '<path d="M-1 -5 l9 1 M0 -1 l10 1" stroke="' + shade(color, 0.45) + '" stroke-width="1.5"/>';
  }
  dir = dir < 0 ? -1 : 1;
  return '<g data-shoe="' + st + '" data-dir="' + (dir < 0 ? 'left' : 'right') + '" transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1((angle || 0) * dir) + ') scale(' + (dir * k) + ' ' + k + ') translate(0 -3)">' + o + '</g>';
}
function shoe(a, s, dir, k, angle) {
  return bootSvg(a[a.length - 2], a[a.length - 1], s, k, angle, dir);
}
function shoeShape(a, color, side) {
  var g = lastSeg(a), x2 = g[2], y2 = g[3], dx = x2 - g[0], dy = y2 - g[1];
  if (y2 < 268 && Math.abs(dx) + Math.abs(dy) > 8) {
    var ang = Math.atan2(dy, dx) * 180 / Math.PI;
    return '<ellipse cx="' + f1(x2 + dx * 0.12) + '" cy="' + f1(y2 + dy * 0.12) + '" rx="20" ry="13" transform="rotate(' + f1(ang) + ' ' + f1(x2 + dx * 0.12) + ' ' + f1(y2 + dy * 0.12) + ')" fill="' + color + '" ' + ST + '/>';
  }
  if (side) return '<ellipse cx="' + (x2 + 10) + '" cy="' + (y2 + 2) + '" rx="24" ry="13" fill="' + color + '" ' + ST + '/>';
  if (Math.abs(dx) > Math.abs(dy)) return '<ellipse cx="' + (x2 + 8) + '" cy="' + y2 + '" rx="14" ry="19" fill="' + color + '" ' + ST + '/>';
  return '<ellipse cx="' + (x2 + (x2 > 120 ? 4 : -4)) + '" cy="' + (y2 + 2) + '" rx="22" ry="13" fill="' + color + '" ' + ST + '/>';
}
function hand(a, skin, big) {
  var n = a.length;
  return '<circle cx="' + a[n - 2] + '" cy="' + a[n - 1] + '" r="' + (big ? 16 : 14) + '" fill="' + skin + '" ' + ST + '/>';
}

/* ---------- rambut ---------- */
/* Rambut belakang (di belakang kepala/tengkuk). side = kepala hadap samping (3/4 ke kanan): rambut menumpuk di sisi belakang (kiri).
   Digambar paling belakang di grup kepala, jadi ikut gerak/miring kepala, cermin arah hadap, dan tidak menimpa topi. */
function backHairSvg(s, side) {
  var k = s.backHair; if (!k || k === 'none') return '';
  var F = side ? { short: 'M80,68 Q50,90 54,128 Q58,152 82,158 L94,118 Z', medium: 'M78,68 Q44,98 48,152 Q54,182 88,180 L98,118 Z', long: 'M76,68 Q36,108 40,196 Q50,222 88,212 L100,118 Z' }
               : { short: 'M64,108 Q56,146 80,160 L160,160 Q184,146 176,108 Z', medium: 'M60,98 Q48,162 80,184 L160,184 Q192,162 180,98 Z', long: 'M56,94 Q38,192 70,228 Q120,214 170,228 Q202,192 184,94 Z' };
  var d = F[k]; if (!d) return '';
  return '<path data-backhair="' + k + '" d="' + d + '" fill="' + s.hairColor + '" stroke="' + OL + '" stroke-width="' + OW + '" stroke-linejoin="round"/>' +
    '<path d="' + d + '" fill="none" stroke="' + shade(s.hairColor, 0.25) + '" stroke-width="1.5" opacity=".35" transform="translate(' + (side ? 4 : 0) + ' -3) scale(1 .98)"/>';
}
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
  var c = s.shirtColor, t = s.shirt, x0 = t === 'tank' ? 88 : 72, x1 = t === 'tank' ? 152 : 168;
  var d = 'M' + x0 + ',176 Q120,182 ' + x1 + ',176 L' + (x1 + 3) + ',248 Q120,254 ' + (x0 - 3) + ',248 Z';
  var o = '';
  if (t === 'hoodie') o += '<path d="M72,178 Q120,156 168,178 L166,192 Q120,176 74,192 Z" fill="' + shade(c, -0.2) + '" ' + ST + '/>';
  o += '<path d="' + d + '" fill="' + c + '" ' + ST + '/>';
  if (t === 'stripe') {
    o += '<clipPath id="tc' + uid + '"><path d="' + d + '"/></clipPath><g clip-path="url(#tc' + uid + ')">';
    for (var y = 186; y < 250; y += 14) o += '<rect x="60" y="' + y + '" width="120" height="7" fill="' + s.stripeColor + '"/>';
    o += '</g><path d="' + d + '" fill="none" ' + ST + '/>';
  }
  if (t === 'hoodie') {
    o += '<path d="M96,224 L144,224 L152,244 L88,244 Z" fill="' + shade(c, -0.12) + '" ' + ST + '/>';
    o += '<path d="M108,188 L106,208 M132,188 L134,208" stroke="' + shade(c, 0.5) + '" stroke-width="2.5" stroke-linecap="round"/>';
  } else {
    o += '<path d="M106,177 Q120,194 134,177" fill="' + s.skin + '" ' + ST + '/>';
  }
  return o;
}

/* ---------- efek & benda ---------- */
function starSvg(x, y, s, fill) {
  var p = [], i, r, a;
  for (i = 0; i < 16; i++) { r = i % 2 ? s * 0.5 : s; a = (i * 22.5 - 90) * Math.PI / 180; p.push(f1(x + Math.cos(a) * r) + ',' + f1(y + Math.sin(a) * r)); }
  return '<polygon points="' + p.join(' ') + '" fill="' + (fill || '#ffd84a') + '" stroke="' + OL + '" stroke-width="3" stroke-linejoin="round"/>';
}
function fxSvg(e) {
  var o = '', i;
  switch (e.k) {
    case 'star':
      return starSvg(e.x, e.y, e.s) + '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + f1(e.s * 0.28) + '" fill="#fff"/>';
    case 'arc':
      for (i = -1; i <= 1; i++) o += '<path d="M0,' + i * 11 + ' Q' + f1(e.s * 0.5) + ',' + f1(i * 11 - e.s * 0.3) + ' ' + e.s + ',' + i * 11 + '" fill="none" stroke="#7f93d6" stroke-width="4" stroke-linecap="round" opacity=".85"/>';
      return '<g transform="translate(' + e.x + ' ' + e.y + ') rotate(' + e.r + ')">' + o + '</g>';
    case 'dust':
      var g = Math.max(0, Math.min(1, e.a)), r = 5 + g * 9;
      [[0, 0, 1], [-14 - g * 10, 3, 0.75], [12 + g * 8, 4, 0.6]].forEach(function (c) {
        o += '<circle cx="' + f1(e.x + c[0]) + '" cy="' + f1(e.y + c[1] - g * 6) + '" r="' + f1(r * c[2]) + '" fill="#efe6d8" stroke="#a89a86" stroke-width="2.5" opacity="' + f1(1 - g * 0.5) + '"/>';
      });
      return o;
    case 'zzz':
      [[0, 0, 24], [14, -22, 18], [24, -38, 13]].forEach(function (c, j) {
        o += '<text x="' + f1(e.x + c[0]) + '" y="' + f1(e.y + c[1] - Math.sin((e.a + j) * 0.9) * 3) + '" font-family="Arial,sans-serif" font-weight="800" font-size="' + c[2] + '" fill="#8fa5ee" stroke="' + OL + '" stroke-width="1.2" paint-order="stroke">Z</text>';
      });
      return o;
    case 'dizzy':
      for (i = 0; i < 3; i++) {
        var a = (e.a + i * 120) * Math.PI / 180;
        o += starSvg(f1(120 + Math.cos(a) * 62), f1(26 + Math.sin(a) * 11), 9);
      }
      return o;
    case 'cres':
      return '<g transform="translate(' + e.x + ' ' + e.y + ') rotate(' + e.r + ')"><path d="M0,' + f1(-e.s) + ' Q' + f1(e.s * 0.9) + ',0 0,' + e.s + ' Q' + f1(e.s * 0.35) + ',0 0,' + f1(-e.s) + ' Z" fill="#ffc81e" stroke="#e08a00" stroke-width="2.5" stroke-linejoin="round"/></g>';
    case 'lines':
      for (i = -1; i <= 1; i++) o += '<line x1="0" y1="' + i * 10 + '" x2="' + f1(e.s * (i ? 0.7 : 1)) + '" y2="' + i * 10 + '" stroke="#f2b600" stroke-width="4" stroke-linecap="round"/>';
      return '<g transform="translate(' + e.x + ' ' + e.y + ') rotate(' + e.r + ')">' + o + '</g>';
    case 'xx':
      [0, 26].forEach(function (d) { o += '<path d="M' + (e.x + d - 7) + ',' + (e.y - 7) + ' l14,14 M' + (e.x + d + 7) + ',' + (e.y - 7) + ' l-14,14" stroke="' + OL + '" stroke-width="5" stroke-linecap="round"/>'; });
      return o;
    case 'swirl':
      var sw = Math.sin(e.a * 1.3) * 3;
      return '<g transform="translate(' + e.x + ' ' + f1(e.y + sw) + ')"><circle r="17" fill="#fff" ' + ST + '/><path d="M0,0 m-2,0 a4,4 0 1,1 4,4 a8,8 0 1,1 -9,-10 a12,12 0 1,1 16,12" fill="none" stroke="' + OL + '" stroke-width="2.5" stroke-linecap="round"/></g>';
    case 'steam':
      return '';
  }
  return '';
}
function steamSvg(P, e) {
  var x = P.aR[P.aR.length - 2], y = P.aR[P.aR.length - 1] - 26, o = '';
  [-5, 5].forEach(function (d, j) {
    var s = Math.sin(e.a + j * 1.7) * 3;
    o += '<path d="M' + f1(x + d + s) + ',' + y + ' q-6,-8 0,-15 t0,-15" fill="none" stroke="#d6dbe8" stroke-width="3.5" stroke-linecap="round" opacity=".9"/>';
  });
  return o;
}
function propSvg(P) {
  var x = P.aR[P.aR.length - 2], y = P.aR[P.aR.length - 1];
  if (P.prop === 'phone') return '<rect x="' + (x - 7) + '" y="' + (y - 16) + '" width="14" height="30" rx="4" fill="#3b3f4a" ' + ST + '/>';
  if (P.prop === 'thumb') return '<path d="M' + (x - 3) + ',' + (y - 8) + ' L' + (x - 3) + ',' + (y - 24) + ' Q' + (x + 3) + ',' + (y - 28) + ' ' + (x + 6) + ',' + (y - 22) + ' L' + (x + 6) + ',' + (y - 6) + ' Z" fill="' + '#f6caa4' + '" ' + ST + '/>';
  if (P.prop !== 'cup') return '';
  return '<path d="M' + (x + 8) + ',' + (y - 7) + ' q13,2 3,13 q-3,3 -6,2" fill="none" stroke="' + OL + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M' + (x - 10) + ',' + (y - 14) + ' L' + (x + 10) + ',' + (y - 14) + ' L' + (x + 7) + ',' + (y + 8) + ' Q' + x + ',' + (y + 12) + ' ' + (x - 7) + ',' + (y + 8) + ' Z" fill="#fff6e6" ' + ST + '/>' +
    '<path d="M' + (x - 9) + ',' + (y - 12) + ' L' + (x + 9) + ',' + (y - 12)  + '" stroke="#6b3f22" stroke-width="5" stroke-linecap="round"/>' +
    '';
}

/* ---------- render utama ---------- */
var uidN = 0;
function limbsOf(pose) {
  if (typeof pose === 'string') { var a = ANIMS[pose] || ANIMS.idle; return a.keys[a.thumb || 0]; }
  return pose;
}
function upper(P) { return 'translate(' + f1(P.tx || 0) + ' 0) rotate(' + f1(P.tl || 0) + ' 120 238)'; }
function lockLeg(a, dy) { var b = a.slice(); b[b.length - 1] -= dy; if (b.length === 6) b[3] -= dy / 2; return b; }

/* Kang Bewok: hand-authored vector shapes, gradients and garment details. */
function isBewok(s) { return s.hat === 'beanie' && s.beard === 'full' && s.glasses === 'pixel' && s.shirt === 'tee' && s.pants === 'long'; }
function bewokHead(s, uid, profile) {
  var id = 'bewok-' + uid, ink = '#17191f', skin = s.skin;
  var path = function(d,fill,extra) { return '<path d="'+d+'" fill="'+fill+'" stroke="'+ink+'" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" '+(extra||'')+'/>'; };
  var o='<defs><linearGradient id="'+id+'skin" x2=".35" y2="1"><stop stop-color="'+shade(skin,.18)+'"/><stop offset="1" stop-color="'+shade(skin,-.12)+'"/></linearGradient><linearGradient id="'+id+'hat" x2=".7" y2="1"><stop stop-color="'+shade(s.hatColor,.18)+'"/><stop offset=".55" stop-color="'+shade(s.hatColor,.08)+'"/><stop offset="1" stop-color="'+shade(s.hatColor,-.12)+'"/></linearGradient><linearGradient id="'+id+'beard" x2=".2" y2="1"><stop stop-color="'+shade(s.beardColor,.12)+'"/><stop offset="1" stop-color="'+shade(s.beardColor,-.12)+'"/></linearGradient></defs>';
  /* Hadap samping memakai kepala 3/4 berukuran PENUH (lebar & tinggi sama dengan tampak depan, seperti referensi):
     bentuk kepala tetap, hanya wajah (janggut, kumis, kacamata) digeser ke arah hadap. Profil sempit lama = 'flat'. */
  var q = profile && profile !== 'flat';
  o += backHairSvg(s, q);
  if(profile === 'flat') {
    o+=path('M96 66 C123 55 148 69 151 95 L151 110 Q155 117 163 120 Q166 125 154 127 L151 145 Q144 164 120 166 C95 165 79 147 77 120 L79 91Z','url(#'+id+'skin)');
    o+=path('M83 118 Q91 129 112 131 Q127 135 153 127 L151 145 Q148 162 130 170 L120 168 L113 170 L105 165 L99 165 Q80 153 80 134Z','url(#'+id+'beard)');
    o+=path('M87 125 Q105 130 118 136 Q133 131 153 128 L149 138 Q130 146 118 141 Q102 139 91 134Z','#131519');
    o+=path('M87 118 Q75 108 75 120 Q76 132 88 131 Q94 126 87 118Z',skin);
    o+='<path d="M81 121 q7 -3 5 5" fill="none" stroke="'+shade(skin,-.25)+'" stroke-width="2"/>';
    o+=path('M78 100 L137 101 L155 104 L153 123 L132 123 L130 108 L82 107Z','#101216');
    o+='<path d="M137 106 h5 v5 h-5Z M143 111 h5 v5 h-5Z" fill="#dbe5e8"/>';
    o+=path('M70 91 Q72 52 101 49 Q128 42 146 65 Q155 76 153 92Z','url(#'+id+'hat)');
    o+=path('M72 83 Q110 77 151 86 L153 100 Q113 95 73 100 Q65 96 72 83Z','url(#'+id+'hat)');
    for(var i=0;i<10;i++){var x=76+i*7.6;o+='<path d="M'+x+' 86 l-1 10" stroke="#55585e" opacity=".6" stroke-width="1.7"/>';}
    o+='<path d="M82 75 Q91 55 108 55 M113 51 Q124 61 128 78 M137 62 l9 18" fill="none" stroke="#5c5f65" stroke-width="1.8"/>';
    o+=path('M132 77 l9 -9 l5 12Z','#e5e7e9');
    o+='<path d="M101 147 q11 11 23 11 M132 147 l-3 10" fill="none" stroke="#48494a" stroke-width="1.5" opacity=".65"/>';
  } else {
    o+=path('M67 96 Q64 66 92 60 L148 60 Q174 71 173 108 L166 142 Q150 165 120 168 Q87 166 73 142Z','url(#'+id+'skin)');
    /* hadap samping: telinga belakang digambar lebih maju (masuk ke sisi kepala) agar rapi; telinga depan tersembunyi */
    if(q)o+='<g data-ear="maju" transform="translate(12 1)">'+path('M70 108 Q57 101 56 116 Q57 131 71 131 Q75 120 70 108Z',skin)+'<path d="M64 112 q-4 4 0 10" fill="none" stroke="'+shade(skin,-.28)+'" stroke-width="2" stroke-linecap="round"/></g>';
    else o+=path('M70 111 Q59 103 58 116 Q58 129 71 129 M171 112 Q183 106 182 118 Q182 130 170 129',skin);
    if(q)o+='<g data-face="3/4" transform="translate(126 0) scale(.92 1) translate(-120 0)">';
    o+=path('M72 123 Q86 133 102 129 L120 135 L138 129 Q154 133 169 122 L167 145 Q160 162 144 169 L136 168 L127 173 L120 170 L112 173 L103 168 L94 169 Q76 159 73 145Z','url(#'+id+'beard)');
    o+=path('M94 133 Q105 126 120 134 Q135 126 146 133 L153 143 Q137 148 121 141 Q104 149 88 142Z','#121418');
    o+=path('M113 133 Q120 127 126 133 L124 137 L116 137Z',skin);
    o+='<path d="M109 146 Q120 150 133 145" fill="none" stroke="#bd8968" stroke-width="2"/>';
    o+=path('M77 101 h34 v23 H77Z M130 101 h34 v23 h-34Z','#111317');
    o+='<path d="M111 107 h19 M65 107 h12 M164 107 h10" stroke="#14161b" stroke-width="6"/>';
    o+='<path d="M82 105 h6 v6 h-6Z M88 111 h6 v6 h-6Z M135 105 h6 v6 h-6Z M141 111 h6 v6 h-6Z" fill="#d5dcdf"/>';
    if(q)o+='</g>';
    o+=path('M65 88 Q66 51 99 45 Q127 37 151 51 Q174 62 176 88Z','url(#'+id+'hat)');
    o+=path('M66 81 Q120 71 174 82 L177 98 Q122 93 64 99 Q58 91 66 81Z','url(#'+id+'hat)');
    for(var j=0;j<14;j++){var xx=69+j*7.5;o+='<path d="M'+xx+' 84 l-1 11" stroke="#55585f" stroke-width="1.7" opacity=".65"/>';}
    o+='<path d="M76 73 Q84 53 102 50 M105 46 Q101 60 99 77 M128 46 Q140 59 142 77 M153 54 l12 23" fill="none" stroke="#60636a" stroke-width="1.7"/>';
    o+=path('M143 72 l8 -12 l8 14Z','#e6e7ea');
    o+='<path d="M87 147 q5 11 15 13 M102 150 l5 12 M144 148 l-8 14 M151 145 l-4 10" fill="none" stroke="#505154" stroke-width="1.6" opacity=".6"/>';
  }
  return '<g data-design="bewok-vector-v4"'+(profile ? ' data-facing="right"' : '')+'>'+o+'</g>';
}
function bewokPieces(s,uid,E) {
  E=E||{};
  var shirt='', ink='#17191f', sc=s.shirtColor, pc=s.pantsColor;
  function part(a,w,c){return limb(a,w,c,null);}
  function fist(a){var x=a[4],y=a[5];return '<g transform="translate('+x+' '+y+') scale('+(E.handScale===undefined?1:E.handScale)+')"><path d="M-10 -6 Q-11 -13 -3 -13 L7 -11 Q14 -8 12 2 Q10 12 0 12 Q-10 10 -11 3Z" fill="'+s.skin+'" stroke="'+ink+'" stroke-width="3"/><path d="M-6 -5 l5 1 M0 -6 l5 1 M5 0 q-6 -3 -6 3" fill="none" stroke="'+shade(s.skin,-.25)+'" stroke-width="1.4"/></g>';}
  function arm(a){return limb(a,E.armWidth===undefined?22:E.armWidth,s.skin,[.42,sc])+fist(a);}
  /* Sepatu diperbesar (default 1.3x) dan diberi kerah agar ujung celana/sendi pergelangan tertutup. */
  function boot(a,angle,dir){return shoe(a,s,dir===undefined?1:dir,E.shoeScale===undefined?SHOE_SCALE:E.shoeScale,angle);}
  shirt+='<path d="M80 180 Q92 172 103 177 Q120 186 137 177 Q148 173 160 182 L158 239 Q121 251 82 241Z" fill="'+sc+'" stroke="'+ink+'" stroke-width="4"/>';
  shirt+='<path d="M84 209 L85 238 Q121 246 155 237 L157 217 Q146 231 127 234 L99 231Z" fill="'+shade(sc,-.2)+'"/><path d="M102 180 Q120 195 139 180" fill="none" stroke="'+shade(sc,.3)+'" stroke-width="3"/>';
  shirt+='<path d="M87 238 Q120 245 155 237" fill="none" stroke="'+ink+'" stroke-width="3"/><path d="M131 204 l4 -7 l4 7Z M139 204 l4 -9 l5 9Z M150 204 l4 -6 l4 6Z" fill="#e9edf3"/>';
  return {arm:arm,boot:boot,shirt:shirt};
}
function bewokBody(s,P,uid) {
  var R=bewokPieces(s,uid,{}),l=P.lL,r=P.lR;
  if(P.lk!==0&&P.dy){l=lockLeg(l,P.dy);r=lockLeg(r,P.dy);}
  var o='<g data-layer="far-arm" transform="'+upper(P)+'">'+R.arm(P.aL)+'</g>';
  var sd=shoeDirs(P);
  o+='<g data-layer="legs">'+limb(l,29,shade(s.pantsColor,-.12),null)+R.boot(l,0,sd[0])+limb(r,30,s.pantsColor,null)+R.boot(r,0,sd[1])+'</g>';
  o+='<g transform="'+upper(P)+'"><g transform="translate(120 '+BODY_Y0+') scale('+f1(1-.3*(P.turn||0))+' '+BODY_K+') translate(-120 -176)">'+R.shirt+'</g>'+R.arm(P.aR)+'</g>';
  return o;
}

function body(s, P, uid) {
  if (isBewok(s)) return bewokBody(s,P,uid);
  var o = '', skin = s.skin, shirtArm;
  var legW = 31, armW = 24;   /* kaki ramping seperti Kang Bewok supaya sepatu besar menutup ujungnya dengan rapi */
  var legBase = s.pants === 'shorts' ? skin : s.pantsColor;
  var legOver = s.pants === 'shorts' ? [0.6, s.pantsColor] : null;
  if (s.shirt === 'hoodie') shirtArm = [s.shirtColor, null];
  else if (s.shirt === 'tank') shirtArm = [skin, null];
  else shirtArm = [skin, [0.4, s.shirtColor]];
  var lL = P.lL, lR = P.lR;
  if (P.lk !== 0 && P.dy) { lL = lockLeg(lL, P.dy); lR = lockLeg(lR, P.dy); }

  var armL = limb(P.aL, armW, shirtArm[0], shirtArm[1]) + hand(P.aL, skin, P.fistL);
  var armR = limb(P.aR, armW, shirtArm[0], shirtArm[1]) + hand(P.aR, skin, P.fistR);
  if (P.gait) o += '<g data-layer="far-arm" transform="' + upper(P) + '">' + armL + '</g>';
  var farBase = s.pants === 'shorts' ? shade(skin, -0.08) : shade(s.pantsColor, -0.12), farOver = legOver ? [legOver[0], shade(s.pantsColor, -0.12)] : null;
  var sd = shoeDirs(P);
  o += '<g data-layer="legs">' + limb(lL, legW - 1, farBase, farOver) + shoe(lL, s, sd[0]);
  o += limb(lR, legW, legBase, legOver) + shoe(lR, s, sd[1]) + '</g>';
  o += '<g transform="' + upper(P) + '"><g transform="translate(120 ' + BODY_Y0 + ') scale(' + f1(1 - 0.3 * (P.turn || 0)) + ' ' + BODY_K + ') translate(-120 -176)">' + torsoSvg(s, uid) + '</g></g>';
  o += '<g transform="' + upper(P) + '">' + (P.gait ? '' : armL) + armR + '</g>';
  return o;
}
/* Explicit right profile: one visible eye, nose pointing right, ear behind face. */
function headProfile(s, uid) {
  /* kepala hadap samping = ukuran penuh seperti tampak depan (referensi MOV/SWF: kepala 3/4, tidak gepeng) */
  if (isBewok(s)) return bewokHead(s,uid,true);
  return head(s, uid, 0.8);
}
function headProfileFlat(s, uid) {   /* profil sempit lama, tidak dipakai lagi */
  if (isBewok(s)) return bewokHead(s,uid,'flat');
  var compressed = function (v) { return '<g transform="translate(110 0) scale(.82 1) translate(-120 0)">' + v + '</g>'; };
  var o = compressed(hairBack(s));
  o += '<path data-facing="right" d="M105,48 C144,46 160,67 160,95 L172,113 Q174,117 160,120 L159,138 Q155,165 123,170 C90,174 65,146 65,108 C65,72 79,49 105,48Z" fill="' + s.skin + '" ' + ST + '/>';
  if (s.beard === 'full' || s.beard === 'stubble' || s.beard === 'goatee') {
    o += '<path d="M87,120 Q100,139 126,132 L161,126 L159,144 Q146,173 120,171 Q92,165 87,139Z" fill="' + s.beardColor + '" ' + ST + '/>';
  }
  o += '<clipPath id="profile-eye-' + uid + '"><rect x="128" y="78" width="38" height="60"/></clipPath><g clip-path="url(#profile-eye-' + uid + ')">' + eyesSvg(s,110) + browsSvg(s,110) + '</g>';
  o += '<g transform="translate(36 0) translate(120 144) scale(.45 .7) translate(-120 -144)">' + mouthSvg(s,144) + '</g>';
  o += compressed(hairFront(s));
  o += '<circle cx="91" cy="113" r="10" fill="' + s.skin + '" ' + ST + '/><path d="M88,109 Q98,108 94,117" fill="none" stroke="' + shade(s.skin,-.3) + '" stroke-width="2"/>';
  o += compressed(hatSvg(s));
  if (s.glasses !== 'none') {
    var round = s.glasses === 'round';
    o += '<path d="M95,105 L134,104" stroke="' + s.glassColor + '" stroke-width="5"/>';
    o += '<rect x="133" y="97" width="28" height="24" rx="' + (round ? 12 : 3) + '" fill="' + (s.glasses === 'pixel' ? s.glassColor : 'none') + '" stroke="' + s.glassColor + '" stroke-width="4"/>';
    if (s.glasses === 'pixel') o += '<path d="M139,102 h5 v5 h-5Z" fill="#fff"/>';
  }
  return o;
}
function head(s, uid, face) {
  if (isBewok(s)) return bewokHead(s,uid,false);
  var H = HEAD[s.headShape] || HEAD.round, ey = H.ey, my = H.my, mc = my + 6;
  var sx = (H.hw / 70).toFixed(3), skin = s.skin;
  var wrap = function (c) { return c ? '<g transform="translate(120 0) scale(' + sx + ' 1) translate(-120 0)">' + c + '</g>' : ''; };
  var side = (face || 0) >= 0.5;
  var o = backHairSvg(s, side) + wrap(hairBack(s));   /* hadap samping (3/4): satu telinga, digambar lebih maju di sisi kepala */
  if (!side) {
    o += '<circle cx="' + H.ear + '" cy="' + (ey + 2) + '" r="10" fill="' + skin + '" ' + ST + '/>';
    o += '<circle cx="' + (240 - H.ear) + '" cy="' + (ey + 2) + '" r="10" fill="' + skin + '" ' + ST + '/>';
  }
  o += H.el('fill="' + skin + '" ' + ST);
  if (side) o += '<g data-ear="maju"><ellipse cx="' + (H.ear + 13) + '" cy="' + (ey + 3) + '" rx="9" ry="11" fill="' + skin + '" ' + ST + '/><path d="M' + (H.ear + 11) + ',' + (ey - 2) + ' q-4 5 0 10" fill="none" stroke="' + shade(skin, -0.3) + '" stroke-width="2" stroke-linecap="round"/></g>';
  if (s.blush === 'on') o += '<ellipse cx="80" cy="' + (ey + 18) + '" rx="10" ry="6" fill="#ff7a8a" opacity=".5"/><ellipse cx="160" cy="' + (ey + 18) + '" rx="10" ry="6" fill="#ff7a8a" opacity=".5"/>';
  var bd = beardSvg(s, my, mc);
  if (bd) o += '<clipPath id="hc' + uid + '">' + H.el('') + '</clipPath><g clip-path="url(#hc' + uid + ')">' + bd + '</g>';
  o += H.el('fill="none" ' + ST);
  o += '<path d="M117,' + (ey + 17) + ' Q120,' + (ey + 22) + ' 124,' + (ey + 17) + '" fill="none" stroke="' + shade(skin, -0.35) + '" stroke-width="2.5" stroke-linecap="round"/>';
  var FT = function (c) { return face ? '<g transform="translate(' + f1(face * 24) + ' 0) translate(120 0) scale(' + f1(1 - 0.16 * Math.abs(face)) + ' 1) translate(-120 0)">' + c + '</g>' : c; };
  o += FT(eyesSvg(s, ey) + mouthSvg(s, mc));
  o += wrap(hairFront(s));
  o += FT(browsSvg(s, ey));
  o += wrap(hatSvg(s));
  o += FT(glassesSvg(s, ey));
  return o;
}
/* inner: isi tanpa tag <svg> */
/* proporsi "chibi gempal" seperti referensi: kepala turun, badan dipendekkan */
var HEAD_DROP = 23, BODY_Y0 = 183, BODY_K = 0.72;
function my(y) { return y <= 244 ? BODY_Y0 + (y - 176) * BODY_K : BODY_Y0 + 68 * BODY_K + (y - 244) * 0.95; }
function mapArr(a) { return a.map(function (v, i) { return i % 2 ? f1(my(v)) : v; }); }
function inner(s, pose, flip) {
  var uid = 'u' + (++uidN), P0 = limbsOf(pose), fx = P0.fx || [], P = {}, k;
  for (k in P0) P[k] = P0[k];
  var s2 = s;
  if (P.mo || P.ey || P.br) { s2 = {}; for (k in s) s2[k] = s[k]; if (P.mo) s2.mouth = P.mo; if (P.ey) s2.eyeStyle = P.ey; if (P.br && s.brows !== 'none') s2.brows = P.br; }
  var tr = 'translate(' + f1(P.dx || 0) + ' ' + f1(P.dy || 0) + ')';
  if (P.rot || (P.sc && P.sc !== 1) || (P.sx && P.sx !== 1) || (P.sy && P.sy !== 1)) tr += ' translate(120 286) rotate(' + f1(P.rot || 0) + ') scale(' + f1((P.sc || 1) * (P.sx || 1)) + ' ' + f1((P.sc || 1) * (P.sy || 1)) + ') translate(-120 -286)';
  var hd = '<g transform="' + upper(P) + '"><g transform="translate(' + f1(P.hdx || 0) + ' ' + HEAD_DROP + ') rotate(' + f1(P.hrot || 0) + ' 120 172)">' + (P.profile ? headProfile(s2, uid) : head(s2, uid, P.face)) + '</g></g>';
  var o = '<g transform="' + tr + '">' + body(s2, P, uid) + propSvg(P) + hd;
  fx.forEach(function (e) { if (e.k === 'steam') o += steamSvg(P, e); else if (e.k === 'dizzy') o += fxSvg(e); });
  o += '</g>';
  fx.forEach(function (e) { if (e.k !== 'steam' && e.k !== 'dizzy') o += fxSvg(e); });
  if (flip) o = '<g transform="translate(240 0) scale(-1 1)">' + o + '</g>';
  return o;
}
function svgDoc(s, pose, opt) {
  opt = opt || {};
  var vb = opt.viewBox || '0 -8 240 320';
  var size = opt.w ? ' width="' + opt.w + '" height="' + opt.h + '"' : '';
  /* Arah hadap global: opt.flip / s.flip = karakter menghadap KIRI. Pose referensi (nl) aslinya menghadap kiri,
     pose lain (jalan, lari, pukul, studio...) menghadap kanan, jadi dicerminkan seperlunya agar semuanya searah. */
  var wantLeft = opt.flip !== undefined ? !!opt.flip : s.flip === 'left';
  var lp = limbsOf(pose);
  var flip = wantLeft !== !!(lp && lp.nl);
  if (lp && lp.editor) return editorSvg(s, lp, { w: opt.w, h: opt.h, viewBox: vb, flip: flip, fx: true });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '"' + size + '>' + inner(s, pose, flip) + '</svg>';
}


/* Manual editor renderer: explicit coordinates and order, no animation retargeting. */
function editorSvg(s,P,opt) {
  opt=opt||{};var uid='edit'+(++uidN), E=P.editor||{}, ink='#17191f';
  function val(k,d){return typeof E[k]==='number'?E[k]:d;}
  var refined=isBewok(s),R=refined?bewokPieces(s,uid,E):null;
  function arm(a){if(refined)return R.arm(a);var x=a[4],y=a[5],sc=val('handScale',1),hood=s.shirt==='hoodie',tank=s.shirt==='tank';return limb(a,val('armWidth',24),hood?s.shirtColor:s.skin,hood||tank?null:[.4,s.shirtColor])+'<g transform="translate('+x+' '+y+') scale('+sc+') translate('+(-x)+' '+(-y)+')">'+hand(a,s.skin,1)+'</g>';}
  function leg(a,far){var angle=val(far?'shoeL':'shoeR',0),w=val('legWidth',refined?29:31)+(refined&&!far?1:0),c=refined&&far?shade(s.pantsColor,-.12):s.pantsColor;var garment=s.pants==='shorts'?[.6,s.pantsColor]:null;var dir=1;return limb(a,w,s.pants==='shorts'?s.skin:c,garment)+(refined?R.boot(a,angle,dir):shoe(a,s,dir,val('shoeScale',SHOE_SCALE),angle));}
  var hs=val('headScale',1),hx=val('headX',0),hy=val('headY',0);
  var parts={farArm:arm(P.aL),nearArm:arm(P.aR),farLeg:leg(P.lL,true),nearLeg:leg(P.lR,false),
    torso:'<g transform="translate('+val('bodyX',0)+' '+val('bodyY',0)+') translate(120 183) scale('+val('bodyWidth',1)+' '+val('bodyHeight',.72)+') translate(-120 -176)">'+(refined?R.shirt:torsoSvg(s,uid))+'</g>',
    head:'<g transform="translate('+hx+' '+(23+hy)+') translate(120 172) rotate('+val('headAngle',0)+') scale('+hs+') translate(-120 -172)">'+(E.profile===false?head(s,uid,0):headProfile(s,uid))+'</g>'};
  var order=E.layers||['farArm','farLeg','nearLeg','torso','nearArm','head'];
  var content=order.map(function(k){return '<g data-part="'+k+'">'+parts[k]+'</g>';}).join('');
  if(opt.flip)content='<g transform="translate(240 0) scale(-1 1)">'+content+'</g>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(opt.viewBox||'0 -8 240 320')+'"'+(opt.w?' width="'+opt.w+'" height="'+opt.h+'"':'')+'>'+content+'</svg>';
}

/* Pose Studio yang di-approve: menggantikan gerakan tujuan di Chibi Maker tanpa mengubah kustomisasi.
   applied = { target: { at, frames:[{name,duration,pose}], prev } }. Gerakan bawaan disimpan agar bisa dikembalikan. */
var STUDIO_ORIG = {};
function installStudio(applied) {
  var used = [];
  Object.keys(STUDIO_ORIG).forEach(function (n) { if (!applied || !applied[n]) { ANIMS[n] = STUDIO_ORIG[n]; delete STUDIO_ORIG[n]; } });
  if (!applied || typeof applied !== 'object') return used;
  Object.keys(applied).forEach(function (n) {
    var e = applied[n], base = STUDIO_ORIG[n] || ANIMS[n];
    if (!base || !e || !Array.isArray(e.frames) || !e.frames.length) return;
    var keys = [], fl = [], tot = 0, c = 0;
    e.frames.forEach(function (f) {
      var p = f && f.pose;
      if (!p || !p.editor || !['aL', 'aR', 'lL', 'lR'].every(function (q) { return Array.isArray(p[q]) && p[q].length === 6 && p[q].every(isFinite); })) return;
      var d = Math.max(20, Math.min(5000, +f.duration || 100)), k = {};
      for (var q in p) k[q] = p[q];
      k.w = d; keys.push(k); fl.push(String(f.name || 'Pose').slice(0, 40)); tot += d;
    });
    if (!keys.length) return;
    if (!STUDIO_ORIG[n]) STUDIO_ORIG[n] = ANIMS[n];
    ANIMS[n] = { n: base.n, dur: tot, studio: 1, at: e.at || '', thumb: 0, fl: fl, keys: keys, tot: tot,
      tk: keys.map(function (k) { var t = c / tot; c += k.w; return t; }) };
    used.push(base.n);
  });
  return used;
}
/* ---------- state ---------- */
var state = {};
(function init() {
  var k; for (k in DEFAULT) state[k] = DEFAULT[k];
  try {
    var saved = JSON.parse(localStorage.getItem('chibimaker.v1') || 'null');
    if (saved) for (k in DEFAULT) if (typeof saved[k] === typeof DEFAULT[k]) state[k] = saved[k];
    /* versi arah hadap 2: default semua menghadap kiri (permintaan pengguna); simpanan lama 'right' ikut dipindah */
    if (saved && saved.faceV !== 2) { state.flip = 'left'; state.faceV = 2; localStorage.setItem('chibimaker.v1', JSON.stringify(state)); }
  } catch (e) {}
  /* mode render (dipakai bot Telegram): index.html#r=<json URL-encoded> menampilkan hanya karakter itu */
  var m = /^#r=(.+)$/.exec(location.hash);
  if (m) {
    try {
      var o = JSON.parse(decodeURIComponent(m[1]));
      for (k in DEFAULT) if (typeof o[k] === typeof DEFAULT[k]) state[k] = o[k];
      document.documentElement.className = 'render-only'; if (typeof o.pose === 'string') state.pose = o.pose;
    } catch (e) {}
  }
})();
function save() { try { localStorage.setItem('chibimaker.v1', JSON.stringify(state)); } catch (e) {} }

var stage = $('#stage'), thumbs = $('#poseThumbs'), tabsEl = $('#tabs'), ctr = $('#controls'), exPane = $('#exportPane');
var curTab = 0, EXPORT_TAB = FIELDS.length;
if (!ANIMS[state.pose]) state.pose = 'idle';
/* index.html#pose=walk : dibuka dari Studio Pose "Lihat di Chibi Maker" -> langsung pilih & putar gerakan itu */
var hashPose = /^#pose=([a-z]+)(?:&.*)?$/.exec(location.hash);
if (hashPose && ANIMS[hashPose[1]]) state.pose = hashPose[1];

/* ---------- pemutar animasi ---------- */
var renderOnly = document.documentElement.className === 'render-only';
var playing = location.hash !== '#pose-editor' && !renderOnly && (!!hashPose || !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
var spd = 1, tAnim = 0, PAUSE_END = 700;
var btnPlay = $('#btnPlay'), scrub = $('#scrub'), lblFrame = $('#lblFrame');
function cycleMs() { var a = ANIMS[state.pose]; return a.dur + (a.once ? PAUSE_END : 0); }
function phase() { var a = ANIMS[state.pose]; var m = ((tAnim % cycleMs()) + cycleMs()) % cycleMs(); return Math.min(1, m / a.dur); }
function renderStage() {
  stage.innerHTML = svgDoc(state, renderOnly ? state.pose : sample(state.pose, phase()));
  if (scrub) scrub.value = Math.round(phase() * 1000);
  if (!renderOnly) groundOverlay();
}

/* ---------- garis tanah: hijau = sepatu menapak, oranye = melayang. Hanya tampilan, tidak ikut ekspor. ---------- */
var GROUND_KEY = 'chibimaker.ground', GROUND_TOL = 3, groundCache = {};
var groundOn = (function () { try { return localStorage.getItem(GROUND_KEY) !== 'off'; } catch (e) { return true; } })();
/* titik terbawah tiap sepatu (unit viewBox) pada SVG yang sudah ada di halaman */
function shoeBottoms(svg) {
  var r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal, out = [];
  if (!r.height) return out;
  svg.querySelectorAll('[data-shoe]').forEach(function (g) { var b = g.getBoundingClientRect(); out.push(vb.y + (b.bottom - r.top) * vb.height / r.height); });
  return out;
}
/* tanah tiap gerakan = titik sepatu terendah sepanjang gerakan itu (dikalibrasi sekali, disimpan) */
function groundY(name) {
  var a = ANIMS[name], key = [name, a.studio ? a.at : '', state.shoeStyle, state.shoeSize, state.pants].join('|');
  if (groundCache[key] !== undefined) return groundCache[key];
  var box = document.createElement('div'), y = -Infinity, i;
  box.style.cssText = 'position:absolute;left:-10000px;top:0;width:240px;height:320px;visibility:hidden';
  document.body.appendChild(box);
  for (i = 0; i < 24; i++) {
    box.innerHTML = svgDoc(state, sample(name, a.once ? i / 23 : i / 24));
    var sv = box.querySelector('svg'); sv.style.width = '240px'; sv.style.height = '320px';
    shoeBottoms(sv).forEach(function (b) { if (b > y) y = b; });
  }
  box.remove();
  if (!isFinite(y)) return 298;   /* halaman belum ter-layout: jangan simpan kalibrasi */
  return (groundCache[key] = y);
}
function groundOverlay() {
  var svg = stage.querySelector('svg'), info = $('#groundInfo');
  if (info) info.hidden = !groundOn;
  if (!svg || !groundOn) return;
  var g = groundY(state.pose), feet = shoeBottoms(svg), down = feet.filter(function (b) { return b >= g - GROUND_TOL; }).length;
  var col = down ? '#3ccf7c' : '#ff8c2b', ns = 'http://www.w3.org/2000/svg', line = document.createElementNS(ns, 'line');
  line.setAttribute('x1', '-40'); line.setAttribute('x2', '280'); line.setAttribute('y1', f1(g)); line.setAttribute('y2', f1(g));
  line.setAttribute('stroke', col); line.setAttribute('stroke-width', '3'); line.setAttribute('stroke-linecap', 'round'); line.setAttribute('opacity', '.9');
  svg.insertBefore(line, svg.firstChild);
  if (info) info.innerHTML = '<span class="gdot" style="background:' + col + '"></span>' + (down === 2 ? 'Menapak · 2 kaki' : down === 1 ? 'Menapak · 1 kaki' : 'Melayang · tidak menyentuh tanah') +
    '<span class="glegend"><span class="gdot" style="background:#3ccf7c"></span>menapak <span class="gdot" style="background:#ff8c2b"></span>melayang</span>';
}
(function () {
  var b = $('#btnGround'); if (!b) return;
  function show() { b.className = 'chip sm' + (groundOn ? ' on' : ''); b.setAttribute('aria-pressed', groundOn ? 'true' : 'false'); }
  b.onclick = function () { groundOn = !groundOn; try { localStorage.setItem(GROUND_KEY, groundOn ? 'on' : 'off'); } catch (e) {} show(); renderStage(); };
  show();
})();
function setPlaying(v) { playing = v; btnPlay.textContent = v ? '⏸ Jeda' : '▶ Putar'; btnPlay.setAttribute('aria-pressed', v ? 'true' : 'false'); }
function startLoop() {
  if (renderOnly || location.hash === '#pose-editor') return;
  var last = 0, lastR = 0;
  function tick(ts) {
    if (!last) last = ts;
    var dt = Math.min(100, ts - last); last = ts;
    if (playing) { tAnim += dt * spd; if (ts - lastR >= 15) { lastR = ts; renderStage(); } }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
btnPlay.onclick = function () { setPlaying(!playing); };
scrub.oninput = function () { setPlaying(false); tAnim = (scrub.value / 1000) * ANIMS[state.pose].dur; renderStage(); };
(function () {
  var host = $('#spdChips');
  function build() {
    chipRow2(host, [[0.5, '0.5×'], [1, '1×'], [2, '2×']], function (v) { return v === spd; }, function (v) { spd = v; });
  }
  function chipRow2(h, items, isOn, pick) {
    h.innerHTML = '';
    items.forEach(function (it) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip sm' + (isOn(it[0]) ? ' on' : ''); b.textContent = it[1];
      b.onclick = function () { pick(it[0]); build(); }; h.appendChild(b);
    });
  }
  build();
})();
setPlaying(playing);

function draw() {
  renderStage();
  thumbs.innerHTML = '';
  ANIM_ORDER.forEach(function (p) {
    var b = document.createElement('button');
    b.type = 'button'; b.title = POSE_LABEL[p]; b.className = p === state.pose ? 'on' : '';
    if (ANIMS[p].studio) b.title += ' (pose Studio disetujui)';
    b.innerHTML = svgDoc(state, p) + '<span>' + (ANIMS[p].studio ? '★ ' : '') + POSE_LABEL[p] + '</span>';
    b.onclick = function () { state.pose = p; tAnim = 0; save(); draw(); };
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
var scale = 2, fpsCs = 6, sel = {};
sel[state.pose] = true;
function chipRow(host, items, isOn, onPick) {
  host.innerHTML = '';
  items.forEach(function (it) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (isOn(it[0]) ? ' on' : ''); b.textContent = it[1];
    b.onclick = function () { onPick(it[0]); chipRow(host, items, isOn, onPick); };
    host.appendChild(b);
  });
}
(function buildExportUi() {
  chipRow($('#scaleChips'), [[1, '1× (240×320)'], [2, '2× (480×640)'], [4, '4× (960×1280)']], function (v) { return v === scale; }, function (v) { scale = v; });
  chipRow($('#fpsChips'), [[10, '10 fps'], [6, '17 fps'], [4, '25 fps']], function (v) { return v === fpsCs; }, function (v) { fpsCs = v; });
  var host = $('#poseSel');
  function rebuild() {
    chipRow(host, ANIM_ORDER.map(function (n) { return [n, ANIMS[n].n]; }), function (v) { return !!sel[v]; }, function (v) { sel[v] = !sel[v]; });
  }
  rebuild();
  $('#selAll').onclick = function () { ANIM_ORDER.forEach(function (n) { sel[n] = true; }); rebuild(); };
  $('#selNone').onclick = function () { sel = {}; rebuild(); };
  $('#selCur').onclick = function () { sel = {}; sel[state.pose] = true; rebuild(); };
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
function shownPose() { return playing ? limbsOf(state.pose) : sample(state.pose, phase()); }
function frameCanvas(pose, w, h, opt) {
  return svgToImage(svgDoc(state, pose, { w: w, h: h, viewBox: opt && opt.viewBox, flip: opt && opt.flip })).then(function (im) {
    var c = document.createElement('canvas'); c.width = w; c.height = h; bgFill(c, w, h);
    c.getContext('2d').drawImage(im, 0, 0, w, h);
    return c;
  });
}

/* daftar frame untuk animasi: fase merata sesuai fps */
function frameList(name, cs) {
  var a = ANIMS[name], n = Math.max(4, Math.round(a.dur / (cs * 10))), L = [], i;
  if (a.once) {
    for (i = 0; i < n; i++) L.push({ p: sample(name, i / (n - 1)), d: cs });
    L[n - 1].d = Math.max(cs, Math.round(500 / 10)); // tahan di akhir
  } else {
    for (i = 0; i < n; i++) L.push({ p: sample(name, i / n), d: cs });
  }
  return L;
}
function renderFrames(name, cs) {
  var L = frameList(name, cs), w = 240 * scale, h = 320 * scale;
  return Promise.all(L.map(function (f) { return frameCanvas(f.p, w, h); })).then(function (cv) {
    return { cv: cv, L: L, w: w, h: h };
  });
}

/* --- GIF89a --- */
function medianCut(hist, nCol) {
  var bins = [], k;
  for (k = 0; k < hist.n.length; k++) if (hist.n[k]) bins.push(k);
  var boxes = [bins];
  function range(b) {
    var mn = [255, 255, 255], mx = [0, 0, 0];
    b.forEach(function (k) { var c = [(k >> 10) & 31, (k >> 5) & 31, k & 31]; for (var i = 0; i < 3; i++) { if (c[i] < mn[i]) mn[i] = c[i]; if (c[i] > mx[i]) mx[i] = c[i]; } });
    return [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
  }
  while (boxes.length < nCol) {
    var bi = -1, best = 0, bi2 = 0;
    boxes.forEach(function (b, i) { if (b.length > 1) { var r = range(b), m = Math.max(r[0], r[1], r[2]) * Math.sqrt(b.length); if (m > best) { best = m; bi = i; bi2 = r.indexOf(Math.max(r[0], r[1], r[2])); } } });
    if (bi < 0) break;
    var b = boxes[bi], sh = [10, 5, 0][bi2];
    b.sort(function (x, y) { return ((x >> sh) & 31) - ((y >> sh) & 31); });
    var tot = 0; b.forEach(function (k) { tot += hist.n[k]; });
    var acc = 0, cut = 1;
    for (var j = 0; j < b.length - 1; j++) { acc += hist.n[b[j]]; if (acc >= tot / 2) { cut = j + 1; break; } cut = j + 1; }
    boxes.splice(bi, 1, b.slice(0, cut), b.slice(cut));
  }
  return boxes.map(function (b) {
    var n = 0, r = 0, g = 0, bl = 0;
    b.forEach(function (k) { n += hist.n[k]; r += hist.r[k]; g += hist.g[k]; bl += hist.b[k]; });
    return [Math.round(r / n), Math.round(g / n), Math.round(bl / n)];
  });
}
function lzw(idx, minCode) {
  var out = [], clear = 1 << minCode, eoi = clear + 1, next = eoi + 1, size = minCode + 1, dict = new Map(), cur = 0, nb = 0, buf = [];
  function put(code) {
    cur |= code << nb; nb += size;
    while (nb >= 8) { buf.push(cur & 255); cur >>>= 8; nb -= 8; }
  }
  put(clear);
  var pre = idx[0], i, k, key, v;
  for (i = 1; i < idx.length; i++) {
    k = idx[i]; key = pre * 256 + k; v = dict.get(key);
    if (v !== undefined) { pre = v; continue; }
    put(pre);
    if (next < 4096) { dict.set(key, next++); if (next > (1 << size) && size < 12) size++; }
    else { put(clear); dict.clear(); next = eoi + 1; size = minCode + 1; }
    pre = k;
  }
  put(pre); put(eoi);
  if (nb > 0) buf.push(cur & 255);
  return buf;
}
function encodeGif(cv, L, w, h, transparent) {
  var hist = { n: new Uint32Array(32768), r: new Float64Array(32768), g: new Float64Array(32768), b: new Float64Array(32768) };
  var datas = cv.map(function (c) { return c.getContext('2d').getImageData(0, 0, w, h).data; });
  datas.forEach(function (d) {
    for (var p = 0; p < d.length; p += 12) {
      if (transparent && d[p + 3] < 128) continue;
      var k = ((d[p] >> 3) << 10) | ((d[p + 1] >> 3) << 5) | (d[p + 2] >> 3);
      hist.n[k]++; hist.r[k] += d[p]; hist.g[k] += d[p + 1]; hist.b[k] += d[p + 2];
    }
  });
  var pal = medianCut(hist, transparent ? 255 : 256);
  if (transparent) pal.unshift([0, 0, 0]);
  while (pal.length < 256) pal.push([0, 0, 0]);
  var off = transparent ? 1 : 0, cache = new Int16Array(32768).fill(-1);
  function nearest(r, g, b) {
    var k = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3), c = cache[k];
    if (c >= 0) return c;
    var best = 1e9, bi = off, i, dr, dg, db, d;
    for (i = off; i < 256; i++) { dr = pal[i][0] - r; dg = pal[i][1] - g; db = pal[i][2] - b; d = dr * dr + dg * dg + db * db; if (d < best) { best = d; bi = i; } }
    return (cache[k] = bi);
  }
  var o = [71, 73, 70, 56, 57, 97, w & 255, w >> 8, h & 255, h >> 8, 0xF7, 0, 0];
  pal.forEach(function (c) { o.push(c[0], c[1], c[2]); });
  o.push(0x21, 0xFF, 11, 78, 69, 84, 83, 67, 65, 80, 69, 50, 46, 48, 3, 1, 0, 0, 0);
  datas.forEach(function (d, fi) {
    var idx = new Uint8Array(w * h), q = 0;
    for (var p = 0; p < d.length; p += 4) idx[q++] = (transparent && d[p + 3] < 128) ? 0 : nearest(d[p], d[p + 1], d[p + 2]);
    var dl = L[fi].d;
    o.push(0x21, 0xF9, 4, transparent ? 0x09 : 0x05, dl & 255, dl >> 8, 0, 0);
    o.push(0x2C, 0, 0, 0, 0, w & 255, w >> 8, h & 255, h >> 8, 0, 8);
    var data = lzw(idx, 8);
    for (var s = 0; s < data.length; s += 255) { var n = Math.min(255, data.length - s); o.push(n); for (var t = 0; t < n; t++) o.push(data[s + t]); }
    o.push(0);
  });
  o.push(0x3B);
  return new Blob([new Uint8Array(o)], { type: 'image/gif' });
}

/* --- APNG --- */
var CRC_T = (function () { var t = [], n, c, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC_T[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function chunk(type, data) {
  var out = new Uint8Array(12 + data.length), dv = new DataView(out.buffer), i;
  dv.setUint32(0, data.length);
  for (i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}
function u32(a) { var b = new Uint8Array(a.length * 4), dv = new DataView(b.buffer); a.forEach(function (v, i) { dv.setUint32(i * 4, v); }); return b; }
function parsePng(buf) {
  var u = new Uint8Array(buf), dv = new DataView(buf), p = 8, idat = [], ihdr = null;
  while (p < u.length) {
    var len = dv.getUint32(p), t = String.fromCharCode(u[p + 4], u[p + 5], u[p + 6], u[p + 7]), d = u.subarray(p + 8, p + 8 + len);
    if (t === 'IHDR') ihdr = d; else if (t === 'IDAT') idat.push(d);
    p += 12 + len;
  }
  var n = 0; idat.forEach(function (d) { n += d.length; });
  var all = new Uint8Array(n), q = 0; idat.forEach(function (d) { all.set(d, q); q += d.length; });
  return { ihdr: ihdr, idat: all };
}
function encodeApng(blobs, L, w, h) {
  return Promise.all(blobs.map(function (b) { return b.arrayBuffer(); })).then(function (bufs) {
    var parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])], seq = 0;
    var pngs = bufs.map(parsePng);
    parts.push(chunk('IHDR', pngs[0].ihdr));
    parts.push(chunk('acTL', u32([pngs.length, 0])));
    pngs.forEach(function (p, i) {
      var f = new Uint8Array(26), dv = new DataView(f.buffer);
      dv.setUint32(0, seq++); dv.setUint32(4, w); dv.setUint32(8, h); dv.setUint32(12, 0); dv.setUint32(16, 0);
      dv.setUint16(20, L[i].d * 10); dv.setUint16(22, 1000); f[24] = 0; f[25] = 0;
      parts.push(chunk('fcTL', f));
      if (i === 0) parts.push(chunk('IDAT', p.idat));
      else { var d = new Uint8Array(4 + p.idat.length); new DataView(d.buffer).setUint32(0, seq++); d.set(p.idat, 4); parts.push(chunk('fdAT', d)); }
    });
    parts.push(chunk('IEND', new Uint8Array(0)));
    return new Blob(parts, { type: 'image/png' });
  });
}

function busy(btn, msg, job) {
  var t = btn.textContent; btn.disabled = true; btn.textContent = msg; toast(msg);
  return new Promise(function (r) { setTimeout(r, 30); }).then(job).catch(function (e) { toast('Gagal ekspor'); if (window.console) console.error(e); })
    .then(function () { btn.disabled = false; btn.textContent = t; });
}
$('#exPng').onclick = function () {
  var w = 240 * scale, h = 320 * scale;
  frameCanvas(shownPose(), w, h).then(canvasBlob).then(function (b) { download(b, nameBase() + '.png'); toast('PNG diekspor'); }).catch(function () { toast('Gagal ekspor PNG'); });
};
$('#exSvg').onclick = function () {
  download(new Blob([svgDoc(state, shownPose(), { w: 240 * scale, h: 320 * scale })], { type: 'image/svg+xml' }), nameBase() + '.svg');
  toast('SVG diekspor');
};
$('#exGif').onclick = function () {
  var tr = $('#bgTransparent').checked;
  busy(this, 'Membuat GIF…', function () {
    return renderFrames(state.pose, fpsCs).then(function (r) {
      var b = encodeGif(r.cv, r.L, r.w, r.h, tr); download(b, nameBase() + '.gif'); toast('GIF diekspor (' + r.L.length + ' frame)');
    });
  });
};
$('#exApng').onclick = function () {
  busy(this, 'Membuat APNG…', function () {
    return renderFrames(state.pose, fpsCs).then(function (r) {
      return Promise.all(r.cv.map(canvasBlob)).then(function (bl) { return encodeApng(bl, r.L, r.w, r.h); });
    }).then(function (b) { download(b, nameBase() + '.apng.png'); toast('APNG diekspor'); });
  });
};

/* sprite sheet animasi: tiap pose satu baris berisi 4 frame bergambar urut + label */
$('#exSheet').onclick = function () {
  var names = ANIM_ORDER.filter(function (n) { return sel[n]; });
  if (!names.length) { toast('Pilih minimal satu pose'); return; }
  var w = 240 * scale, h = 320 * scale, th = 38 * scale, cap = 26 * scale, rowH = th + h + cap, cols = Math.max.apply(null, names.map(function (n) { return ANIMS[n].keys.length; }));
  var showLab = $('#sheetLabels').checked, tr = $('#bgTransparent').checked;
  busy(this, 'Menyusun sprite sheet…', function () {
    var jobs = [];
    names.forEach(function (n, ri) {
      ANIMS[n].keys.forEach(function (k, ci) { jobs.push(frameCanvas(k, w, h).then(function (c) { return { c: c, x: ci * w, y: ri * (showLab ? rowH : h) + (showLab ? th : 0) }; })); });
    });
    return Promise.all(jobs).then(function (cells) {
      var rh = showLab ? rowH : h, c = document.createElement('canvas'); c.width = w * cols; c.height = rh * names.length; bgFill(c, c.width, c.height);
      var x = c.getContext('2d');
      cells.forEach(function (o) { x.drawImage(o.c, o.x, o.y - (showLab ? 0 : 0) + (showLab ? 0 : 0)); });
      if (showLab) {
        x.fillStyle = tr ? '#444' : '#222'; x.textBaseline = 'middle';
        names.forEach(function (n, ri) {
          x.font = '700 ' + 20 * scale + 'px system-ui,Arial,sans-serif'; x.textAlign = 'left';
          x.fillText(ANIMS[n].n.toUpperCase(), 10 * scale, ri * rowH + th / 2);
          x.font = '600 ' + 14 * scale + 'px system-ui,Arial,sans-serif'; x.textAlign = 'center';
          ANIMS[n].fl.forEach(function (l, ci) { x.fillText((ci + 1) + '. ' + l, ci * w + w / 2, ri * rowH + th + h + cap / 2); });
        });
      }
      return canvasBlob(c);
    }).then(function (b) { download(b, 'chibi-spritesheet.png'); toast('Sprite sheet: ' + names.length + ' pose; hingga ' + cols + ' frame'); });
  });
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
      if (!ANIMS[state.pose]) state.pose = 'idle';
      save(); draw(); showTab(curTab); toast('Karakter dimuat');
    } catch (err) { toast('File tidak valid'); }
  };
  r.readAsText(f); e.target.value = '';
};

/* atlas untuk game (format "claude game": sel 195×150, baris atk/def/walk/run × 4 frame animasi asli, menghadap kanan) */
$('#exAtlas').onclick = function () {
  var rows = ['atk', 'def', 'walk', 'run'], m = scale, cw = 195 * m, chh = 150 * m, k = 0.47;
  var vb = f1(120 - 90 / k) + ' ' + f1(306 - 150 / k) + ' ' + f1(195 / k) + ' ' + f1(150 / k);
  busy(this, 'Membuat atlas…', function () {
    var jobs = [];
    rows.forEach(function (r, ri) {
      [0, 0.25, 0.5, 0.75].forEach(function (phase, ci) {
        var fr = sample(ATLAS_MAP[r], phase);
        jobs.push(frameCanvas(fr, cw, chh, { viewBox: vb, flip: false }).then(function (c) { return { c: c, x: ci * cw, y: ri * chh }; }));
      });
    });
    return Promise.all(jobs).then(function (cells) {
      var c = document.createElement('canvas'); c.width = cw * 4; c.height = chh * 4; bgFill(c, c.width, c.height);
      var x = c.getContext('2d'); cells.forEach(function (o) { x.drawImage(o.c, o.x, o.y); });
      return canvasBlob(c);
    }).then(function (bl) { download(bl, 'chibi-atlas-' + 195 * m + 'x' + 150 * m + '.png'); toast('Atlas: sel ' + 195 * m + '×' + 150 * m + ', baris atk, def, walk, run'); });
  });
};

var characterSchema={pose:ANIM_ORDER.slice()};
FIELDS.forEach(function(g){g.items.forEach(function(f){if(f.t==='choice')characterSchema[f.k]=f.o.map(function(o){return o[0];});});});
/* Pose Studio yang di-approve: dimuat dari D: (server) dengan cadangan simpanan browser. */
var STUDIO_KEY = 'chibimaker.studioApplied';
function applyStudio(applied, announce) {
  var used = installStudio(applied);
  try { if (applied && Object.keys(applied).length) localStorage.setItem(STUDIO_KEY, JSON.stringify(applied)); else localStorage.removeItem(STUDIO_KEY); } catch (e) {}
  if (!ANIMS[state.pose]) state.pose = 'idle';
  tAnim = 0; draw();
  if (announce && used.length) toast('Pose Studio dipakai: ' + used.join(', '));
  return used;
}
if (location.hash !== '#pose-editor') {
  try { var localApplied = JSON.parse(localStorage.getItem(STUDIO_KEY) || 'null'); if (localApplied) installStudio(localApplied); } catch (e) {}
  /* server lokal: /api/studio-project; GitHub Pages (tanpa server): salinan data/pose-studio.json */
  var getJson = function (u) { return fetch(u, { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
  if (typeof fetch === 'function') getJson('/api/studio-project').then(function (d) { return d || getJson('data/pose-studio.json'); })
    .then(function (d) { if (d && d.format === 'digital-tools-pose-editor') applyStudio(d.applied || null, !renderOnly); }).catch(function () {});
  /* #pose=nama saat halaman sudah terbuka (tab yang sama dipakai ulang oleh Studio Pose) */
  window.addEventListener('hashchange', function () { var m = /^#pose=([a-z]+)(?:&.*)?$/.exec(location.hash); if (!m) return;
    getJson('/api/studio-project').then(function (d) { if (d && d.format === 'digital-tools-pose-editor') { installStudio(d.applied || null); try { if (d.applied) localStorage.setItem(STUDIO_KEY, JSON.stringify(d.applied)); } catch (e) {} } if (!ANIMS[m[1]]) return; state.pose = m[1]; tAnim = 0; setPlaying(true); save(); draw(); if (ANIMS[m[1]].studio) toast('Pose Studio ★ ' + ANIMS[m[1]].n); }); });
  /* ambil ulang pose Studio terbaru dari D: saat tab kembali aktif, dan berkala (tanda revisi ringan) saat terbuka
     berdampingan, supaya Approve dari Studio (PC/HP/Tailscale) langsung terlihat tanpa refresh */
  var studioRev = null;
  var refreshStudio = function () { if (typeof fetch !== 'function' || document.visibilityState === 'hidden') return;
    getJson('/api/studio-rev').then(function (r) { if (!r || r.savedAt === studioRev) return; studioRev = r.savedAt;
      return getJson('/api/studio-project').then(function (d) { if (d && d.format === 'digital-tools-pose-editor' && JSON.stringify(d.applied || null) !== (localStorage.getItem(STUDIO_KEY) || 'null')) applyStudio(d.applied || null, true); }); }); };
  document.addEventListener('visibilitychange', refreshStudio);
  if (!renderOnly && typeof fetch === 'function') setInterval(refreshStudio, 5000);
  /* karakter diubah dari Studio Pose (mis. rambut belakang) di tab lain: ikut diperbarui */
  window.addEventListener('storage', function (e) { if (e.key !== 'chibimaker.v1' || !e.newValue) return; try { var o = JSON.parse(e.newValue), k; for (k in DEFAULT) if (typeof o[k] === typeof DEFAULT[k]) state[k] = o[k]; draw(); showTab(curTab); } catch (err) {} });
  window.addEventListener('storage', function (e) { if (e.key !== STUDIO_KEY) return; try { applyStudio(JSON.parse(e.newValue || 'null'), true); } catch (err) {} });
}
window.ChibiMaker = { installStudio: installStudio, svgDoc: svgDoc, ANIMS: ANIMS, state: state, sample: sample, editorSvg: editorSvg, defaultState: DEFAULT, characterSchema:characterSchema, neutralPose: function(){return K({px:1,aL:[91,193,79,214,88,232],aR:[149,193,161,214,152,232],lL:[108,232,104,255,101,278],lR:[132,232,136,255,139,278]});} };
buildTabs(); draw(); showTab(0); startLoop();
})();
