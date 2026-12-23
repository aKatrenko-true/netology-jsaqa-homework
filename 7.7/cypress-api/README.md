# 7.7 — Cypress API: Spring MVC Users

Отдельный Cypress-проект для JAR из третьей части задания.

## Проверенные по байткоду JAR маршруты
- `GET /users` — список пользователей;
- `GET /users/{id}` — пользователь по ID;
- `POST /users` — создание, JSON-тело с `firstName` и `surName`;
- `PUT /users/{id}?firstName=...&surName=...` — изменение через query-параметры;
- `DELETE /users/{id}` — удаление.

Модель пользователя: `id`, `firstName`, `surName`.

## Запуск приложения
Требуется Java. В отдельном окне терминала из папки с JAR:
```bash
java -version
java -jar springmvc-1.0-SNAPSHOT.jar
```
По умолчанию Spring Boot использует порт 8080. Если приложение выведет другой порт, измени `baseUrl` в `cypress.config.js`.

## Запуск тестов
В папке этого проекта:
```bash
npm install
npm run cy:open
```
Или без интерфейса:
```bash
npm run cy:run
```

Каждый тест создаёт собственную запись с уникальным именем и удаляет её после проверки, поэтому тесты не зависят друг от друга.

## Cypress Dashboard
Создай отдельный проект API в Cypress Dashboard, добавь выданный Project ID в `cypress.config.js` и запусти:
```bash
npx cypress run --record --key ВАШ_RECORD_KEY
```
Включи Public access и сохрани ссылку на Dashboard. Не публикуй Record Key в репозитории.
