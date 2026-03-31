# 🎬 Movie App (Fullstack)

Fullstack приложение для просмотра фильмов.

---

## 🚀 Стек

* Frontend: Next.js
* Backend: FastAPI
* Database: MySQL (Docker)

---

## 📦 Установка и запуск

### 1️⃣ Клонировать проект

```bash
git clone https://github.com/Andrey-mag/movie-app-fullstack.git
cd movie-app-fullstack
```

---

### 2️⃣ Запуск базы данных (Docker)

```bash
docker compose up -d
```

---

### 3️⃣ Запуск Backend (FastAPI)

```bash
cd backend

python3 -m venv venv
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

📍 Backend будет доступен по адресу:
http://127.0.0.1:8000

📘 Swagger документация:
http://127.0.0.1:8000/docs

---

### 4️⃣ Запуск Frontend (Next.js)

```bash
cd frontend

pnpm install
pnpm dev
```

🌐 Frontend:
http://localhost:3000

---

## 📡 API

### Получить фильмы

```
GET /movies
```

### Добавить фильм

```
POST /movies
```

---

## 🗄️ База данных

* MySQL работает в Docker
* Данные сохраняются через volume

---

## ⚠️ Важно

Если backend не может подключиться к базе, проверь `.env`:

```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=movies
```

---

## 🧠 Автор

Andrey
