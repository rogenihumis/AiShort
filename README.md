# AI Meeting Summarizer

Веб-приложение для автоматического анализа текста встреч с помощью AI(Claude haiky 5-5). Приложение формирует краткую сводку обсуждения и выделяет задачи с ответственными и сроками выполнения.


## Deploy(Use VPN, please for work Claude Haiku 5.5)
https://ai-short-beta.vercel.app/

## Возможности

- Анализ текста встречи с помощью AI.
- Автоматическое создание краткой сводки.
- Выделение задач из обсуждения.
- Определение ответственных и сроков выполнения, если они указаны в тексте.
- Отображение результата в удобном интерфейсе.

## Технологии

**Frontend:**
- React
- Vite
- JavaScript
- CSS

**Backend:**
- Node.js
- Express

- REST API

**AI:**
- ru-gate API
- Claude Haiku 5.5

## Структура проекта

```text
project/
├── robotsGuilds/          # Frontend (React + Vite)
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── server/          # Backend (Node.js + Express)
│   └── src/
│       ├── controllers/
│       ├── routes/
│       ├── services/
│       └── app.js
│
└── README.md
```

## Установка и запуск

### 1. Клонирование репозитория

```bash
git clone https://github.com/rogenihumis/AiShort

```

### 2. Настройка Backend

Перейдите в папку сервера:

```bash
cd server
npm install
```

Создайте файл `.env` в папке `server` и добавьте API-ключ:

```env
MODEL_API_KEY=your_api_key
```

Замените `your_api_key` на собственный API-ключ от ru-gate.

Запустите сервер:

```bash
npm run dev
```

### 3. Настройка Frontend

Откройте второй терминал и перейдите в папку клиента:

```bash
cd robotsGuilds
npm install
```

Запустите frontend:

```bash
npm run dev
```

После запуска откройте в браузере адрес:

```text
http://localhost:5173
```

## Настройка API

Для локальной разработки frontend использует Vite Proxy, который перенаправляет запросы `/api` на backend:

```text
http://localhost:3000
```

Backend обрабатывает запросы по адресу:

```text
POST /api/summary
```

Для работы приложения необходимо, чтобы backend был запущен и имел действительный API-ключ.

## Формат ответа

Приложение возвращает результат в формате JSON:

```json
{
  "summary": "Краткая сводка встречи",
  "tasks": [
    {
      "title": "Подготовить дизайн главной страницы",
      "assignee": "Иван",
      "deadline": "10 января"
    }
  ]
}
```

## Деплой

- Frontend: Vercel
- Backend: Render

Для production frontend использует переменную окружения `VITE_API_URL`, содержащую адрес backend API.

## Безопасность

API-ключ хранится на стороне сервера в файле `.env` и не передаётся frontend-приложению

## Что я бы улучшил, будь еще время
В App.jsx можно было бы управлять состоянием(объектом) через reducer(useReducer), т.к там много состояний отслеживается. можно было бы  сключить пробрасывание пропсов, используя useContext, однако уровень вложенности небольшой и я не стал заморачиваться.
