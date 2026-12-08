import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { authService } from '@ips/mock-api';
import { APP_CONFIG } from '@ips/mock-api';
import type { AuthState, LoginCredentials, PatientUser } from '@ips/shared-ui';

const loadStoredUser = (): PatientUser | null => {
    try {
        const raw = sessionStorage.getItem(APP_CONFIG.sessionStorageKey);
        if (!raw) {
            return null;
        }
        return JSON.parse(raw) as PatientUser;
    } catch {
        return null;
    }
};

const storedUser = loadStoredUser();

const initialState: AuthState = {
    currentUser: storedUser,
    isAuthenticated: Boolean(storedUser),
    status: 'idle',
    errorMessage: null,
    voiceFeedbackEnabled: true,
};

export const loginUser = createAsyncThunk<
    PatientUser,
    LoginCredentials,
    { rejectValue: string }
>('auth/loginUser', async (credentials, { rejectWithValue }) => {
    try {
        const user = await authService.login(credentials);
        sessionStorage.setItem(APP_CONFIG.sessionStorageKey, JSON.stringify(user));
        return user;
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : 'No fue posible iniciar sesión. Intente nuevamente.';
        return rejectWithValue(message);
    }
});

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
    await authService.logout();
    sessionStorage.removeItem(APP_CONFIG.sessionStorageKey);
});

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearAuthError(state) {
            state.errorMessage = null;
            if (state.status === 'error') {
                state.status = 'idle';
            }
        },
        toggleVoiceFeedback(state) {
            state.voiceFeedbackEnabled = !state.voiceFeedbackEnabled;
        },
        setVoiceFeedback(state, action: PayloadAction<boolean>) {
            state.voiceFeedbackEnabled = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.status = 'loading';
                state.errorMessage = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.status = 'success';
                state.currentUser = action.payload;
                state.isAuthenticated = true;
                state.errorMessage = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = 'error';
                state.currentUser = null;
                state.isAuthenticated = false;
                state.errorMessage =
                    action.payload ?? 'Error al validar las credenciales del paciente.';
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.currentUser = null;
                state.isAuthenticated = false;
                state.status = 'idle';
                state.errorMessage = null;
            });
    },
});

export const { clearAuthError, toggleVoiceFeedback, setVoiceFeedback } = authSlice.actions;
export default authSlice.reducer;
