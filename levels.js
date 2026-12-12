/* Cozy Sort — данные и состояние уровней. Механика сортировки появится на этапе 2. */
(function () {
  'use strict';
  var CS = window.CS, S = CS.store;
  CS.LEVELS = 20;

  CS.levels = {
    items: function (n) { return 4 + Math.min(6, Math.floor((n - 1) / 3)); },
    stars: function (n) { return S.s.stars[n] || 0; },
    status: function (n) {
      if (S.s.stars[n] > 0) return 'done';
      if (n === S.s.unlocked) return 'cur';
      return n < S.s.unlocked ? 'open' : 'lock';
    },
    lastAvailable: function () { return Math.min(S.s.unlocked, CS.LEVELS); },
    completed: function () {
      var c = 0;
      for (var i = 1; i <= CS.LEVELS; i++) if (S.s.stars[i] > 0) c++;
      return c;
    },
    totalStars: function () {
      var t = 0;
      for (var i = 1; i <= CS.LEVELS; i++) t += S.s.stars[i] || 0;
      return t;
    },
    /* Демонстрационное завершение: пока нет настоящей механики */
    complete: function (n, st) {
      S.s.stars[n] = Math.max(S.s.stars[n] || 0, st);
      S.s.unlocked = Math.max(S.s.unlocked, Math.min(n + 1, CS.LEVELS));
      S.save();
    }
  };
})();
