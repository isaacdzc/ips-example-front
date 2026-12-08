import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppointmentCard } from '@ips/shared-ui';
import type { Appointment } from '@ips/shared-ui';
import { APPOINTMENTS_CHANGED, appointmentsService } from '@ips/mock-api';
import { useAppSelector } from '../store';

export function HomePage() {
    const currentUser = useAppSelector((state) => state.auth.currentUser);
    const [items, setItems] = useState<Appointment[]>([]);
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

    useEffect(() => {
        if (!currentUser) return;
        let active = true;
        const refresh = () => {
            setStatus('loading');
            appointmentsService.getByPatientId(currentUser.id).then(
                (appointments) => { if (active) { setItems(appointments); setStatus('success'); } },
                () => { if (active) setStatus('error'); },
            );
        };
        refresh();
        window.addEventListener(APPOINTMENTS_CHANGED, refresh);
        window.addEventListener('storage', refresh);
        return () => {
            active = false;
            window.removeEventListener(APPOINTMENTS_CHANGED, refresh);
            window.removeEventListener('storage', refresh);
        };
    }, [currentUser]);

    const confirmedAppointments = items.filter((appt) => appt.status === 'CONFIRMED');
    const nextAppointment = confirmedAppointments[0];

    return (
        <div>
            <section className="card" style={{ marginBottom: '1.5rem' }} aria-labelledby="home-heading">
                <h1 id="home-heading">Hola, {currentUser?.fullName}</h1>
                <p style={{ margin: 0 }}>
                    Bienvenido al portal accesible de IPS Example. Seleccione una de las siguientes opciones
                    para agendar o administrar sus citas médicas.
                </p>
            </section>

            <section
                aria-label="Acciones principales"
                className="grid-2"
                style={{ marginBottom: '2rem' }}
            >
                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2>Agendar nueva cita</h2>
                    <p style={{ margin: 0, flex: 1 }}>
                        Seleccione especialidad en salud visual o auditiva, elija profesional y reserve su
                        horario en 3 pasos sencillos.
                    </p>
                    <Link
                        to="/book"
                        className="btn btn-primary"
                    >
                        Ir a Agendar Cita
                    </Link>
                </div>

                <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2>Mis citas programadas</h2>
                    <p style={{ margin: 0, flex: 1 }}>
                        Consulte el detalle de sus citas activas ({confirmedAppointments.length}) o realice
                        una cancelación con confirmación.
                    </p>
                    <Link to="/appointments" className="btn btn-secondary">
                        Ver Mis Citas
                    </Link>
                </div>
            </section>

            <section aria-labelledby="next-appointment-heading">
                <h2 id="next-appointment-heading">Próxima cita confirmada</h2>
                {status === 'loading' ? (
                    <p role="status" aria-live="polite">
                        Cargando información de sus citas...
                    </p>
                ) : status === 'error' ? (
                    <p role="alert">No fue posible cargar sus citas.</p>
                ) : nextAppointment ? (
                    <AppointmentCard appointment={nextAppointment} />
                ) : (
                    <div className="card">
                        <p style={{ margin: 0 }}>
                            Actualmente no tiene citas confirmadas pendientes. Puede programar una desde la
                            opción Agendar Cita.
                        </p>
                    </div>
                )}
            </section>
        </div>
    );
}
