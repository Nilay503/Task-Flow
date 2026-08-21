# ⚡ TaskFlow - Modern Task & Productivity Management Platform

> **TaskFlow** is a sleek, modern productivity application designed with **React**, **TypeScript**, **TailwindCSS**, and **Node.js/MongoDB**. It features user authentication, a smart task sorting algorithm, interactive analytics velocity charts, Pomodoro focus sprint timers, and seamless light/dark theme modes.

---

## ✨ Features

- 🔐 **User Authentication**: Secure registration and login with JWT authentication state management.
- 🎯 **Task Management**: Create, edit, complete, and delete tasks with titles, detailed descriptions, scheduled date-times, deadlines, priority levels (`urgent`, `high`, `medium`, `low`), and categories.
- ⚡ **Smart Mix Sorting Algorithm**: Dynamic sorting that balances deadline urgency, priority weight, and creation time to recommend the next most critical task.
- 📊 **Productivity Analytics & Stats**: Interactive 7-day completion velocity bar charts, priority distribution bars, and completion rate targets.
- ⏱️ **Pomodoro Focus Timer**: Built-in sprint timer with sound alerts and celebratory confetti bursts upon task completion.
- 🌓 **Theme Modes**: Full Light & Dark theme toggle with optimized text contrast and modern typography.
- 📱 **Responsive Design**: Designed for seamless usability across Mobile, Tablet, and Desktop viewports.

---

## 🛠️ Tech Stack

### **Frontend**
- **Framework**: React (Vite / React Native CLI compatible structure)
- **Language**: TypeScript
- **Styling**: TailwindCSS & Vanilla CSS
- **Icons**: Lucide React Icons
- **Effects**: Canvas Confetti

### **Backend (Included)**
- **Runtime**: Node.js & Express
- **Database**: MongoDB (Mongoose Schema)
- **Authentication**: JWT (JSON Web Tokens) & Bcrypt

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have **Node.js** (v18+) and **npm** or **yarn** installed on your system.

### 2. Installation

Clone the repository:
```bash
git clone https://github.com/Nilay503/Task-Flow.git
cd Task-Flow
```

Install frontend dependencies:
```bash
npm install
```

### 3. Running Locally

Start the development server:
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 4. Build for Production

Compile TypeScript and build static production assets:
```bash
npm run build
```

---

## 📂 Project Structure

```
Task-Flow/
├── server/                    # Node.js Express & MongoDB Backend
│   ├── index.js               # Server entry point & Express routes
│   └── models/                # User & Task Mongoose schemas
├── src/                       # React Frontend Application
│   ├── components/            # Reusable UI components
│   │   ├── AddTaskModal.tsx
│   │   ├── CategoryPill.tsx
│   │   ├── PomodoroTimerModal.tsx
│   │   ├── PriorityBadge.tsx
│   │   ├── StatsCard.tsx
│   │   └── TaskCard.tsx
│   ├── context/               # Context providers (AuthContext, TaskContext)
│   ├── screens/               # Screen views (HomeScreen, LoginScreen, RegisterScreen)
│   ├── types/                 # TypeScript type interfaces
│   ├── App.tsx                # App router & layout entry
│   └── index.css              # Custom styling & Tailwind directives
├── package.json
└── README.md
```

---

## 📜 License

This project is licensed under the **MIT License**.
