# Домашнее задание 7.6 — Cypress 1

Автотесты учебного приложения booksApp.

## Структура

- `cypress/e2e/books.cy.js` — 4 E2E-теста: отображение приложения, добавление книги в избранное, удаление из избранного, сохранение избранного после перезагрузки.
- `cypress/support/commands.js` — повторяющиеся действия как кастомные команды.
- `cypress/support/e2e.js` — подключение команд.
- `cypress/fixtures/` — тестовые файлы обложки и книги.
- `cypress.config.js` — desktop: 1366×768, Chrome.
- `cypress.mobile.config.js` — mobile: 390×844, Electron.

## Однократная подготовка

Требуется запущенный проект Netology booksApp и два его процесса: React на порту 3000 и API на порту 7071.

### 1. Установить зависимости приложения

Откройте PowerShell №1:

```powershell
cd C:\Users\User\Desktop\netology-jsaqa-homework\7.6\jsaqa-code\booksApp
npm.cmd install
```

### 2. Запустить API

В PowerShell №1:

```powershell
npm.cmd run server
```

Не закрывайте это окно.

### 3. Запустить сайт

Откройте PowerShell №2:

```powershell
cd C:\Users\User\Desktop\netology-jsaqa-homework\7.6\jsaqa-code\booksApp
npm.cmd start
```

Не закрывайте это окно. Дождитесь сообщения о доступности приложения и проверьте `http://localhost:3000`.

### 4. Установить Cypress

Откройте PowerShell №3:

```powershell
cd C:\Users\User\Desktop\netology-jsaqa-homework\7.6\cypress
npm.cmd install
```

Тесты используют учебную учётную запись из исходного server.js: `test@test.com`, пароль `test`. Переменные окружения не требуются. Книги создаются самими тестами с уникальными названиями.

## Запуск тестов

Интерактивный режим (headed):

```powershell
npm.cmd run cy:open:desktop
npm.cmd run cy:open:mobile
```

Автоматический режим (headless):

```powershell
npm.cmd run cy:run:desktop
npm.cmd run cy:run:mobile
```

Полный запуск обеих конфигураций:

```powershell
npm.cmd test
```

Для сдачи проверьте, что оба запуска headless завершаются без ошибок. Cypress screenshots/videos и node_modules исключены через .gitignore.
