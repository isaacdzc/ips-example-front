import type { SelectOption, SpecialtyArea, SpecialtyDoctorStepProps } from '../../types';
import { AccessibleButton } from '../ui/AccessibleButton';

const SPECIALTY_OPTIONS: SelectOption<SpecialtyArea>[] = [
    {
        value: 'VISUAL_HEALTH',
        label: 'Salud Visual',
        description: 'Optometría clínica, control de agudeza visual y oftalmología general.',
    },
    {
        value: 'AUDITORY_HEALTH',
        label: 'Salud Auditiva',
        description: 'Audiología diagnóstica, audiometría tonal y rehabilitación auditiva.',
    },
];

export function SpecialtyDoctorStep({
    selectedSpecialty,
    selectedDoctorId,
    doctors,
    isLoadingDoctors,
    errorMessage,
    onSelectSpecialty,
    onSelectDoctor,
    onNext,
}: SpecialtyDoctorStepProps) {
    return (
        <section aria-labelledby="step-specialty-heading">
            <h2 id="step-specialty-heading">Paso 1: Seleccione especialidad y profesional</h2>
            <p style={{ marginBottom: '1.25rem' }}>
                Elija primero el área de atención y luego el especialista disponible.
            </p>

            {errorMessage && (
                <div className="alert-banner alert-error" role="alert">
                    {errorMessage}
                </div>
            )}

            <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                <legend className="field-label" style={{ marginBottom: '0.75rem' }}>
                    1. Área de especialidad médica *
                </legend>

                <div className="grid-2" role="radiogroup" aria-label="Área de especialidad médica">
                    {SPECIALTY_OPTIONS.map((option) => {
                        const isSelected = selectedSpecialty === option.value;
                        return (
                            <button
                                key={option.value}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                className={`card-interactive ${isSelected ? 'selected' : ''}`}
                                style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
                                onClick={() => onSelectSpecialty(option.value)}
                            >
                                <span
                                    style={{
                                        display: 'block',
                                        fontSize: '1.125rem',
                                        fontWeight: 700,
                                        color: 'var(--color-heading)',
                                        marginBottom: '0.35rem',
                                    }}
                                >
                                    {option.label} {isSelected ? '(Seleccionada)' : ''}
                                </span>
                                {option.description && (
                                    <span style={{ display: 'block', color: 'var(--color-text)' }}>
                                        {option.description}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            </fieldset>

            {selectedSpecialty && (
                <fieldset style={{ border: 'none', padding: 0, margin: '0 0 1.5rem 0' }}>
                    <legend className="field-label" style={{ marginBottom: '0.75rem' }}>
                        2. Especialista disponible *
                    </legend>

                    {isLoadingDoctors ? (
                        <p role="status" aria-live="polite">
                            Cargando profesionales disponibles...
                        </p>
                    ) : doctors.length === 0 ? (
                        <p className="alert-banner alert-error" role="alert">
                            No hay especialistas disponibles para esta área en este momento.
                        </p>
                    ) : (
                        <div className="grid-2" role="radiogroup" aria-label="Especialista disponible">
                            {doctors.map((doctor) => {
                                const isSelected = selectedDoctorId === doctor.id;
                                return (
                                    <button
                                        key={doctor.id}
                                        type="button"
                                        role="radio"
                                        aria-checked={isSelected}
                                        className={`card-interactive ${isSelected ? 'selected' : ''}`}
                                        style={{ textAlign: 'left', cursor: 'pointer', width: '100%' }}
                                        onClick={() => onSelectDoctor(doctor.id)}
                                    >
                                        <span
                                            style={{
                                                display: 'block',
                                                fontSize: '1.125rem',
                                                fontWeight: 700,
                                                color: 'var(--color-heading)',
                                                marginBottom: '0.25rem',
                                            }}
                                        >
                                            {doctor.fullName} {isSelected ? '(Seleccionado)' : ''}
                                        </span>
                                        <span
                                            style={{
                                                display: 'block',
                                                fontWeight: 700,
                                                color: 'var(--color-primary)',
                                                marginBottom: '0.25rem',
                                            }}
                                        >
                                            {doctor.specialtyName}
                                        </span>
                                        <span style={{ display: 'block', color: 'var(--color-text-muted)' }}>
                                            {doctor.location}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </fieldset>
            )}

            <div className="actions-row" style={{ justifyContent: 'flex-end' }}>
                <AccessibleButton
                    variant="primary"
                    onClick={onNext}
                    disabled={!selectedSpecialty || !selectedDoctorId || isLoadingDoctors}
                >
                    Continuar a fecha y horario
                </AccessibleButton>
            </div>
        </section>
    );
}
