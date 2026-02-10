import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import Cookies from 'js-cookie';
import { login, getCurrentUser, refreshToken as refreshAuthTokenAPI } from '@/services/auth';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  session: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  session: Cookies.get('session') || null,
  refreshToken: Cookies.get('refreshToken') || null,
  isAuthenticated: !!Cookies.get('session'),
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials: { username: string; password: string }, { rejectWithValue }) => {
    try {
      const data = await login(credentials.username, credentials.password);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Login failed');
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  'auth/me',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { auth: AuthState };
      const session = state.auth.session;
      if (!session) return rejectWithValue('No token found');
      const user = await getCurrentUser(session);
      return user;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch user');
    }
  }
);

export const refreshSession = createAsyncThunk(
  'auth/refresh',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { auth: AuthState };
      const currentRefreshToken = state.auth.refreshToken;
      if (!currentRefreshToken) return rejectWithValue('No refresh token found');
      const data = await refreshAuthTokenAPI(currentRefreshToken);
      return data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Refresh failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
      Cookies.remove('token');
      Cookies.remove('refreshToken');
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(loginUser.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload; // DummyJSON login returns user object directly mixed with token
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      Cookies.set('token', action.payload.token, { secure: true });
      Cookies.set('refreshToken', action.payload.refreshToken, { secure: true });
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch Current User
    builder.addCase(fetchCurrentUser.fulfilled, (state, action) => {
      state.user = action.payload;
    });
    builder.addCase(fetchCurrentUser.rejected, (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.refreshToken = null;
      // If fetch user fails (e.g. 401), we might want to trigger refresh or logout.
      // For now, let's clear state to be safe, or we could leave it to a specific error handler.
      // Cookies.remove('token'); 
    });

    // Refresh Session
    builder.addCase(refreshSession.fulfilled, (state, action) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      Cookies.set('token', action.payload.token, { secure: true });
      Cookies.set('refreshToken', action.payload.refreshToken, { secure: true });
    });
    builder.addCase(refreshSession.rejected, (state) => {
      // If refresh fails, log out
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      Cookies.remove('token');
      Cookies.remove('refreshToken');
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
