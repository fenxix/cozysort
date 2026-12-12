# Cozy Sort — этап 2 (механика сортировки)

PWA на HTML/CSS/vanilla JS. Без библиотек, CDN, рекламы и покупок. После первой загрузки работает офлайн.

## Файлы (все лежат в одной папке, без подпапок)
- index.html — каркас
- style.css — оформление
- store.js, levels.js, art.js, game.js, app.js — код игры (game.js — механика сортировки)
- manifest.json, service-worker.js, offline.html — PWA
- icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png — иконки

## Запуск локально
Service Worker работает только по http://localhost или https. Из папки проекта:

    python3 -m http.server 8080

Открой http://localhost:8080 в Chrome. Файл index.html двойным кликом тоже откроется, но без PWA.

## Публикация через GitHub Pages
1. Создай репозиторий на GitHub и загрузи в корень всё содержимое папки (index.html должен лежать в корне).
2. Settings → Pages → Source: «Deploy from a branch», ветка main, папка / (root) → Save.
3. Через минуту сайт появится на https://ИМЯ.github.io/РЕПОЗИТОРИЙ/ (пути в проекте относительные, подпапка не мешает).
4. Открой ссылку в Chrome на Android → меню ⋮ → «Установить приложение».

## Обновление версии
Измени VERSION в service-worker.js (например cozy-sort-v1.1.1) и CS.VERSION в store.js. У игроков появится плашка «Доступна новая версия».
