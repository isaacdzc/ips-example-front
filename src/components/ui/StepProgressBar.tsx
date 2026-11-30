import type { StepProgressBarProps } from '../../types';

export function StepProgressBar({
    steps,
    currentStep,
    ariaLabel = 'Progreso del agendamiento',
}: StepProgressBarProps) {
    return (
        <nav aria-label={ariaLabel} style={{ marginBottom: '1.5rem' }}>
            <ol
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                }}
            >
                {steps.map((step) => {
                    const isCurrent = step.stepNumber === currentStep;
                    const isCompleted = step.stepNumber < currentStep;

                    return (
                        <li
                            key={step.stepNumber}
                            aria-current={isCurrent ? 'step' : undefined}
                            style={{
                                flex: '1 1 12rem',
                                padding: '0.75rem 1rem',
                                borderRadius: '0.5rem',
                                border: '2px solid',
                                borderColor: isCurrent || isCompleted ? 'var(--color-primary)' : 'var(--color-border)',
                                backgroundColor: isCurrent
                                    ? 'var(--color-primary)'
                                    : isCompleted
                                        ? '#e6f2f5'
                                        : 'var(--color-surface)',
                                color: isCurrent ? '#ffffff' : 'var(--color-heading)',
                                fontWeight: 700,
                            }}
                        >
                            <span>
                                Paso {step.stepNumber} de {steps.length}: {step.label}
                            </span>
                            {isCompleted && <span className="sr-only"> (Completado)</span>}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
