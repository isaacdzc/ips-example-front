import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { AppointmentCard } from '../components/ui/AppointmentCard';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import { announceSpeech } from '../hooks/useFocusSpeech';
import { useAppDispatch, useAppSelector } from '../store';
import {
    cancelPatientAppointment,
    clearAppointmentsError,
    fetchPatientAppointments,
} from '../store/appointmentsSlice';
import { resetBooking } from '../store/bookingSlice';
import type { Appointment } from '../types';

export function MyAppointmentsPage() {
    const dispatch = useAppDispatch();
    const { currentUser, voiceFeedbackEnabled } = useAppSelector((state) => state.auth);
    const { items, status, actionStatus, errorMessage } = useAppSelector(
        (state) => state.appointments
    );

    const [appointmentToCancel, setAppointmentToCancel] = useState<Appointment | null>(null);

    useEffect(() => {
        if (currentUser && status === 'idle') {
            dispatch(fetchPatientAppointments(currentUser.id));
        }
    }, [currentUser, status, dispatch]);

    const handleConfirmCancellation = async () => {
        if (!appointmentToCancel) {
            return;
        }

        dispatch(clearAppointmentsError());
        const resultAction = await dispatch(cancelPatientAppointment(appointmentToCancel.id));

        if (cancelPatientAppointment.fulfilled.match(resultAction)) {
            const successMsg = `La cita de ${appointmentToCancel.specialtyName} del ${appointmentToCancel.dateLabel} fue cancelada.`;
            toast.success(successMsg);
            announceSpeech(successMsg, voiceFeedbackEnabled);
            setAppointmentToCancel(null);
        } else if (cancelPatientAppointment.rejected.match(resultAction)) {
            const failMsg =
                resultAction.payload ?? 'No fue posible cancelar la cita seleccionada.';
            toast.error(failMsg);
            announceSpeech(`Error al cancelar la cita. ${failMsg}`, voiceFeedbackEnabled);
        }
    };

    return (
        <div>
            <div
                style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1.5rem',
                }}
            >
                <div>
                    <h1 style={{ marginBottom: '0.25rem' }}>Mis citas médicas</h1>
                    <p style={{ margin: 0 }}>
                        Consulte sus citas programadas o cancele una cita con confirmación previa.
                    </p>
                </div>

                <Link
                    to="/book"
                    className="btn btn-primary"
                    onClick={() => dispatch(resetBooking())}
                >
                    Agendar nueva cita
                </Link>
            </div>

            {errorMessage && (
                <div className="alert-banner alert-error" role="alert">
                    {errorMessage}
                </div>
            )}

            {status === 'loading' ? (
                <p role="status" aria-live="polite">
                    Cargando listado de citas...
                </p>
            ) : items.length === 0 ? (
                <div className="card">
                    <p style={{ margin: 0 }}>
                        Aún no tiene citas registradas en el sistema.
                    </p>
                </div>
            ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {items.map((appointment) => (
                        <AppointmentCard
                            key={appointment.id}
                            appointment={appointment}
                            onRequestCancel={(target) => setAppointmentToCancel(target)}
                            isCancelling={actionStatus === 'loading'}
                        />
                    ))}
                </div>
            )}

            <ConfirmModal
                isOpen={Boolean(appointmentToCancel)}
                title="¿Confirmar cancelación de cita?"
                description={
                    appointmentToCancel
                        ? `Está a punto de cancelar su cita de ${appointmentToCancel.specialtyName} con ${appointmentToCancel.doctorName} programada para el ${appointmentToCancel.dateLabel} a las ${appointmentToCancel.time}. Esta acción no se puede deshacer.`
                        : ''
                }
                confirmLabel="Sí, cancelar cita"
                cancelLabel="No, mantener cita"
                isConfirming={actionStatus === 'loading'}
                onConfirm={handleConfirmCancellation}
                onCancel={() => setAppointmentToCancel(null)}
            />
        </div>
    );
}
