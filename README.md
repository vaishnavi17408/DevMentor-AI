# DevMentor-AI
AI Powered Developer Career Coach using React, FastAPI, MongoDB and AI APIs.
# DevMentor AI

## AI-Powered Developer Career Coach

DevMentor AI is an AI-powered career development platform designed to help developers and students prepare for their software development careers.

The platform analyzes a user's resume and profile, identifies skills and career opportunities, provides AI-powered career guidance, supports interview practice, matches users with job descriptions, and generates personalized learning recommendations.

---

## 🚀 Features

### 📄 AI Resume Analyzer
- Upload and analyze a PDF resume
- Resume score
- ATS score
- Job readiness score
- Detect suitable career roles
- Identify skills found in the resume
- Identify missing skills
- Resume section analysis
- AI-generated resume feedback
- Recommended courses
- Recommended projects
- Recommended certifications
- Interview topic recommendations
- Personalized learning roadmap

### 🤖 AI Career Coach
- AI-powered career guidance
- Ask career-related questions
- Get personalized suggestions for skills, interviews, resumes, and career paths

### 🎯 AI Job Match
- Paste a job description
- Compare job requirements with user skills
- Calculate job match percentage
- Display matching skills
- Display missing skills

### 💼 AI Interview Practice
- Select developer role
- Select interview difficulty
- Generate interview questions
- Submit answers
- AI-based answer evaluation
- Score answers
- Get feedback
- View correct answers
- Receive improvement suggestions

### 🗺️ Learning Roadmap
- Personalized learning roadmap
- Step-by-step career preparation
- Skill development guidance

### 📊 Statistics
- Resume score
- Profile completion
- Skills found
- Completed skills
- Performance visualization

### 👤 Profile Management
- User profile
- Skills
- Career information
- Profile completion tracking

### 🔐 Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React
- Chart.js
- React Chart.js 2

### Backend

- Python
- FastAPI
- Uvicorn
- Pydantic
- MongoDB
- Motor
- Python-Jose
- Passlib
- Python-dotenv

### AI

- Gemini AI

### Database

- MongoDB

---

## 🏗️ Project Architecture

```text
DevMentor-AI/
│
├── backend/
│   ├── app/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── core/
│   │   ├── database/
│   │   ├── exceptions/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── utils/
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routers/
│   │   └── services/
│   │
│   ├── package.json
│   └── vite.config.js
│
├── package.json
├── package-lock.json
└── README.md