import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { appointmentsService } from '../api/appointmentsService';
import { doctorsService } from '../api/doctorsService';
import type {
    Appointment,
    BookingPhase,
    BookingState,
    CreateAppointmentPayload,
    Doctor,
    SpecialtyArea,
} from '../types';

const initialState: BookingState = {
    phase: 'selection',
    selectedSpecialty: null,
    selectedDoctorId: null,
    selectedSlotId: null,
    patientNotes: '',
    availableDoctors: [],
    doctorsStatus: 'idle',
    submitStatus: 'idle',
    errorMessage: null,
};

export const fetchDoctorsBySpecialty = createAsyncThunk<
    Doctor[],
    SpecialtyArea,
    { rejectValue: string }
>('booking/fetchDoctorsBySpecialty', async (specialty, { rejectWithValue }) => {
    try {
        return await doctorsService.getDoctorsBySpecialty(specialty);
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : 'No fue posible cargar los especialistas disponibles.';
        return rejectWithValue(message);
    }
});

export const confirmBooking = createAsyncThunk<
    Appointment,
    CreateAppointmentPayload,
    { rejectValue: string }
>('booking/confirmBooking', async (payload, { rejectWithValue }) => {
    try {
        return await appointmentsService.createAppointment(payload);
    } catch (error) {
        const message =
            error instanceof Error
                ? error.message
                : 'Ocurrió un error al confirmar la cita médica.';
        return rejectWithValue(message);
    }
});

const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        selectSpecialty(state, action: PayloadAction<SpecialtyArea>) {
            state.selectedSpecialty = action.payload;
            state.selectedDoctorId = null;
            state.selectedSlotId = null;
            state.errorMessage = null;
        },
        selectDoctor(state, action: PayloadAction<string>) {
            state.selectedDoctorId = action.payload;
            state.selectedSlotId = null;
            state.errorMessage = null;
        },
        selectSlot(state, action: PayloadAction<string>) {
            state.selectedSlotId = action.payload;
            state.errorMessage = null;
        },
        setPatientNotes(state, action: PayloadAction<string>) {
            state.patientNotes = action.payload;
        },
        setBookingPhase(state, action: PayloadAction<BookingPhase>) {
            state.phase = action.payload;
            state.errorMessage = null;
        },
        resetBooking() {
            return initialState;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDoctorsBySpecialty.pending, (state) => {
                state.doctorsStatus = 'loading';
                state.errorMessage = null;
            })
            .addCase(fetchDoctorsBySpecialty.fulfilled, (state, action) => {
                state.doctorsStatus = 'success';
                state.availableDoctors = action.payload;
            })
            .addCase(fetchDoctorsBySpecialty.rejected, (state, action) => {
                state.doctorsStatus = 'error';
                state.errorMessage =
                    action.payload ?? 'Error al consultar la disponibilidad médica.';
            })
            .addCase(confirmBooking.pending, (state) => {
                state.submitStatus = 'loading';
                state.errorMessage = null;
            })
            .addCase(confirmBooking.fulfilled, (state) => {
                state.submitStatus = 'success';
                state.phase = 'confirmed';
                state.errorMessage = null;
            })
            .addCase(confirmBooking.rejected, (state, action) => {
                state.submitStatus = 'error';
                state.errorMessage =
                    action.payload ?? 'No se pudo registrar la cita en el sistema.';
            });
    },
});

export const {
    selectSpecialty,
    selectDoctor,
    selectSlot,
    setPatientNotes,
    setBookingPhase,
    resetBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;
