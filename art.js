/* Cozy Sort — собственная SVG-графика (без внешних файлов). */
(function () {
  'use strict';
  var CS = window.CS;
  var P = {
    play: '<path d="M8 4.5v15l12-7.5z"/>',
    back: '<path d="M14.5 4.5 7 12l7.5 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    gear: '<circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="3.3 3.3"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="currentColor" stroke-width="3"/>',
    star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    bulb: '<path d="M12 2.5a6.5 6.5 0 0 0-3.6 11.9c.6.5 1 1.2 1 2v.6h5.2v-.6c0-.8.4-1.5 1-2A6.5 6.5 0 0 0 12 2.5z"/><rect x="9.4" y="19" width="5.2" height="2.6" rx="1.3"/>',
    redo: '<path d="M19 12a7 7 0 1 1-2.3-5.2" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M20.5 3v6.5H14z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  CS.ic = function (n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; };

  function cube(x, y, w, c, d) {
    var h = w * 0.7;
    return '<rect x="' + x + '" y="' + (y + h * 0.25) + '" width="' + w + '" height="' + (h * 0.75) + '" rx="8" fill="' + c + '"/>' +
      '<rect x="' + (x - 2) + '" y="' + y + '" width="' + (w + 4) + '" height="' + (h * 0.3) + '" rx="6" fill="' + d + '"/>';
  }
  var WIN = '<rect x="26" y="24" width="84" height="74" rx="12" fill="#C9DDF5" stroke="#FFF4E8" stroke-width="6"/><path d="M68 24v74M26 61h84" stroke="#FFF4E8" stroke-width="4"/><circle cx="46" cy="44" r="8" fill="#FFF4E8" opacity=".9"/>';
  var SHELF = '<rect x="196" y="58" width="100" height="8" rx="4" fill="#9B7967"/><rect x="206" y="32" width="14" height="26" rx="3" fill="#F5C9D6"/><rect x="222" y="40" width="12" height="18" rx="3" fill="#C8E6D0"/><rect x="236" y="30" width="14" height="28" rx="3" fill="#C9DDF5"/><rect x="262" y="44" width="20" height="14" rx="4" fill="#9B7967"/><path d="M272 44c-9-4-10-16-2-20 8 4 10 14 2 20zM272 44c8-3 14-12 8-18-8 3-12 12-8 18z" fill="#9ED2AB"/>';
  var PAL = [['#F5C9D6', '#E8A9BC'], ['#F6D0B5', '#E5B592'], ['#C9DDF5', '#A8C2E4'], ['#C8E6D0', '#A9CDB3']];
  var DEFS = function (id) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCE8D8"/><stop offset="1" stop-color="#F6D0B5"/></linearGradient></defs>'; };

  CS.art = {
    logo: function () {
      return '<svg viewBox="0 0 54 54" aria-hidden="true"><rect x="5" y="22" width="44" height="28" rx="9" fill="#C8E6D0"/><rect x="2" y="14" width="50" height="14" rx="7" fill="#F5C9D6"/><circle cx="20" cy="38" r="2.4" fill="#9B7967"/><circle cx="34" cy="38" r="2.4" fill="#9B7967"/><path d="M23 43q4 3 8 0" stroke="#9B7967" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M27 2l2 4 4.4.6-3.2 3 .8 4.4L27 12l-4 2 .8-4.4-3.2-3L25 6z" fill="#F2B24A"/></svg>';
    },
    room: function () {
      return '<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + DEFS('rw1') +
        '<rect width="320" height="190" fill="url(#rw1)"/><rect y="130" width="320" height="60" fill="#E8C7AB"/><rect y="127" width="320" height="6" fill="#9B7967" opacity=".4"/>' +
        WIN + SHELF +
        '<path d="M150 36h20l8 28h-36z" fill="#FBD9A8"/><rect x="158" y="64" width="4" height="42" fill="#9B7967"/><ellipse cx="160" cy="108" rx="15" ry="4" fill="#9B7967"/>' +
        '<ellipse cx="160" cy="160" rx="118" ry="22" fill="#F5C9D6"/><ellipse cx="160" cy="160" rx="88" ry="14" fill="#F9DDE5"/>' +
        cube(62, 136, 56, '#C8E6D0', '#A9CDB3') + cube(132, 142, 56, '#C9DDF5', '#A8C2E4') + cube(202, 136, 56, '#F5C9D6', '#E8A9BC') +
        '<circle cx="30" cy="172" r="9" fill="#F6D0B5"/><rect x="278" y="164" width="16" height="16" rx="4" fill="#C8E6D0" transform="rotate(14 286 172)"/></svg>';
    },
    gameRoom: function () {
      return '<svg viewBox="0 0 320 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + DEFS('rw2') +
        '<rect width="320" height="300" fill="url(#rw2)"/><rect y="118" width="320" height="182" fill="#E8C7AB"/><rect y="115" width="320" height="6" fill="#9B7967" opacity=".4"/>' +
        WIN + SHELF +
        '<ellipse cx="160" cy="214" rx="146" ry="74" fill="#F5C9D6"/><ellipse cx="160" cy="214" rx="112" ry="54" fill="#F9DDE5"/></svg>';
    },
    item: function (cat, v) {
      var p = PAL[v % 4], c = p[0], d = p[1];
      if (cat === 0) return '<svg viewBox="0 0 64 64"><g transform="rotate(-8 32 32)"><rect x="6" y="12" width="52" height="40" rx="7" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><rect x="6" y="12" width="12" height="40" rx="7" fill="' + d + '"/><rect x="24" y="22" width="28" height="4" rx="2" fill="#fff" opacity=".85"/><rect x="24" y="31" width="20" height="4" rx="2" fill="#fff" opacity=".85"/></g></svg>';
      if (cat === 1) return '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><path d="M8 28q24 16 48 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="24" cy="20" r="5" fill="#fff" opacity=".6"/></svg>';
      return '<svg viewBox="0 0 64 64"><g transform="rotate(8 32 32)"><rect x="10" y="10" width="44" height="44" rx="10" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><path d="M32 19l3.6 7.4 8 1.1-5.8 5.6 1.4 8L32 37.4 24.8 41l1.4-8-5.8-5.6 8-1.1z" fill="#fff" opacity=".9"/></g></svg>';
    },
    box: function (c, d, kind) {
      var k = kind === 'book' ? '<rect x="35" y="40" width="20" height="16" rx="3" fill="' + d + '"/><path d="M45 40v16" stroke="#fff" stroke-width="2"/>'
        : kind === 'ball' ? '<circle cx="45" cy="48" r="9" fill="' + d + '"/><path d="M38 46q7 5 14 0" stroke="#fff" stroke-width="2" fill="none"/>'
        : '<rect x="37" y="40" width="16" height="16" rx="3" fill="' + d + '"/>';
      return '<svg viewBox="0 0 90 78" aria-hidden="true"><rect x="6" y="20" width="78" height="54" rx="14" fill="' + c + '"/><rect class="lid" x="2" y="10" width="86" height="20" rx="10" fill="' + d + '"/><circle cx="45" cy="48" r="16" fill="#fff" opacity=".7"/>' + k + '</svg>';
    }
  };
})();
