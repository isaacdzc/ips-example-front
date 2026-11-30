import initialAppointments from '../data/appointments.json';
import { APP_CONFIG } from '../config/env';
import type { Appointment, CreateAppointmentPayload } from '../types';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let mockAppointmentsDb: Appointment[] = [...(initialAppointments as Appointment[])];

export const appointmentsService = {
    async getByPatientId(patientId: string): Promise<Appointment[]> {
        await delay(APP_CONFIG.apiLatencyMs);
        return mockAppointmentsDb.filter((appt) => appt.patientId === patientId);
    },

    async createAppointment(payload: CreateAppointmentPayload): Promise<Appointment> {
        await delay(APP_CONFIG.apiLatencyMs);

        const newAppointment: Appointment = {
            ...payload,
            id: `appt-${Date.now()}`,
            status: 'CONFIRMED',
        };

        mockAppointmentsDb = [newAppointment, ...mockAppointmentsDb];
        return newAppointment;
    },

    async cancelAppointment(appointmentId: string): Promise<Appointment> {
        await delay(APP_CONFIG.apiLatencyMs);

        const target = mockAppointmentsDb.find((appt) => appt.id === appointmentId);
        if (!target) {
            throw new Error('No se encontró la cita solicitada para cancelar.');
        }

        const updated: Appointment = { ...target, status: 'CANCELLED' };
        mockAppointmentsDb = mockAppointmentsDb.map((appt) =>
            appt.id === appointmentId ? updated : appt
        );
        return updated;
    },
};