# GroceryHub

A full-stack web application built with React, Django, and FastAPI.

## Project Structure

- `frontend/` - React application (Vite)
- `backend-django/` - Django REST API
- `index.html`, `style.css`, etc. - Original static site

## Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Django Backend
```bash
cd backend-django
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Usage

- Frontend: http://localhost:5173
- Django: http://localhost:8000

Note: Adjust ports if needed to avoid conflicts.