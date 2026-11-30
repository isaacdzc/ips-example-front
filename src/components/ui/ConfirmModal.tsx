import { useEffect, useRef } from 'react';
import { announceSpeech } from '../../hooks/useFocusSpeech';
import { useAppSelector } from '../../store';
import type { ConfirmModalProps } from '../../types';
import { AccessibleButton } from './AccessibleButton';

export function ConfirmModal({
    isOpen,
    title,
    description,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Volver',
    isConfirming = false,
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
    const cancelButtonRef = useRef<HTMLButtonElement | null>(null);
    const voiceEnabled = useAppSelector((state) => state.auth.voiceFeedbackEnabled);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        cancelButtonRef.current?.focus();
        announceSpeech(`Ventana de confirmación. ${title}. ${description}`, voiceEnabled);

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && !isConfirming) {
                onCancel();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, title, description, isConfirming, onCancel, voiceEnabled]);

    if (!isOpen) {
        return null;
    }

    return (
        <div className="modal-backdrop">
            <div
                className="modal-box"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-modal-title"
                aria-describedby="confirm-modal-desc"
            >
                <h2 id="confirm-modal-title">{title}</h2>
                <p id="confirm-modal-desc" style={{ marginBottom: '1.5rem' }}>
                    {description}
                </p>

                <div className="actions-row" style={{ marginTop: 0 }}>
                    <button
                        ref={cancelButtonRef}
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                        disabled={isConfirming}
                    >
                        {cancelLabel}
                    </button>

                    <AccessibleButton
                        variant="danger"
                        onClick={onConfirm}
                        isLoading={isConfirming}
                        loadingText="Cancelando cita..."
                    >
                        {confirmLabel}
                    </AccessibleButton>
                </div>
            </div>
        </div>
    );
}
