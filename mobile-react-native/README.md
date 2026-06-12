# EMI Khata Android App

A comprehensive EMI management Android application with offline capabilities and built-in calculator.

## Features
- Customer Management
- EMI Calculation & Tracking
- Payment Management
- Reports & Analytics
- Offline Data Storage
- Multi-language Support
- Dark/Light Theme

## Tech Stack
- **Frontend**: React Native with TypeScript
- **Backend**: Node.js with Express
- **Database**: SQLite (offline) + PostgreSQL (server)
- **State Management**: Redux Toolkit
- **UI**: React Native Elements + Custom Components

## Setup Instructions

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Mobile App Setup
```bash
cd mobile
npm install
npx react-native run-android
```

## Project Structure
```
android-app/
├── backend/          # Node.js API server
├── mobile/           # React Native app
└── shared/           # Shared utilities and types
```
