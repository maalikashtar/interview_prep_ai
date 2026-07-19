# AI Interview Prep

A full-stack web application that generates personalized technical interview questions and answers using the Google Gemini API. The platform allows users to study role-specific interview content, save important questions, and request AI-generated explanations to better understand technical concepts.

## Tech Stack

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- Argon2 Password Hashing
- Python
- uv (Dependency Management)

### Frontend
- React (Vite)
- Tailwind CSS
- React Router
- Axios

### AI Integration
- Google Gemini API

---

## Features

- Secure user registration and login using JWT authentication.
- Generate interview questions and answers based on job role and experience level.
- AI-generated technical interview content powered by Google Gemini.
- Expandable accordion interface for an organized learning experience.
- Request AI explanations for any interview question or concept.
- Pin important questions for quick revision.
- Store interview sessions and generated questions using SQLite.
- Clean, responsive, and modern user interface.

---

## Project Structure

```
AI-Interview-Prep/
│
├── backend/
│   ├── app/
│   ├── requirements
│   ├── pyproject.toml
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── .gitignore
└── README.md
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/AI-Interview-Prep.git
cd AI-Interview-Prep
```

---

## Backend Setup

```bash
cd backend

uv sync

cp .env.example .env
```

Configure the `.env` file:

```env
SECRET_KEY=your_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

Run the backend server:

```bash
uv run uvicorn app.main:app --reload
```

---

## Frontend Setup

Open a new terminal.

```bash
cd frontend

npm install

cp .env.example .env

npm run dev
```

By default, the application will be available at:

```
http://localhost:5173
```

---

## Authentication

- Register a new account.
- Log in using your credentials.
- JWT authentication is used to protect API endpoints.

---

## Environment Variables

### Backend

```
SECRET_KEY=
GEMINI_API_KEY=
```

### Frontend

```
VITE_API_BASE_URL=http://localhost:8000
```

---

## Screenshots

Add screenshots of the application here.

Example:

```
docs/
    login.png
    dashboard.png
    interview-session.png
```

---

## Future Improvements

- PostgreSQL support
- Refresh Token Authentication
- Export interview sessions to PDF
- Search and filter questions
- User profile management
- Dark mode
- Docker deployment
- Interview analytics dashboard

---

## License

This project is developed for educational and portfolio purposes.

---

## Author

**Maalik Ashtar**

GitHub: https://github.com/your-username
