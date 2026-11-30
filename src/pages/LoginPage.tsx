import { type FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { AccessibleButton } from '../components/ui/AccessibleButton';
import { AccessibleInput } from '../components/ui/AccessibleInput';
import { announceSpeech } from '../hooks/useFocusSpeech';
import { useAppDispatch, useAppSelector } from '../store';
import { clearAuthError, loginUser } from '../store/authSlice';

export function LoginPage() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, status, errorMessage, voiceFeedbackEnabled } = useAppSelector(
        (state) => state.auth
    );

    const [documentId, setDocumentId] = useState('');
    const [password, setPassword] = useState('');
    const [fieldErrors, setFieldErrors] = useState<{ documentId?: string; password?: string }>({});

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/', { replace: true });
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        dispatch(clearAuthError());

        const nextErrors: { documentId?: string; password?: string } = {};
        if (!documentId.trim()) {
            nextErrors.documentId = 'Ingrese su número de documento de identidad.';
        }
        if (!password.trim()) {
            nextErrors.password = 'Ingrese su contraseña de acceso.';
        }

        setFieldErrors(nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            const summary = 'Hay campos obligatorios sin completar. Verifique los mensajes en rojo.';
            toast.error(summary);
            announceSpeech(summary, voiceFeedbackEnabled);
            return;
        }

        const resultAction = await dispatch(
            loginUser({
                documentId: documentId.trim(),
                password: password.trim(),
            })
        );

        if (loginUser.fulfilled.match(resultAction)) {
            const welcomeMsg = `Bienvenido, ${resultAction.payload.fullName}. Sesión iniciada.`;
            toast.success(welcomeMsg);
            announceSpeech(welcomeMsg, voiceFeedbackEnabled);
            navigate('/', { replace: true });
        } else if (loginUser.rejected.match(resultAction)) {
            const authError =
                resultAction.payload ?? 'Credenciales inválidas. Revise su documento y contraseña.';
            setFieldErrors({
                documentId: 'Verifique el número de documento ingresado.',
                password: 'Verifique la contraseña ingresada.',
            });
            toast.error(authError);
            announceSpeech(`Error al iniciar sesión. ${authError}`, voiceFeedbackEnabled);
        }
    };

    return (
        <div className="form-container">
            <section className="card" aria-labelledby="login-heading">
                <h1 id="login-heading">Iniciar sesión en IPS Example</h1>
                <p style={{ marginBottom: '1.5rem' }}>
                    Ingrese su número de documento y contraseña para gestionar sus citas de salud visual y
                    auditiva. Use la tecla Tab para navegar y escuchar cada campo.
                </p>

                {errorMessage && (
                    <div className="alert-banner alert-error" role="alert">
                        {errorMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <AccessibleInput
                        id="login-document-id"
                        label="Número de documento"
                        type="text"
                        inputMode="numeric"
                        autoComplete="username"
                        required
                        hint="Ingrese solo números, sin puntos ni espacios."
                        value={documentId}
                        error={fieldErrors.documentId}
                        onChange={(event) => {
                            setDocumentId(event.target.value);
                            if (fieldErrors.documentId) {
                                setFieldErrors((prev) => ({ ...prev, documentId: undefined }));
                            }
                        }}
                    />

                    <AccessibleInput
                        id="login-password"
                        label="Contraseña"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        error={fieldErrors.password}
                        onChange={(event) => {
                            setPassword(event.target.value);
                            if (fieldErrors.password) {
                                setFieldErrors((prev) => ({ ...prev, password: undefined }));
                            }
                        }}
                    />

                    <div style={{ marginTop: '1.5rem' }}>
                        <AccessibleButton
                            type="submit"
                            variant="primary"
                            isLoading={status === 'loading'}
                            loadingText="Validando credenciales..."
                            style={{ width: '100%' }}
                        >
                            Ingresar al portal
                        </AccessibleButton>
                    </div>
                </form>

                <aside
                    aria-label="Credenciales de prueba"
                    style={{
                        marginTop: '1.5rem',
                        padding: '1rem',
                        backgroundColor: 'var(--color-bg)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border-subtle)',
                        fontSize: '0.9375rem',
                    }}
                >
                    <strong>Usuarios de prueba disponibles:</strong>
                    <ul style={{ margin: '0.5rem 0 0 0', paddingLeft: '1.25rem' }}>
                        <li>Documento: 1020456789 — Contraseña: 1234</li>
                        <li>Documento: 52987654 — Contraseña: 1234</li>
                    </ul>
                </aside>
            </section>
        </div>
    );
}
