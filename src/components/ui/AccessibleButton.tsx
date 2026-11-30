import type { AccessibleButtonProps } from '../../types';

export function AccessibleButton({
    variant = 'primary',
    isLoading = false,
    loadingText = 'Procesando...',
    disabled,
    className = '',
    children,
    type = 'button',
    ...rest
}: AccessibleButtonProps) {
    const variantClass = `btn-${variant}`;
    const combinedClassName = `btn ${variantClass} ${className}`.trim();

    return (
        <button
            type={type}
            className={combinedClassName}
            disabled={disabled || isLoading}
            aria-busy={isLoading || undefined}
            {...rest}
        >
            {isLoading ? loadingText : children}
        </button>
    );
}

export default AccessibleButton;
