import { useEffect } from 'react';
import { APP_CONFIG } from '../config/env';

export const announceSpeech = (text: string, enabled = true): void => {
    if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
    }

    const cleanedText = text.replace(/\s+/g, ' ').trim();
    if (!cleanedText) {
        return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    utterance.lang = APP_CONFIG.speechLang;
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
};

const getAccessibleDescription = (element: HTMLElement): string => {
    const ariaLabel = element.getAttribute('aria-label');
    if (ariaLabel) {
        return ariaLabel;
    }

    const labelledBy = element.getAttribute('aria-labelledby');
    if (labelledBy) {
        const labelTexts = labelledBy
            .split(' ')
            .map((id) => document.getElementById(id)?.textContent?.trim() ?? '')
            .filter(Boolean);
        if (labelTexts.length > 0) {
            return labelTexts.join('. ');
        }
    }

    if (
        element instanceof HTMLInputElement ||
        element instanceof HTMLTextAreaElement ||
        element instanceof HTMLSelectElement
    ) {
        const associatedLabel = element.id
            ? document.querySelector(`label[for="${element.id}"]`)?.textContent?.trim()
            : '';
        const fieldType =
            element instanceof HTMLInputElement && element.type === 'password'
                ? 'Campo de contraseña'
                : 'Campo de texto';
        const currentValue =
            element instanceof HTMLInputElement && element.type === 'password'
                ? ''
                : element.value
                    ? `, valor actual: ${element.value}`
                    : ', vacío';
        const isInvalid = element.getAttribute('aria-invalid') === 'true';
        const errorNotice = isInvalid ? '. Este campo contiene un error' : '';

        return `${associatedLabel || fieldType}${currentValue}${errorNotice}`;
    }

    const role = element.getAttribute('role');
    const ariaPressed = element.getAttribute('aria-pressed');
    const ariaChecked = element.getAttribute('aria-checked');
    const textContent = element.textContent?.replace(/\s+/g, ' ').trim() ?? '';

    if (!textContent) {
        return '';
    }

    if (role === 'radio' || ariaChecked !== null) {
        const stateLabel = ariaChecked === 'true' ? 'seleccionado' : 'no seleccionado';
        return `${textContent}, opción ${stateLabel}`;
    }

    if (element instanceof HTMLButtonElement || role === 'button') {
        const pressedState =
            ariaPressed === 'true'
                ? ', activado'
                : ariaPressed === 'false'
                    ? ', desactivado'
                    : '';
        return `Botón: ${textContent}${pressedState}`;
    }

    if (element instanceof HTMLAnchorElement) {
        return `Enlace: ${textContent}`;
    }

    return textContent;
};

export const useFocusSpeech = (enabled: boolean): void => {
    useEffect(() => {
        if (!enabled) {
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
            return;
        }

        const handleFocusIn = (event: FocusEvent) => {
            const target = event.target;
            if (!(target instanceof HTMLElement)) {
                return;
            }

            const description = getAccessibleDescription(target);
            if (description) {
                announceSpeech(description, true);
            }
        };

        document.addEventListener('focusin', handleFocusIn);
        return () => {
            document.removeEventListener('focusin', handleFocusIn);
        };
    }, [enabled]);
};
