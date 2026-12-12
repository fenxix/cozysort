/* Cozy Sort — механика сортировки (этап 2): перетаскивание, перекрытия, коробки, звёзды. */
(function () {
  'use strict';
  var CS = window.CS, S = CS.store, L = CS.levels, G = null;

  function rng(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function shuffle(a, r) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function buzz(ms) { if (S.s.vibe && navigator.vibrate) navigator.vibrate(ms); }
  function flash(el, cls) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    setTimeout(function () { el.classList.remove(cls); }, 400);
  }

  function mount(root, lvl, cb) {
    var wrap = root.querySelector('#items');
    var boxes = [].slice.call(root.querySelectorAll('.bx'));
    var W = wrap.clientWidth || 320, H = wrap.clientHeight || 320;
    var n = L.items(lvl), r = rng(lvl * 7919 + 13);
    var cats = [], zs = [], items = [], total = [0, 0, 0], inBox = [0, 0, 0];
    var placed = 0, mistakes = 0, busy = false, drag = null, hintT, i;

    for (i = 0; i < n; i++) { cats.push(i % 3); zs.push(i + 1); }
    shuffle(cats, r); shuffle(zs, r);

    /* Раскладка: случайно, но предметы не лежат точно друг на друге; перекрытия остаются */
    var sx = 21, size = W * sx / 100, sy = size / H * 100, minY = 42, maxY = Math.max(minY + 4, 97 - sy);
    for (i = 0; i < n; i++) {
      var x, y, ok, tries = 0;
      do {
        x = 3 + r() * (100 - sx - 6); y = minY + r() * (maxY - minY); ok = true;
        for (var k = 0; k < items.length; k++) {
          var dx = (x - items[k].x) / 100 * W, dy = (y - items[k].y) / 100 * H;
          if (Math.hypot(dx, dy) < size * 0.4) { ok = false; break; }
        }
      } while (!ok && ++tries < 40);
      var el = document.createElement('div');
      el.className = 'it';
      el.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + sx + '%;z-index:' + zs[i];
      el.innerHTML = CS.art.item(cats[i], i);
      el.dataset.i = i;
      wrap.appendChild(el);
      items.push({ el: el, cat: cats[i], z: zs[i], x: x, y: y, gone: false });
      total[cats[i]]++;
    }

    function paint() {
      root.querySelector('#gp').style.setProperty('--p', Math.round(placed / n * 100) + '%');
      root.querySelector('#gc').textContent = placed + ' / ' + n;
      boxes.forEach(function (b) {
        var c = +b.dataset.cat;
        b.querySelector('.cnt').textContent = inBox[c] + ' / ' + total[c];
        b.classList.toggle('done', total[c] > 0 && inBox[c] === total[c]);
      });
    }
    function rects() { return items.map(function (it) { return it.gone ? null : it.el.getBoundingClientRect(); }); }
    function covered(i, R) {
      var a = R[i], area = a.width * a.height;
      for (var j = 0; j < items.length; j++) {
        if (j === i || items[j].gone || items[j].z < items[i].z) continue;
        var b = R[j];
        var w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        var h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 0 && h > 0 && w * h > area * 0.22) return true;
      }
      return false;
    }
    function refresh() {
      var R = rects();
      items.forEach(function (it, i) { if (!it.gone) it.el.classList.toggle('lock', covered(i, R)); });
    }
    function boxAt(x, y) {
      for (var i = 0; i < boxes.length; i++) {
        var b = boxes[i].getBoundingClientRect();
        if (x > b.left - 8 && x < b.right + 8 && y > b.top - 8 && y < b.bottom + 8) return boxes[i];
      }
      return null;
    }
    function clearOver() { boxes.forEach(function (b) { b.classList.remove('over'); }); }
    function clearHint() {
      clearTimeout(hintT);
      [].slice.call(root.querySelectorAll('.tip')).forEach(function (x) { x.classList.remove('tip'); });
    }
    function back(el) {
      el.style.transition = 'transform .22s ease-out'; el.style.transform = '';
      setTimeout(function () { el.style.transition = ''; el.classList.remove('drag'); flash(el, 'shake'); }, 230);
    }

    function release(d, e) {
      var it = d.it, el = it.el, b = boxAt(e.clientX, e.clientY);
      clearOver();
      if (!b) { back(el); return; }
      if (+b.dataset.cat !== it.cat) { mistakes++; flash(b, 'bad'); buzz(40); back(el); return; }
      var c = el.getBoundingClientRect(), t = b.querySelector('svg').getBoundingClientRect();
      var tx = d.dx + (t.left + t.width / 2 - (c.left + c.width / 2));
      var ty = d.dy + (t.top + t.height / 2 - (c.top + c.height / 2));
      it.gone = true; placed++; inBox[it.cat]++;
      el.style.transition = 'transform .3s ease-in,opacity .3s';
      el.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(.3)';
      el.style.opacity = '0';
      setTimeout(function () { el.style.display = 'none'; }, 320);
      flash(b, 'pop'); buzz(15); paint(); refresh();
      if (placed === n) {
        busy = true;
        setTimeout(function () { cb.win(mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1, mistakes); }, 600);
      }
    }

    wrap.addEventListener('pointerdown', function (e) {
      var el = e.target.closest('.it'), it = el && items[+el.dataset.i];
      if (!it || it.gone || busy || drag) return;
      if (el.classList.contains('lock')) { flash(el, 'shake'); cb.toast('Сначала убери предмет, который лежит сверху'); return; }
      drag = { it: it, id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      try { el.setPointerCapture(e.pointerId); } catch (err) { /* не критично */ }
      el.style.transition = 'none'; el.classList.add('drag'); clearHint();
      e.preventDefault();
    });
    wrap.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.x; drag.dy = e.clientY - drag.y - 16;
      drag.it.el.style.transform = 'translate(' + drag.dx + 'px,' + drag.dy + 'px) scale(1.12)';
      var b = boxAt(e.clientX, e.clientY);
      boxes.forEach(function (x) { x.classList.toggle('over', x === b); });
    });
    wrap.addEventListener('pointerup', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null; release(d, e);
    });
    wrap.addEventListener('pointercancel', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null; clearOver(); back(d.it.el);
    });

    G = {
      hint: function () {
        if (busy) return;
        var R = rects(), best = null;
        items.forEach(function (it, i) { if (!it.gone && !covered(i, R) && (!best || it.z > best.z)) best = it; });
        if (!best) return;
        clearHint(); best.el.classList.add('tip'); boxes[best.cat].classList.add('tip');
        hintT = setTimeout(clearHint, 2400);
        cb.toast('Перетащи подсвеченный предмет в подсвеченную коробку');
      }
    };
    paint(); refresh();
  }

  CS.game = { mount: mount, hint: function () { if (G) G.hint(); } };
})();
