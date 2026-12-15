# Aura OS — план реализации и релизная архитектура

## Продукт и принципы

Obsidian Gold — Aura OS — local-first PWA на React, TypeScript, Vite и Dexie/IndexedDB. Все восемь модулей работают без обязательного backend. IndexedDB — источник истины для данных; репозитории/use-cases — путь доступа; Zustand хранит только эфемерное UI-состояние; типизированные события публикуются после успешной записи. Сохраняются палитра и визуальная система Obsidian & Gold.

## Фактически реализованные части

- **Спринт 1:** Vite/React/TypeScript/Tailwind/PWA scaffold, tokens, библиотека UI, 11-store Dexie database, repositories/use cases, Event Bus и восемь экранов/маршрутов.
- **Спринт 2:** семисостоянийная Canvas AuraSphere, CRUD здоровья и финансов в целых minor units, бюджеты/сбережения и live Dashboard.
- **Спринт 3:** Web Speech API и текстовый Command Parser/Registry, clarification/confirmation, Shopping, Goals и аналитика по локальным данным.
- **Спринт 4:** JSON backup с checksum и полной предварительной валидацией, атомарный restore, AES-GCM/PBKDF2, локальный PIN UI lock, prompt-based PWA update flow, адаптивность от 320 px и документация.
- **Финальная доводка:** поля `userName` и `greetingAudioSource` в локальных AppSettings с совместимым заполнением defaults старых настроек; первое знакомство Aura с просьбой назвать имя; сохранение/изменение имени в Settings; озвучка с проверкой Speech Synthesis и доступных голосов; локально загружаемое или HTTPS аудио приветствие с fallback на синтез; RU/EN ключи onboarding и voice preferences.

## Поток и владение данными

```text
Экран / Web Speech → parser/registry → общий use-case → repository → Dexie/IndexedDB
                                                                  ↓ commit success
                                                      typed Event Bus → актуализация UI
```

Profile, пользовательское имя, предпочтения и локальное аудио сохраняются в `appSettings`. История распознавания содержит текст, не сырой звук. PIN — UI-barrier, не шифрование базы. JSON export валидирует структуру/связи и checksum до транзакционной замены. Для внешнего greeting URL допустим HTTPS; пользовательский аудиофайл ограничен 5 MiB и сохраняется локально как data URL. Если внешнее аудио недоступно или нет голосов браузера, UI продолжает работать без ошибки и показывает читаемое приветствие.

## Структура проекта

- `src/app/` — app shell, восемь маршрутов, PIN guard.
- `src/core/db/` — Dexie schema/types, repositories, use cases, backup, PIN KDF.
- `src/core/commands/` — parser и registry голосовых/текстовых команд.
- `src/core/i18n/` — строковые карты RU/EN; новые onboarding/voice строки поддержаны в обеих локалях.
- `src/core/events/`, `src/core/store/`, `src/core/pwa/` — события, UI state и service-worker update action.
- `src/modules/` — восемь экранов; `src/shared/` — стили, токены, компоненты и форматирование.
- `public/` — PWA manifest/assets и manifest маршрутов; `docs/ARCHITECTURE.md` фиксирует архитектуру и security semantics.

## Внешние ограничения

Синтез речи зависит от Web Speech API и доступных голосов устройства; микрофонное распознавание — от Web Speech API/разрешения пользователя. Внешняя ссылка на аудио зависит от доступности хоста и политики браузера; локальная запись поддерживает аудиофайлы до 5 MiB. При отсутствии любой речевой возможности остаются текстовые команды и чтение приветствия. Сборка — `npm run build` (`tsc --noEmit && vite build`); публикация выполняется отдельно по запросу пользователя.
