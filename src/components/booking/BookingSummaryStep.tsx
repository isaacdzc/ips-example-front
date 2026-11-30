import type { BookingSummaryStepProps } from '../../types';
import { AccessibleButton } from '../ui/AccessibleButton';

export function BookingSummaryStep({
    patientName,
    doctor,
    slot,
    patientNotes,
    isSubmitting,
    errorMessage,
    onBack,
    onConfirm,
}: BookingSummaryStepProps) {
    return (
        <section aria-labelledby="step-summary-heading">
            <h2 id="step-summary-heading">Paso 3: Confirme los datos de su cita</h2>
            <p style={{ marginBottom: '1.25rem' }}>
                Verifique que toda la información sea correcta antes de confirmar el agendamiento.
            </p>

            {errorMessage && (
                <div className="alert-banner alert-error" role="alert">
                    {errorMessage}
                </div>
            )}

            <div
                className="card-interactive selected"
                style={{ marginBottom: '1.5rem' }}
                aria-label="Resumen detallado de la cita médica"
            >
                <dl style={{ margin: 0, display: 'grid', gap: '0.6rem' }}>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Paciente: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{patientName}</dd>
                    </div>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Especialidad: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{doctor.specialtyName}</dd>
                    </div>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Profesional: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{doctor.fullName}</dd>
                    </div>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Sede y consultorio: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{doctor.location}</dd>
                    </div>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Fecha: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{slot.dateLabel}</dd>
                    </div>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Hora: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{slot.time}</dd>
                    </div>
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Observaciones: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>
                            {patientNotes.trim() ? patientNotes.trim() : 'Sin observaciones adicionales'}
                        </dd>
                    </div>
                </dl>
            </div>

            <div className="actions-row">
                <AccessibleButton variant="secondary" onClick={onBack} disabled={isSubmitting}>
                    Modificar fecha u horario
                </AccessibleButton>

                <AccessibleButton
                    variant="primary"
                    onClick={onConfirm}
                    isLoading={isSubmitting}
                    loadingText="Confirmando cita..."
                >
                    Confirmar cita médica
                </AccessibleButton>
            </div>
        </section>
    );
}
