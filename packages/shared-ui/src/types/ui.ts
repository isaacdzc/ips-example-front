import type { ButtonHTMLAttributes, InputHTMLAttributes } from 'react';
import type { Appointment } from './appointment';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export interface AccessibleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    isLoading?: boolean;
    loadingText?: string;
}

export interface AccessibleInputProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
    id: string;
    label: string;
    error?: string;
    hint?: string;
}

export interface StepItem {
    stepNumber: number;
    label: string;
}

export interface StepProgressBarProps {
    steps: StepItem[];
    currentStep: number;
    ariaLabel?: string;
}

export interface AppointmentCardProps {
    appointment: Appointment;
    onRequestCancel?: (appointment: Appointment) => void;
    isCancelling?: boolean;
}

export interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isConfirming?: boolean;
    voiceEnabled?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}
