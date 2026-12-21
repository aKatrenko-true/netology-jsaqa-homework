# Домашнее задание 7.5 — Puppeteer 2

Проект содержит три автоматизированных сценария бронирования билетов:
1. Выбор свободного стандартного места.
2. Выбор свободного VIP-места.
3. Попытка продолжить без выбора места (негативный сценарий).

## Установка

```bash
npm install
```

## Запуск тестов Puppeteer

```bash
npm test
```

## Запуск BDD-сценариев Cucumber

```bash
npm run test:bdd
```

Если Puppeteer не находит установленный Chrome, задайте путь к браузеру.

PowerShell:
```powershell
$env:PUPPETEER_EXECUTABLE_PATH="C:\Program Files\Google\Chrome\Application\chrome.exe"
npm test
npm run test:bdd
```

## Структура

- `booking.test.js` — три теста на Jest + Puppeteer.
- `helpers/browser.js` — общие команды открытия страницы и выбора места (DRY).
- `features/booking.feature` — сценарии на русском языке в формате Given-When-Then.
- `features/support/hooks.js` — хуки Cucumber для запуска и закрытия браузера.
- `features/step_definitions/booking.steps.js` — шаги BDD.

Тесты проверяют доступность кнопки бронирования после выбора свободного места. Они не подтверждают фактическую оплату или завершение бронирования.
