import { NavLink, useNavigate } from 'react-router-dom';
import poliLogo from '../../assets/logo-poli.png';
import { announceSpeech } from '../../hooks/useFocusSpeech';
import { useAppDispatch, useAppSelector } from '../../store';
import { logoutUser, toggleVoiceFeedback } from '../../store/authSlice';
import { resetBooking } from '../../store/bookingSlice';

export function Navbar() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { isAuthenticated, currentUser, voiceFeedbackEnabled } = useAppSelector(
        (state) => state.auth
    );

    const handleToggleVoice = () => {
        const nextState = !voiceFeedbackEnabled;
        dispatch(toggleVoiceFeedback());
        if (nextState) {
            announceSpeech('Lectura por voz al tabular activada.', true);
        } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    };

    const handleLogout = async () => {
        await dispatch(logoutUser());
        dispatch(resetBooking());
        announceSpeech('Sesión cerrada correctamente.', voiceFeedbackEnabled);
        navigate('/login');
    };

    return (
        <header className="navbar">
            <div className="navbar-inner">
                <div className="navbar-brand-group">
                    <img
                        src={poliLogo}
                        alt="Logo Politécnico Grancolombiano"
                        className="navbar-university-logo"
                    />
                    <span className="navbar-divider" aria-hidden="true" />
                    <NavLink
                        to={isAuthenticated ? '/' : '/login'}
                        className="navbar-brand"
                        aria-label="IPS Example, ir al inicio"
                    >
                        IPS Example
                    </NavLink>
                </div>

                <nav aria-label="Navegación principal">
                    <ul className="navbar-links">
                        {isAuthenticated && (
                            <>
                                <li>
                                    <NavLink
                                        to="/"
                                        end
                                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                    >
                                        Inicio
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/book"
                                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                    >
                                        Agendar Cita
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        to="/appointments"
                                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                                    >
                                        Mis Citas
                                    </NavLink>
                                </li>
                            </>
                        )}

                        <li>
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleToggleVoice}
                                aria-pressed={voiceFeedbackEnabled}
                            >
                                {voiceFeedbackEnabled ? 'Voz al tabular: Activada' : 'Voz al tabular: Silenciada'}
                            </button>
                        </li>

                        {isAuthenticated && (
                            <li>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={handleLogout}
                                    aria-label={`Cerrar sesión de ${currentUser?.fullName ?? 'paciente'}`}
                                >
                                    Cerrar Sesión
                                </button>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
