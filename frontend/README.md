# AI Interview Prep — Frontend

React + Vite + Tailwind CSS frontend for the AI Interview Prep app.

## Setup

```bash
cd frontend
npm install
cp .env.example .env
# edit .env if your backend isn't running on http://127.0.0.1:8000
```

## Run (dev)

```bash
npm run dev
```

App will be available at http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Project layout

```
src/
  main.jsx               App bootstrap (router + auth provider)
  App.jsx                Route definitions
  api/axios.js           Axios instance with JWT interceptor
  context/AuthContext.jsx Auth state (login/register/logout, current user)
  components/
    Navbar.jsx
    ProtectedRoute.jsx
    AccordionItem.jsx    Expandable Q&A row with pin + AI explain
    Loader.jsx
  pages/
    Login.jsx
    Register.jsx
    Dashboard.jsx        Create session form + session list
    SessionDetail.jsx    Accordion Q&A view for one session
    Pinned.jsx           All pinned questions across sessions
    NotFound.jsx
```
