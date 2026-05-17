# Service Desk Docs

Тестовый docs-сайт для пользовательской документации к системе управления заявками.

## Стек

- Next.js
- React
- TypeScript
- App Router
- Tailwind CSS
- Prisma ORM
- SQLite

## Установка

Склонируйте репозиторий и перейдите в папку проекта:

```bash
git clone https://github.com/GIMIXFULL/request-docs.git
cd request-docs
```

Установите зависимости:

```bash
npm install
```

## Настройка окружения

Создайте файл `.env` на основе `.env.example`:

```bash
cp .env.example .env
```

Для Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

В `.env.example` уже указан путь к локальной SQLite-базе:

```env
DATABASE_URL="file:./dev.db"
```

## Настройка базы данных

Создайте SQLite-базу и примените миграции:

```bash
npx prisma migrate dev
```

Заполните базу тестовыми страницами документации:

```bash
npm run seed
```

Также можно запустить seed напрямую через Prisma:

```bash
npx prisma db seed
```

## Запуск

```bash
npm run dev
```

Сайт будет доступен по адресу:

```text
http://localhost:3000
```

Главная страница `/` перенаправляет на первый раздел документации.

## Проверка сборки

```bash
npm run build
```

Для запуска production-сборки:

```bash
npm run start
```

## Что реализовано

- Шапка сайта и левый сайдбар.
- Разделы документации из SQLite через Prisma.
- Маршруты вида `/docs/[slug]`.
- Активное выделение текущего раздела в сайдбаре.
- Модель Prisma `DocPage`.
- Seed-скрипт с тестовыми страницами документации.
- Базовая адаптивность интерфейса.
