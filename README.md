# 🤖 CompanyGPT

An AI-powered internal employee portal built using **Django REST Framework**, **React.js**, **JWT Authentication**, and **OpenRouter AI**.

CompanyGPT enables employees to interact with **SYRA**, an AI assistant capable of answering company-related questions using an organization's internal knowledge base.

---

## 🚀 Features

### 🔐 Authentication
- JWT Authentication
- Secure Employee Login
- Role-Based Access Control
- Protected Routes

### 🤖 AI Assistant (SYRA)
- ChatGPT-like Interface
- AI-powered Company Assistant
- Company Policy Q&A
- HR Policy Assistance
- Employee Handbook Assistance
- IT Support Guidance
- Company Procedure Assistance

### 📚 Knowledge Base
- Upload Company Documents
- PDF Text Extraction
- AI Context Retrieval
- Knowledge Management

### 💬 Chat
- Real-time AI Conversation
- Chat History
- Suggested Questions
- Typing Indicator
- Enterprise Chat Interface

### 📊 Dashboard
- Welcome Banner
- Quick Actions
- Recent Chats
- Recent Documents
- Company Updates
- Statistics Cards

---

# 🏗️ Tech Stack

## Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite
- OpenRouter API
- OpenAI SDK

## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- React Icons
- Lucide React

---

# 📂 Project Structure

```
CompanyGPT
│
├── backend
│   ├── accounts
│   ├── chatbot
│   ├── knowledgebase
│   ├── companygpt
│   └── manage.py
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   ├── layouts
│   │   ├── pages
│   │   ├── services
│   │   └── utils
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/CompanyGPT.git

cd CompanyGPT
```

---

# Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
```

Run migrations:

```bash
python manage.py migrate
```

Create superuser:

```bash
python manage.py createsuperuser
```

Run backend:

```bash
python manage.py runserver
```

Backend URL:

```
http://127.0.0.1:8000/
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend URL:

```
http://localhost:5173/
```

---

# API Endpoints

## Authentication

```
POST /api/accounts/login/
```

---

## Chatbot

```
POST /api/chatbot/chat/

GET /api/chatbot/history/
```

---

## Knowledge Base

```
POST /api/knowledgebase/upload/

GET /api/knowledgebase/documents/
```

---

# AI Workflow

```
Employee

      │

      ▼

React Chat Interface

      │

      ▼

Django REST API

      │

      ▼

Knowledge Base

      │

      ▼

OpenRouter

      │

      ▼

SYRA Response
```

---

# Screenshots

> Add screenshots here.

- Login Page
- Dashboard
- AI Chat
- Knowledge Base

---

# Current Status

### ✅ Completed

- Employee Authentication
- JWT Login
- Dashboard
- AI Chat Integration
- Knowledge Base Backend
- PDF Upload
- OpenRouter Integration
- Chat History
- React Frontend

### 🚧 In Progress

- Knowledge Base Management UI
- Reports
- Settings
- UI Enhancements
- Responsive Design

---

# Future Enhancements

- Conversation Search
- AI Conversation Export
- Dark Mode
- Multi-language Support
- Email Notifications
- Analytics Dashboard
- AI Feedback System

---

# Author

**Nishi Bagri**

Python Developer | Django Developer | AI Enthusiast

GitHub:
https://github.com/YOUR_USERNAME

LinkedIn:
(Add your LinkedIn profile)

---

# License

This project is intended for educational and portfolio purposes.
