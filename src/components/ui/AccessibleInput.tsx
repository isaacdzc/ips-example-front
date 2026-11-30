import type { AccessibleInputProps } from '../../types';

export function AccessibleInput({
    id,
    label,
    error,
    hint,
    className = '',
    required,
    ...rest
}: AccessibleInputProps) {
    const hintId = hint ? `${id}-hint` : undefined;
    const errorId = error ? `${id}-error` : undefined;
    const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;
    const inputClassName = `field-input ${error ? 'has-error' : ''} ${className}`.trim();

    return (
        <div className="field-group">
            <label htmlFor={id} className="field-label">
                {label}
                {required ? ' *' : ''}
            </label>

            {hint && (
                <p id={hintId} className="field-hint">
                    {hint}
                </p>
            )}

            <div className="field-input-row">
                <input
                    id={id}
                    className={inputClassName}
                    required={required}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    {...rest}
                />
            </div>

            {error && (
                <p id={errorId} className="field-error-msg" role="alert">
                    {error}
                </p>
            )}
        </div>
    );
}

export default AccessibleInput;
