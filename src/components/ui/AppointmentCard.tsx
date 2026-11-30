import type { AppointmentCardProps } from '../../types';
import { AccessibleButton } from './AccessibleButton';

export function AppointmentCard({
    appointment,
    onRequestCancel,
    isCancelling = false,
}: AppointmentCardProps) {
    const headingId = `appointment-title-${appointment.id}`;
    const isConfirmed = appointment.status === 'CONFIRMED';

    return (
        <article className="card" aria-labelledby={headingId}>
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '0.75rem',
                    marginBottom: '0.75rem',
                }}
            >
                <div>
                    <h3 id={headingId}>{appointment.specialtyName}</h3>
                    <p style={{ margin: 0, fontWeight: 700, color: 'var(--color-text)' }}>
                        Especialista: {appointment.doctorName}
                    </p>
                </div>

                <span
                    style={{
                        padding: '0.35rem 0.75rem',
                        borderRadius: '0.375rem',
                        fontWeight: 700,
                        fontSize: '0.9375rem',
                        border: '2px solid',
                        borderColor: isConfirmed ? 'var(--color-success)' : 'var(--color-error)',
                        backgroundColor: isConfirmed ? 'var(--color-success-bg)' : 'var(--color-error-bg)',
                        color: isConfirmed ? 'var(--color-success)' : 'var(--color-error)',
                    }}
                >
                    {isConfirmed ? 'Confirmada' : 'Cancelada'}
                </span>
            </div>

            <dl style={{ margin: '0 0 1rem 0', display: 'grid', gap: '0.35rem' }}>
                <div>
                    <dt style={{ display: 'inline', fontWeight: 700 }}>Fecha: </dt>
                    <dd style={{ display: 'inline', margin: 0 }}>{appointment.dateLabel}</dd>
                </div>
                <div>
                    <dt style={{ display: 'inline', fontWeight: 700 }}>Hora: </dt>
                    <dd style={{ display: 'inline', margin: 0 }}>{appointment.time}</dd>
                </div>
                <div>
                    <dt style={{ display: 'inline', fontWeight: 700 }}>Sede y consultorio: </dt>
                    <dd style={{ display: 'inline', margin: 0 }}>{appointment.location}</dd>
                </div>
                {appointment.notes && (
                    <div>
                        <dt style={{ display: 'inline', fontWeight: 700 }}>Observaciones: </dt>
                        <dd style={{ display: 'inline', margin: 0 }}>{appointment.notes}</dd>
                    </div>
                )}
            </dl>

            {isConfirmed && onRequestCancel && (
                <AccessibleButton
                    variant="danger"
                    onClick={() => onRequestCancel(appointment)}
                    disabled={isCancelling}
                    aria-label={`Cancelar cita de ${appointment.specialtyName} con ${appointment.doctorName} el ${appointment.dateLabel} a las ${appointment.time}`}
                >
                    Cancelar esta cita
                </AccessibleButton>
            )}
        </article>
    );
}
