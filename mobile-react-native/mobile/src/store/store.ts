import { configureStore } from '@reduxjs/toolkit';
import customerSlice from './slices/customerSlice';
import loanSlice from './slices/loanSlice';
import paymentSlice from './slices/paymentSlice';
import authSlice from './slices/authSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    customers: customerSlice,
    loans: loanSlice,
    payments: paymentSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
