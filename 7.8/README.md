# Домашнее задание 7.8 — CI/CD Jenkins

Проект продолжает UI-тесты кинотеатра из задания 7.7. Исходный проект 7.7 не изменяется.

## Требования
- Node.js 18+ и npm.
- Установленные Google Chrome, Microsoft Edge и Mozilla Firefox для соответствующих режимов.
- Jenkins локально для запуска через параметр TEST_MODE.
- Для Cypress Cloud: Project ID и Record Key проекта UI из задания 7.7.

## Установка
```powershell
cd 7.8/cypress-ui
npm.cmd install
```

## Режимы запуска
```powershell
npm.cmd run cy:run:chrome
npm.cmd run cy:run:edge
npm.cmd run cy:run:firefox
npm.cmd run cy:parallel:browsers
npm.cmd run cy:parallel:folders
```

Для параллельного запуска папок используются два независимых процесса Cypress: group-1 в Chrome и group-2 в Edge. Это локальная параллельность Jenkins, не Cypress Cloud Smart Orchestration.

## Подтверждение запуска Cypress Cloud

Последний подтверждённый запуск: [Run #4 в Cypress Cloud Dashboard](https://cloud.cypress.io/projects/ayn7rr/runs/4/overview?roarHideRunsWithDiffGroupsAndTags=1).

По предоставленному скриншоту Run #4: 8 passed specs, 10 тестов без ошибок; в запуске отображаются две группы и два браузера — Chrome и Edge. Это подтверждает параллельный запуск в Cypress Cloud для двух браузеров. Запуск трёх браузеров в одном Cloud run этим скриншотом не подтверждён.

## Cypress Cloud
```powershell
$env:CYPRESS_RECORD_KEY="ВАШ_RECORD_KEY"
npm.cmd run cy:cloud:parallel
```
Для реального распределения spec-файлов Cypress Cloud нужны два или более CI-агента, запускающих один и тот же recorded run с `--parallel`. Два локальных процесса на одном Jenkins-агенте не являются полноценными отдельными машинами Cypress Cloud.

## Jenkins
Создайте Pipeline job, подключите GitHub-репозиторий и укажите Script Path: `7.8/cypress-ui/Jenkinsfile`. Добавьте параметр String `CYPRESS_RECORD_KEY` (если хотите записывать запуск в Cloud). Параметр `TEST_MODE` объявлен в Jenkinsfile.

Если Jenkins работает как Windows service, убедитесь, что браузеры доступны пользователю службы и PATH содержит Node.js/npm.

## Новые тесты
- group-1: дополнительная проверка навигации по датам на главной странице.
- group-2: дополнительная проверка валидации формы входа администратора.

Бронирование по-прежнему не сохраняется в общей учебной базе: POST бронирования перехватывается.
