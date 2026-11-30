import type { Doctor, SpecialtyArea, TimeSlot } from './doctor';

export interface SpecialtyDoctorStepProps {
    selectedSpecialty: SpecialtyArea | null;
    selectedDoctorId: string | null;
    doctors: Doctor[];
    isLoadingDoctors: boolean;
    errorMessage: string | null;
    onSelectSpecialty: (specialty: SpecialtyArea) => void;
    onSelectDoctor: (doctorId: string) => void;
    onNext: () => void;
}

export interface DateTimeStepProps {
    doctor: Doctor;
    selectedSlotId: string | null;
    patientNotes: string;
    onSelectSlot: (slotId: string) => void;
    onChangeNotes: (notes: string) => void;
    onBack: () => void;
    onNext: () => void;
}

export interface BookingSummaryStepProps {
    patientName: string;
    doctor: Doctor;
    slot: TimeSlot;
    patientNotes: string;
    isSubmitting: boolean;
    errorMessage: string | null;
    onBack: () => void;
    onConfirm: () => void;
}
