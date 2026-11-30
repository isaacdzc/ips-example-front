import type { NetworkStatus } from './common';

export interface PatientUser {
    id: string;
    documentId: string;
    fullName: string;
    email: string;
    phone: string;
}

export interface StoredPatientRecord extends PatientUser {
    password: string;
}

export interface LoginCredentials {
    documentId: string;
    password: string;
}

export interface AuthState {
    currentUser: PatientUser | null;
    isAuthenticated: boolean;
    status: NetworkStatus;
    errorMessage: string | null;
    voiceFeedbackEnabled: boolean;
}
