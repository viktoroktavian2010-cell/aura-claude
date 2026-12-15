# Развёртывание с нуля

Архив самодостаточен: внутри исходники (`src`, `public`, `api`, `netlify`, `scripts`, `docs`), все стили,
конфигурации, `package-lock.json`, установленные зависимости (`node_modules`) и готовая сборка (`dist`).

## Состав архива (3 части)
Распакуйте все три ZIP в одну папку (объединяя каталоги):
1. `aura-os-1-project.zip` — исходники, стили, конфиги, lock-файл, `dist/`;
2. `aura-os-2-node_modules-a.zip` и 3. `aura-os-3-node_modules-b.zip` — зависимости (`node_modules`), разбиты из-за лимита размера.
При распаковке на Windows (символьные ссылки в `node_modules/.bin`) надёжнее сразу выполнить `npm ci`.

## Быстрый старт (Linux x64, Node 20+, без интернета)
    npm run build      # пересборка в dist/
    npm run preview    # локальный запуск, http://localhost:4173

## Другая ОС / архитектура
`node_modules` содержит нативные бинарники для Linux x64. На Windows/macOS выполните:
    rm -rf node_modules && npm ci && npm run build

## Хостинг
`dist/` — статический сайт (PWA). Конфиги: `netlify.toml`, `vercel.json`, `dist/_redirects` (SPA-фолбэк).
Переменные окружения — по образцу `.env.example` (ключ Gemini нужен только для ИИ-ответов).
