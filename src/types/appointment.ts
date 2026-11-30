import type { NetworkStatus } from './common';
import type { Doctor, SpecialtyArea } from './doctor';

export type AppointmentStatus = 'CONFIRMED' | 'CANCELLED';

export type BookingPhase = 'selection' | 'slot' | 'review' | 'confirmed';

export interface Appointment {
    id: string;
    patientId: string;
    doctorId: string;
    doctorName: string;
    specialtyArea: SpecialtyArea;
    specialtyName: string;
    location: string;
    date: string;
    dateLabel: string;
    time: string;
    notes: string;
    status: AppointmentStatus;
}

export interface CreateAppointmentPayload {
    patientId: string;
    doctorId: string;
    doctorName: string;
    specialtyArea: SpecialtyArea;
    specialtyName: string;
    location: string;
    date: string;
    dateLabel: string;
    time: string;
    notes: string;
}

export interface BookingState {
    phase: BookingPhase;
    selectedSpecialty: SpecialtyArea | null;
    selectedDoctorId: string | null;
    selectedSlotId: string | null;
    patientNotes: string;
    availableDoctors: Doctor[];
    doctorsStatus: NetworkStatus;
    submitStatus: NetworkStatus;
    errorMessage: string | null;
}

export interface AppointmentsState {
    items: Appointment[];
    status: NetworkStatus;
    actionStatus: NetworkStatus;
    errorMessage: string | null;
}
