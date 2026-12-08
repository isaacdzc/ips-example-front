import initialAppointments from '../data/appointments.json';
import { APP_CONFIG } from '../config/env';
import type { Appointment, CreateAppointmentPayload } from '@ips/shared-ui';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const APPOINTMENTS_CHANGED = 'ips:appointments-changed:v1';
const STORAGE_KEY = 'ips_mock_appointments_v1';

function readAppointments(): Appointment[] {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [...(initialAppointments as Appointment[])];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new Error('No fue posible leer las citas guardadas.');
    return parsed as Appointment[];
}

function saveAppointments(appointments: Appointment[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    window.dispatchEvent(new CustomEvent(APPOINTMENTS_CHANGED));
}

export const appointmentsService = {
    async getByPatientId(patientId: string): Promise<Appointment[]> {
        await delay(APP_CONFIG.apiLatencyMs);
        return readAppointments().filter((appt) => appt.patientId === patientId);
    },

    async createAppointment(payload: CreateAppointmentPayload): Promise<Appointment> {
        await delay(APP_CONFIG.apiLatencyMs);

        const newAppointment: Appointment = {
            ...payload,
            id: `appt-${crypto.randomUUID()}`,
            status: 'CONFIRMED',
        };

        saveAppointments([newAppointment, ...readAppointments()]);
        return newAppointment;
    },

    async cancelAppointment(appointmentId: string): Promise<Appointment> {
        await delay(APP_CONFIG.apiLatencyMs);

        const appointments = readAppointments();
        const target = appointments.find((appt) => appt.id === appointmentId);
        if (!target) {
            throw new Error('No se encontró la cita solicitada para cancelar.');
        }

        const updated: Appointment = { ...target, status: 'CANCELLED' };
        saveAppointments(appointments.map((appt) =>
            appt.id === appointmentId ? updated : appt
        ));
        return updated;
    },
};