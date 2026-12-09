# 🤖 AI CRM Dashboard – Production-Grade Full Stack CRM Platform

![Stars](https://img.shields.io/github/stars/vedant0706/AI-CRM-Dashboard?style=for-the-badge)
![Forks](https://img.shields.io/github/forks/vedant0706/AI-CRM-Dashboard?style=for-the-badge)
![Watchers](https://img.shields.io/github/watchers/vedant0706/AI-CRM-Dashboard?style=for-the-badge)
![Issues](https://img.shields.io/github/issues/vedant0706/AI-CRM-Dashboard?style=for-the-badge)

---

**AI CRM Dashboard (TTP CRM)** is a **production-grade, full-stack Customer Relationship Management platform** powered by **Google Gemini AI**. Engineered to demonstrate real-world software engineering practices, it combines interactive sales pipeline management, lead and contact tracking, analytics visualization, and AI-assisted sales workflows.

Built using the MERN stack, AI CRM Dashboard follows scalable architecture patterns for modern SaaS applications.

---

## 📌 Table of Contents

- [🌟 Key Highlights](#-key-highlights)
- [🛠 Technology Stack & Engineering Choices](#-technology-stack--engineering-choices)
- [🚀 Getting Started (Local Development)](#-getting-started-local-development)
- [📥 Installation](#-installation)
- [📁 Project Architecture](#-project-architecture)
- [🎯 Application Workflows](#-application-workflows)
- [🔒 Security & Best Practices](#-security--best-practices)
- [🌐 Deployment & Production Readiness](#-deployment--production-readiness)
- [🤝 Contribution Guidelines](#-contribution-guidelines)
- [👨‍💻 About the Developer](#-about-the-developer)
- [🙏 Acknowledgments & References](#-acknowledgments--references)
- [🌐 Live Demo (Production)](#-live-demo-production)

---

## 🌟 Key Highlights

### 📊 Dashboard & Analytics
- Real-time CRM overview with key performance metrics
- Interactive charts and revenue/pipeline analytics powered by Recharts
- AI-generated sales insights directly on the dashboard

### 🤖 Gemini AI Capabilities
- **Lead Summaries**: Instant AI-generated summaries for individual leads
- **AI Email Drafts**: Context-aware outreach and follow-up email generation
- **Sales Insights**: Actionable pipeline recommendations powered by `@google/genai`

### 💼 CRM & Pipeline Management
- **Leads**: Create, edit, inspect (slide-over drawer), and delete leads
- **Kanban Pipeline**: Drag-and-drop deal stage management using `@dnd-kit`
- **Contacts**: Manage customer and company contact records
- **Tasks & Notes**: Track follow-ups, to-dos, and deal notes
- **Settings**: User profile and account management

### 🎨 UI / UX Engineering
- Clean, modern SaaS interface with collapsible sidebar & icon rail
- Fully responsive layout
- Tailwind CSS v4 styling
- Toast notifications with Sonner
- Smooth client-side routing with protected routes

---

## 🛠 Technology Stack & Engineering Choices

### 🎨 Frontend
- React 19
- Vite
- Tailwind CSS v4
- Axios
- React Router DOM
- Context API (`AuthContext`)
- Recharts
- `@dnd-kit` (Drag-and-Drop Kanban Pipeline)
- React Hook Form
- Lucide React
- Sonner

### ⚙ Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- Google Gemini API (`@google/genai`)
- JWT (`jsonwebtoken`)
- `bcryptjs`
- CORS & Morgan

---

## 🚀 Getting Started (Local Development)

### ✅ Prerequisites
- Node.js (v18+)
- MongoDB Atlas (or local MongoDB instance)
- Google Gemini API Key

---

## 📥 Installation

### 🔹 Clone the repository
```bash
git clone https://github.com/vedant0706/AI-CRM-Dashboard.git
cd AI-CRM-Dashboard
```

---

### ⚙️ Environment Variables

Create a `.env` file inside the `backend/` folder:
```env
PORT=8000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Create a `.env` file inside the `frontend/AICRMDashboard/` folder:
```env
VITE_API_URL=http://localhost:8000/api
```

---

### ▶️ Run the Application

#### 1. Install dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend/AICRMDashboard
npm install
```

#### 2. (Optional) Seed sample CRM data
```bash
cd backend
npm run seed
```

#### 3. Start development servers
🚀 **Backend:**
```bash
cd backend
npm run dev
```

🌐 **Frontend:**
```bash
cd frontend/AICRMDashboard
npm run dev
```

---

### 📁 Project Architecture
```text
AICRMDASHBOARD/
├── backend/
│   ├── config/             # MongoDB connection
│   ├── controllers/        # Route controllers (auth, leads, contacts, notes, tasks, ai, analytics)
│   ├── middleware/         # Auth & error handling middleware
│   ├── models/             # Mongoose schemas (User, Lead, Contact, Note, Task)
│   ├── routes/             # Express API routes
│   ├── services/           # Gemini AI service integration
│   ├── utils/              # ApiError, asyncHandler, JWT generator
│   ├── seed.js             # Sample data seeder
│   ├── server.js           # Express app & serverless entry point
│   ├── vercel.json         # Backend Vercel serverless config
│   └── package.json
│
├── frontend/
│   └── AICRMDashboard/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/ # UI, layout, dashboard, leads, and AI dialogs
│       │   ├── context/    # AuthContext
│       │   ├── lib/        # Axios instance, API services, helpers
│       │   ├── pages/      # Dashboard, Leads, Pipeline, Contacts, Notes, Tasks, Settings, Auth
│       │   └── App.jsx
│       ├── vercel.json     # Frontend SPA rewrite config
│       └── package.json
│
└── README.md
```

---

### 🎯 Application Workflows

👤 **Authentication & Onboarding**
- Register a new account or sign in with the demo account
- JWT-protected API routes and private frontend pages

📈 **Sales & Lead Workflow**
- Add leads and move them across stages in the drag-and-drop **Pipeline**
- Open any lead in the detail drawer to view notes, tasks, and AI summaries
- Generate tailored outreach emails with **AI Email Draft**
- Track overall funnel metrics on the **Dashboard**

---

### 🔒 Security & Best Practices
- JWT-based authentication & protected API middleware
- Password hashing with `bcryptjs`
- Environment-based secret management (`.env` excluded via `.gitignore`)
- Strict CORS origin configuration (`CLIENT_URL`)
- Centralized Express error handling & request validation

---

### 🌐 Deployment & Production Readiness
- **Frontend:** Vercel (Root Directory: `frontend/AICRMDashboard`)
- **Backend:** Vercel Serverless (Root Directory: `backend`)
- **Database:** MongoDB Atlas

---

### 🤝 Contribution Guidelines
Contributions are welcome 💙

```bash
git checkout -b feature/YourFeatureName
git commit -m "Add: YourFeatureName"
git push origin feature/YourFeatureName
# Open a Pull Request 🚀
```

---

### 👨‍💻 About the Developer
***Vedant Jadhav***
- 💡 Full Stack Developer | MERN Stack Enthusiast
- 🐙 GitHub: https://github.com/vedant0706
- 💼 LinkedIn: https://www.linkedin.com/in/vedant-jadhav-0b1947340
- 🌐 Portfolio: https://jadhavvedant.vercel.app

---

### 🙏 Acknowledgments & References
Special thanks to:
- ⚛ React Community
- 🍃 MongoDB Documentation
- 🤖 Google Gemini AI (`@google/genai`)
- 🎨 Tailwind CSS
- 🌍 Open-source Contributors

#### 📞 Contact & Support
If you need help or want to collaborate:
- 📧 Email: vedantjadhav173@gmail.com
- 🐞 GitHub Issues: Open an issue in this repository

---

### 🌐 Live Demo (Production)
#### 🚀 Live Project:
🔗 https://ai-crm-dashboard-frontend-six.vercel.app

<div align="center">
  <strong>Built to demonstrate real-world full-stack & AI engineering skills</strong><br />
  <strong>Made with ❤️ by Vedant Jadhav</strong>
</div>
