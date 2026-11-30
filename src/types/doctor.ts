export type SpecialtyArea = 'VISUAL_HEALTH' | 'AUDITORY_HEALTH';

export interface TimeSlot {
    id: string;
    date: string;
    dateLabel: string;
    time: string;
    available: boolean;
}

export interface Doctor {
    id: string;
    fullName: string;
    specialtyArea: SpecialtyArea;
    specialtyName: string;
    location: string;
    slots: TimeSlot[];
}