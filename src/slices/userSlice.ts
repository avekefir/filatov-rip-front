// src/slices/userSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

interface UserState {
  username: string;
  isAuthenticated: boolean;
  error: string | null;
  loading: boolean;
}

const initialState: UserState = {
  username: '',
  isAuthenticated: false,
  error: null,
  loading: false,
};

export const loginUserAsync = createAsyncThunk(
  'user/loginUserAsync',
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/auth/login', credentials, {
        withCredentials: true, 
      });
      return response.data; 
    } catch (error) {
      return rejectWithValue('Ошибка авторизации: неверный логин или пароль');
    }
  }
);

export const logoutUserAsync = createAsyncThunk(
  'user/logoutUserAsync',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/auth/logout', {}, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      return rejectWithValue('Ошибка при выходе из системы');
    }
  }
);

export const checkAuthAsync = createAsyncThunk(
  'user/checkAuth',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/api/auth/me', {
        withCredentials: true,
      });
      return response.data; // вернет { username, id }
    } catch (error) {
      return rejectWithValue('Не авторизован');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginUserAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUserAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.username = action.payload.username || 'Пользователь'; 
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuthenticated = false; 
      })
      .addCase(logoutUserAsync.fulfilled, (state) => {
        state.username = '';
        state.isAuthenticated = false;
        state.error = null;
      })
      .addCase(checkAuthAsync.fulfilled, (state, action) => {
          state.isAuthenticated = true;
          state.username = action.payload.username;
      })
      .addCase(checkAuthAsync.rejected, (state) => {
          state.isAuthenticated = false;
          state.username = '';
      });
  },
});

export default userSlice.reducer;