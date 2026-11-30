import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { appointmentsService } from '../api/appointmentsService';
import type { Appointment, AppointmentsState } from '../types';
import { confirmBooking } from './bookingSlice';

const initialState: AppointmentsState = {
    items: [],
    status: 'idle',
    actionStatus: 'idle',
    errorMessage: null,
};

export const fetchPatientAppointments = createAsyncThunk<
    Appointment[],
    string,
    { rejectValue: string }
>('appointments/fetchPatientAppointments', async (patientId, { rejectWithValue }) => {
    try {
        return await appointmentsService.getByPatientId(patientId);
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : 'No fue posible cargar el listado de citas.';
        return rejectWithValue(message);
    }
});

export const cancelPatientAppointment = createAsyncThunk<
    Appointment,
    string,
    { rejectValue: string }
>('appointments/cancelPatientAppointment', async (appointmentId, { rejectWithValue }) => {
    try {
        return await appointmentsService.cancelAppointment(appointmentId);
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : 'No fue posible cancelar la cita seleccionada.';
        return rejectWithValue(message);
    }
});

const appointmentsSlice = createSlice({
    name: 'appointments',
    initialState,
    reducers: {
        clearAppointmentsError(state) {
            state.errorMessage = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchPatientAppointments.pending, (state) => {
                state.status = 'loading';
                state.errorMessage = null;
            })
            .addCase(fetchPatientAppointments.fulfilled, (state, action) => {
                state.status = 'success';
                state.items = action.payload;
            })
            .addCase(fetchPatientAppointments.rejected, (state, action) => {
                state.status = 'error';
                state.errorMessage =
                    action.payload ?? 'Error al obtener las citas del paciente.';
            })
            .addCase(cancelPatientAppointment.pending, (state) => {
                state.actionStatus = 'loading';
                state.errorMessage = null;
            })
            .addCase(cancelPatientAppointment.fulfilled, (state, action) => {
                state.actionStatus = 'success';
                state.items = state.items.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                );
            })
            .addCase(cancelPatientAppointment.rejected, (state, action) => {
                state.actionStatus = 'error';
                state.errorMessage =
                    action.payload ?? 'No se pudo completar la cancelación de la cita.';
            })
            .addCase(confirmBooking.fulfilled, (state, action) => {
                const exists = state.items.some((item) => item.id === action.payload.id);
                if (!exists) {
                    state.items = [action.payload, ...state.items];
                }
            });
    },
});

export const { clearAppointmentsError } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;
