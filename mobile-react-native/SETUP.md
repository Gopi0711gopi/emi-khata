# EMI Khata Android App Setup Guide

## Prerequisites
- Node.js (v16 or higher)
- Android Studio with Android SDK
- Java Development Kit (JDK 11)
- React Native CLI

## Backend Setup

1. Navigate to backend directory:
```bash
cd android-app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create data directory:
```bash
mkdir data
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:3000`

## Mobile App Setup

1. Navigate to mobile directory:
```bash
cd android-app/mobile
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS dependencies (if on macOS):
```bash
cd ios && pod install && cd ..
```

4. Start Metro bundler:
```bash
npx react-native start
```

5. Run on Android (in a new terminal):
```bash
npx react-native run-android
```

## Features Implemented

### Core Features
- ✅ Customer Management (Add, View, Edit)
- ✅ Loan Management
- ✅ EMI Calculator (3 modes)
- ✅ Payment Tracking
- ✅ Dashboard with Statistics
- ✅ Offline Data Storage (SQLite)
- ✅ Modern UI with Material Design

### Technical Features
- ✅ React Native with TypeScript
- ✅ Redux Toolkit for state management
- ✅ SQLite for offline storage
- ✅ REST API backend
- ✅ Navigation with React Navigation
- ✅ Material Design components

### Business Features
- ✅ Multi-currency support (INR)
- ✅ Customer photo capture
- ✅ Payment history tracking
- ✅ Loan status management
- ✅ Dashboard analytics

## API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `GET /api/customers/:id` - Get customer details
- `GET /api/customers/:id/loans` - Get customer loans

### EMI & Loans
- `POST /api/emi/calculate` - Calculate EMI/Loan/Installments
- `POST /api/emi/loans` - Create new loan
- `POST /api/emi/payments` - Add payment

### Reports
- `GET /api/reports/dashboard` - Dashboard statistics

## Database Schema

### Customers Table
- id (Primary Key)
- name
- phone (Unique)
- address
- photo
- created_at, updated_at

### Loans Table
- id (Primary Key)
- customer_id (Foreign Key)
- amount
- emi_amount
- total_installments
- paid_installments
- start_date
- status
- created_at

### Payments Table
- id (Primary Key)
- loan_id (Foreign Key)
- amount
- payment_date
- installment_number
- created_at

## Offline Capabilities

The app works completely offline using SQLite database:
- All customer data stored locally
- Loan calculations work offline
- Payment tracking offline
- Data sync capability (can be extended)

## Customization

### Adding New Features
1. Create new screens in `src/screens/`
2. Add navigation routes in `src/navigation/`
3. Create Redux slices in `src/store/slices/`
4. Add API services in `src/services/`

### Styling
- Modify theme in `src/theme/theme.ts`
- Component styles in individual screen files
- Global styles can be added to theme

## Production Deployment

### Backend
1. Set up PostgreSQL database
2. Configure environment variables
3. Deploy to cloud service (AWS, Heroku, etc.)

### Mobile App
1. Generate signed APK
2. Upload to Google Play Store
3. Configure app signing

## Troubleshooting

### Common Issues
1. **Metro bundler issues**: Clear cache with `npx react-native start --reset-cache`
2. **Android build issues**: Clean project with `cd android && ./gradlew clean`
3. **Database issues**: Delete app data and reinstall

### Performance Tips
1. Use FlatList for large customer lists
2. Implement pagination for large datasets
3. Optimize images and reduce bundle size
4. Use React.memo for expensive components
