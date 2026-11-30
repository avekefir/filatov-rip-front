import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import stagesReducer from './slices/stagesSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    stages: stagesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;