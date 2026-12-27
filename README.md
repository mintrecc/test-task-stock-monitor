# Монітор складських залишків

Вебзастосунок на чистому HTML, CSS і JavaScript. Дані беруться з навчального OData-сервісу Northwind.

## Демо

Застосунок на GitHub Pages: https://mintrecc.github.io/test-task-stock-monitor/stock-monitor

## Як запустити локально

1. Склонуйте репозиторій: `git clone https://github.com/mintrecc/test-task-stock-monitor.git`
2. У папці проєкту виконайте `python -m http.server 8000`.
3. Відкрийте http://localhost:8000

Відкриття `index.html` подвійним кліком не працює, бо використано JavaScript-модулі.

## Файли

- `index.html`, `styles.css`: сторінка та стилі
- `app.js`: таблиця, фільтри, сортування, підсумки
- `api.js`: завантаження даних
- `product.js`: клас `Product`
- `sql/queries.sql`: SQL-запити
- `AI_NOTES.md`: нотатки про роботу з AI

## Що не встигли зробити

Немає автоматичних тестів.

## Витрачений час

Приблизно 8 годин, з них частина пішла на вивчення коду та асинхронності в JavaScript.