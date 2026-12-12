/* Cozy Sort — сохранения (LocalStorage). Все данные игрока живут здесь. */
(function () {
  'use strict';
  var CS = window.CS = window.CS || {};
  var KEY = 'cozysort.v1';
  var DEFAULTS = { music: true, sound: true, vibe: true, unlocked: 1, stars: {} };

  CS.VERSION = '1.1.0';
  CS.store = {
    s: null,
    load: function () {
      var o = {};
      try { o = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { o = {}; }
      this.s = Object.assign({}, DEFAULTS, o);
      if (!this.s.stars || typeof this.s.stars !== 'object') this.s.stars = {};
      return this.s;
    },
    save: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.s)); } catch (e) { /* хранилище недоступно */ }
    },
    set: function (k, v) { this.s[k] = v; this.save(); },
    resetProgress: function () { this.s.unlocked = 1; this.s.stars = {}; this.save(); }
  };
  CS.store.load();
})();
