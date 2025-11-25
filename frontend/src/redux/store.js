import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import jobSlice from './jobSlice';

export default configureStore({
  reducer: {
    auth: authSlice,
    jobs: jobSlice,
  },
});