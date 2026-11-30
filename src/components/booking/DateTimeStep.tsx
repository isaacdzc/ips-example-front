import type { DateTimeStepProps } from '../../types';
import { AccessibleButton } from '../ui/AccessibleButton';
import { AccessibleInput } from '../ui/AccessibleInput';

export function DateTimeStep({
    doctor,
    selectedSlotId,
    patientNotes,
    onSelectSlot,
    onChangeNotes,
    onBack,
    onNext,
}: DateTimeStepProps) {
    const availableSlots = doctor.slots.filter((slot) => slot.available);

    return (
        <section aria-labelledby="step-datetime-heading">
            <h2 id="step-datetime-heading">Paso 2: Seleccione fecha y horario</h2>
            <p style={{ marginBottom: '1.25rem' }}>
                Horarios disponibles con <strong>{doctor.fullName}</strong> ({doctor.specialtyName}) en{' '}
                {doctor.location}.
            </p>

            <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                <legend className="field-label" style={{ marginBottom: '0.75rem' }}>
                    Franjas horarias disponibles *
                </legend>

                {availableSlots.length === 0 ? (
                    <p className="alert-banner alert-error" role="alert">
                        Este profesional no tiene horarios disponibles por ahora.
                    </p>
                ) : (
                    <div className="grid-2" role="radiogroup" aria-label="Franjas horarias disponibles">
                        {availableSlots.map((slot) => {
                            const isSelected = selectedSlotId === slot.id;
                            return (
                                <button
                                    key={slot.id}
                                    type="button"
                                    role="radio"
                                    aria-checked={isSelected}
                                    className={`card-interactive ${isSelected ? 'selected' : ''}`}
                                    style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
                                    onClick={() => onSelectSlot(slot.id)}
                                >
                                    <span
                                        style={{
                                            display: 'block',
                                            fontWeight: 700,
                                            color: 'var(--color-heading)',
                                            marginBottom: '0.25rem',
                                        }}
                                    >
                                        {slot.dateLabel}
                                    </span>
                                    <span
                                        style={{
                                            display: 'block',
                                            fontSize: '1.125rem',
                                            fontWeight: 700,
                                            color: 'var(--color-primary)',
                                        }}
                                    >
                                        Hora: {slot.time} {isSelected ? '(Seleccionado)' : ''}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                )}
            </fieldset>

            <AccessibleInput
                id="booking-patient-notes"
                label="Motivo de consulta u observaciones (opcional)"
                hint="Ejemplo: Control anual, revisión de fórmula o solicitud de apoyo en recepción."
                value={patientNotes}
                onChange={(event) => onChangeNotes(event.target.value)}
                placeholder="Escriba aquí una nota breve si lo desea"
            />

            <div className="actions-row">
                <AccessibleButton variant="secondary" onClick={onBack}>
                    Volver a especialidad y médico
                </AccessibleButton>

                <AccessibleButton variant="primary" onClick={onNext} disabled={!selectedSlotId}>
                    Revisar resumen de la cita
                </AccessibleButton>
            </div>
        </section>
    );
}
