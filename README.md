# StrideWise - Running Coaching App

A comprehensive running coaching application built with React TypeScript frontend and Node.js Express backend.

**v2 redesign:** neo-brutalist UI (Archivo + IBM Plex Mono, ink borders, light/dark themes) with a Strava-first landing page and six app screens — Dashboard, AI Coach notebook, Training week, Progress, Run History with per-km splits, and a Plan Builder that generates a week-one plan from your goal, level, and commitment.

## Features

- 🏃‍♂️ Personalized training plans via the Plan Builder (goal · level · runs/week · plan length)
- 🤖 AI-powered training adaptation based on Strava data
- 📊 Workout tracking and analytics with real running data
- 📅 Training calendar that evolves with your progress
- 📜 Run history with expandable per-km splits and coach notes
- 🎯 Goal setting and intelligent plan adjustments
- 📈 Strava integration for automatic activity sync
- 🌗 Light/dark theme, persisted per device
- 📱 Mobile-responsive design
- 🔐 User authentication and profiles

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Custom neo-brutalist design system (CSS variables, no component library)
- React Router for navigation

### Backend
- Node.js with Express
- TypeScript
- MongoDB with Mongoose
- JWT authentication
- Bcrypt for password hashing
- Multer for file uploads

## Project Structure

```
stridewise/
├── frontend/          # React TypeScript frontend
├── backend/           # Node.js Express backend
├── shared/           # Shared types and utilities
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or cloud)

### Installation

1. Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Set up environment variables (see .env.example files)

4. Start development servers:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend  
   cd frontend
   npm run dev
   ```

## Development

- Frontend runs on http://localhost:5173
- Backend API runs on http://localhost:3000
- MongoDB connection required for full functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
