# EMI Khata Project

This repository contains the full source code for the EMI Khata system.

## Project Structure

The project is organized into three main directories:

- **`android/`**: The primary Native Android Application (Kotlin).
  - This is the main mobile app implementation.
  - Open in Android Studio.

- **`web/`**: The Web Application (React + Vite).
  - Contains the admin dashboard/web interface.
  - Run with `cd web && npm install && npm run dev`.

- **`mobile-react-native/`**: Alternative Mobile Implementation (React Native).
  - Legacy or alternative mobile codebase.
  - Contains React Native mobile project.

## Quick Start

### Android App
To build the Android app:
1. Open terminal in `android/`
2. Run `./gradlew assembleDebug`
3. APK will be in `app/build/outputs/apk/debug/`

### Web App
To run the web dashboard:
1. `cd web`
2. `npm install`
3. `npm run dev`
