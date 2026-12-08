import usersData from '../data/users.json';
import { APP_CONFIG } from '../config/env';
import type { LoginCredentials, PatientUser, StoredPatientRecord } from '@ips/shared-ui';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
    async login(credentials: LoginCredentials): Promise<PatientUser> {
        await delay(APP_CONFIG.apiLatencyMs);

        const normalizedDoc = credentials.documentId.replace(/\s+/g, '').trim();
        const users = usersData as StoredPatientRecord[];

        const matchedUser = users.find(
            (user) => user.documentId === normalizedDoc && user.password === credentials.password.trim()
        );

        if (!matchedUser) {
            throw new Error('Documento o contraseña incorrectos. Verifique sus datos e intente nuevamente.');
        }

        const { id, documentId, fullName, email, phone } = matchedUser;
        return { id, documentId, fullName, email, phone };
    },

    async logout(): Promise<void> {
        await delay(150);
    },
};
