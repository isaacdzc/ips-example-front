import doctorsData from '../data/doctors.json';
import { APP_CONFIG } from '../config/env';
import type { Doctor, SpecialtyArea } from '@ips/shared-ui';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const doctorsService = {
    async getAllDoctors(): Promise<Doctor[]> {
        await delay(APP_CONFIG.apiLatencyMs);
        return doctorsData as Doctor[];
    },

    async getDoctorsBySpecialty(specialty: SpecialtyArea): Promise<Doctor[]> {
        await delay(APP_CONFIG.apiLatencyMs);
        const doctors = doctorsData as Doctor[];
        return doctors.filter((doc) => doc.specialtyArea === specialty);
    },
};
