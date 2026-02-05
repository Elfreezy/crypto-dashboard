# Crypto Dashboard
Дашборд для отслеживания криптовалют. FastAPI backend + React/Vite frontend.

## Скриншоты
![Demo](screenshots/dashboard.png)

## Технологии
- **Backend**: FastAPI, Python 3.12+
- **Frontend**: Axios, Vite, React, Tailwindcss, Ant design
- **API**: CoinMarketCap Pro API

## Структура проекта

```
crypto-dashboard/
├── backend/          # FastAPI API
│   ├── code/
│   ├── .venv/
│   └── .env
├── frontend/         # React + Vite
│   └── src/
├── docker-compose.yml
└── README.md
```

## API Endpoints

| Метод | Endpoint         | Описание      |
| ----- | ---------------- | ------------- |
| GET   | /currencies/     | Список валют  |
| GET   | /currencies/{id} | Детали валюты |

## Запуск

1. Установить CMC_API_KEY в файле backend/.env

2. Выполнить
```
docker-compose up -d
```