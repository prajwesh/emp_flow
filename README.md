# Employee Portal Fullstack

A premium employee management and recruitment portal built with React (Vite) and Django.

## Features
- **Landing Page**: Modern hero section and job board.
- **Job Board**: Filter and apply for positions (Frontend, Backend, Design, etc.).
- **HR Dashboard**: 
    - Recruitment Pipeline (Kanban style).
    - Employee Directory (Add/View employees).
    - Job Posting Management.
    - Onboarding Tracker.
    - Notification System.
- **Employee Dashboard**:
    - Profile Management.
    - Leave Application & Tracking.
    - Document Viewer (Offer Letters, etc.).
    - Payroll Breakdown.

## Tech Stack
- **Frontend**: React, Axios, Vanilla CSS (Design Tokens & Keyframe Animations).
- **Backend**: Django, Django REST Framework, SQLite.

## How to Run

### 1. Backend
```bash
cd backend
# (Optional) Setup virtualenv
python -m venv venv
./venv/Scripts/activate
# Install dependencies (CORS, DRF, etc.)
pip install django djangorestframework django-cors-headers
# Migration & Seeding
python manage.py makemigrations api
python manage.py migrate
python seed.py
# Start server
python manage.py runserver
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```

## Demo Credentials
- **HR**: `hr@portal.com` / `hr123`
- **Employee**: `emp@portal.com` / `emp123`
