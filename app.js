/* Cozy Sort — экраны, навигация, настройки, регистрация Service Worker. */
(function () {
  'use strict';
  var CS = window.CS, S = CS.store, L = CS.levels, ic = CS.ic, T = CS.LEVELS;
  var $ = function (id) { return document.getElementById(id); };
  var cur = 'menu', lvl = 1, tt, updating = false;
  var PARENT = { game: 'levels', levels: 'menu', settings: 'menu' };
  var ACH = [[20, 'Король уюта'], [10, 'Мастер порядка'], [5, 'Аккуратист'], [1, 'Первая уборка']];
  var BOXES = [['#F5C9D6', '#E8A9BC', 'book', 'Книги'], ['#C8E6D0', '#A9CDB3', 'ball', 'Мячи'], ['#C9DDF5', '#A8C2E4', 'block', 'Кубики']];

  function vib() { if (S.s.vibe && navigator.vibrate) navigator.vibrate(10); }
  function toast(msg, label, fn) {
    var t = $('toast'), s = document.createElement('span');
    clearTimeout(tt); t.innerHTML = ''; s.textContent = msg; t.appendChild(s);
    if (label) { var b = document.createElement('button'); b.textContent = label; b.onclick = fn; t.appendChild(b); }
    t.classList.add('on');
    tt = setTimeout(function () { t.classList.remove('on'); }, label ? 9000 : 2600);
  }
  function stars(n) {
    var h = '';
    for (var i = 1; i <= 3; i++) h += '<span class="st' + (i <= n ? ' f' : '') + '">' + ic('star') + '</span>';
    return '<span class="stars">' + h + '</span>';
  }
  function topbar(backTo, title, right) {
    return '<div class="top"><button class="btn" data-go="' + backTo + '" aria-label="Назад">' + ic('back') + '</button><h2>' + title + '</h2>' + (right || '<span style="width:52px"></span>') + '</div>';
  }

  var R = {
    menu: function () {
      var c = L.completed(), a = 'Пройди первый уровень';
      for (var i = 0; i < ACH.length; i++) if (c >= ACH[i][0]) { a = ACH[i][1]; break; }
      $('menu').innerHTML =
        '<div class="logo">' + CS.art.logo() + '<h1>Cozy<b>Sort</b></h1></div>' +
        '<div class="card room">' + CS.art.room() + '</div>' +
        '<button class="btn big" data-go="play">' + ic('play') + '<span>Играть</span></button>' +
        '<div class="row"><button class="btn mid" data-go="levels">' + ic('grid') + '<span>Выбор уровней</span></button>' +
        '<button class="btn sq" data-go="settings" aria-label="Настройки">' + ic('gear') + '</button></div>' +
        '<div class="card prog"><div class="line"><span>Общий прогресс</span><span>' + c + ' / ' + T + '</span></div>' +
        '<div class="bar"><i style="--p:' + Math.round(c / T * 100) + '%"></i></div></div>' +
        '<div class="ach"><div class="medal">' + ic('star') + '</div><div><small>' + (c ? 'Текущее достижение' : 'Первая цель') + '</small><strong>' + a + '</strong></div></div>';
    },
    levels: function () {
      var h = topbar('menu', 'Уровни', '<div class="pill">' + ic('star') + '<span>' + L.totalStars() + '</span></div>') + '<div class="grid">';
      for (var n = 1; n <= T; n++) {
        var st = L.status(n);
        h += '<button class="lv ' + st + '" data-lv="' + n + '" aria-label="Уровень ' + n + (st === 'lock' ? ', закрыт' : '') + '">' +
          (st === 'lock' ? ic('lock') : '<span>' + n + '</span>' + stars(L.stars(n))) + '</button>';
      }
      $('levels').innerHTML = h + '</div>';
    },
    game: function () {
      var b = '';
      BOXES.forEach(function (x, i) {
        b += '<div class="bx" data-cat="' + i + '"><span class="chk">' + ic('check') + '</span>' + CS.art.box(x[0], x[1], x[2]) + '<span>' + x[3] + '</span><span class="cnt"></span></div>';
      });
      $('game').innerHTML =
        topbar('levels', 'Уровень ' + lvl) +
        '<div class="prog2"><div class="bar"><i id="gp" style="--p:0%"></i></div><span id="gc">0 / ' + L.items(lvl) + '</span></div>' +
        '<div class="groom"><div class="rbg">' + CS.art.gameRoom() + '</div><div id="items"></div></div>' +
        '<div class="boxes">' + b + '</div>' +
        '<div class="dock"><button class="btn hint" data-act="hint">' + ic('bulb') + '<span>Подсказка</span></button>' +
        '<button class="btn" data-act="restart">' + ic('redo') + '<span>Заново</span></button></div>';
      CS.game.mount($('game'), lvl, { toast: toast, win: onWin });
    },
    settings: function () {
      var vOk = !!navigator.vibrate;
      function row(k, name, sub, off) {
        return '<button class="card set' + (off ? ' dis' : '') + '" role="switch" aria-checked="' + (!off && !!S.s[k]) + '" data-sw="' + k + '"' + (off ? ' aria-disabled="true"' : '') + '><span class="t">' + name + (sub ? '<small>' + sub + '</small>' : '') + '</span><span class="sw"></span></button>';
      }
      $('settings').innerHTML = topbar('menu', 'Настройки') +
        row('music', 'Музыка') + row('sound', 'Звуки') +
        row('vibe', 'Вибрация', vOk ? '' : 'Не поддерживается на этом устройстве', !vOk) +
        '<button class="btn reset" data-act="ask-reset">Сбросить прогресс</button>' +
        '<div class="card info"><b>Cozy Sort</b><span>Уютная головоломка про сортировку предметов по коробкам. Бесплатно, без рекламы и без регистрации.</span><span>Версия ' + CS.VERSION + '</span></div>';
    }
  };

  function show(name, push) {
    var els = document.querySelectorAll('.screen');
    for (var i = 0; i < els.length; i++) els[i].classList.toggle('on', els[i].id === name);
    cur = name; R[name](); $(name).scrollTop = 0;
    if (push !== false && name !== 'menu') history.pushState(null, '');
  }
  function onWin(st, mistakes) {
    var m = $('modal');
    L.complete(lvl, st);
    m.dataset.d = '';
    m.innerHTML = '<div class="dlg"><h3>Комната убрана!</h3><div class="wstars">' + stars(st) + '</div><p>' + (mistakes ? 'Ошибок: ' + mistakes : 'Без единой ошибки!') + '</p>' +
      (lvl < T ? '<button class="btn nxt" data-act="next">Следующий уровень</button>' : '') + '<button class="btn" data-act="tolevels">К уровням</button></div>';
    m.classList.add('on');
    if (S.s.vibe && navigator.vibrate) navigator.vibrate([20, 40, 20]);
  }
  function modal(open) {
    var m = $('modal');
    if (open) { m.dataset.d = '1'; m.innerHTML = '<div class="dlg"><h3>Сбросить прогресс?</h3><p>Пройденные уровни и звёзды будут удалены. Настройки останутся.</p><button class="btn" data-act="cancel">Отмена</button><button class="btn reset" data-act="reset">Сбросить</button></div>'; }
    m.classList.toggle('on', !!open);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-go],[data-lv],[data-sw],[data-act]');
    if (!el) { if (e.target.id === 'modal' && $('modal').dataset.d) modal(false); return; }
    var d = el.dataset;
    vib();
    if (d.go) {
      if (d.go === 'play') { lvl = L.lastAvailable(); show('game'); }
      else show(d.go);
    } else if (d.lv) {
      var n = +d.lv;
      if (n > S.s.unlocked) toast('Уровень закрыт. Сначала пройди предыдущий.');
      else { lvl = n; show('game'); }
    } else if (d.sw) {
      if (d.sw === 'vibe' && !navigator.vibrate) return;
      S.set(d.sw, !S.s[d.sw]); R.settings();
      if (d.sw === 'vibe' && S.s.vibe && navigator.vibrate) navigator.vibrate(30);
    } else if (d.act === 'hint') CS.game.hint();
    else if (d.act === 'restart') R.game();
    else if (d.act === 'next') { modal(false); lvl = Math.min(lvl + 1, T); R.game(); }
    else if (d.act === 'tolevels') { modal(false); show('levels'); }
    else if (d.act === 'ask-reset') modal(true);
    else if (d.act === 'cancel') modal(false);
    else if (d.act === 'reset') { S.resetProgress(); modal(false); toast('Прогресс сброшен'); }
  });

  window.addEventListener('popstate', function () { if (PARENT[cur]) show(PARENT[cur], false); });
  window.addEventListener('offline', function () { toast('Нет сети — Cozy Sort работает офлайн'); });
  window.addEventListener('online', function () { toast('Сеть снова доступна'); });

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (updating) location.reload(); });
    navigator.serviceWorker.register('service-worker.js').then(function (reg) {
      function ask(w) {
        toast('Доступна новая версия', 'Обновить', function () { updating = true; w.postMessage('SKIP_WAITING'); });
      }
      if (reg.waiting && navigator.serviceWorker.controller) ask(reg.waiting);
      reg.addEventListener('updatefound', function () {
        var w = reg.installing;
        if (w) w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) ask(w);
        });
      });
    }).catch(function () { /* без SW игра всё равно запускается */ });
  }

  show('menu', false);
})();
