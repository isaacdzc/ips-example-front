import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { BookingSummaryStep } from '../components/booking/BookingSummaryStep';
import { DateTimeStep } from '../components/booking/DateTimeStep';
import { SpecialtyDoctorStep } from '../components/booking/SpecialtyDoctorStep';
import { AccessibleButton } from '../components/ui/AccessibleButton';
import { AppointmentCard } from '../components/ui/AppointmentCard';
import { StepProgressBar } from '../components/ui/StepProgressBar';
import { announceSpeech } from '../hooks/useFocusSpeech';
import { useAppDispatch, useAppSelector } from '../store';
import {
    confirmBooking,
    fetchDoctorsBySpecialty,
    resetBooking,
    selectDoctor,
    selectSlot,
    selectSpecialty,
    setBookingPhase,
    setPatientNotes,
} from '../store/bookingSlice';
import type { SpecialtyArea, StepItem } from '../types';

const BOOKING_STEPS: StepItem[] = [
    { stepNumber: 1, label: 'Especialidad y médico' },
    { stepNumber: 2, label: 'Fecha y horario' },
    { stepNumber: 3, label: 'Confirmación' },
];

export function BookAppointmentPage() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { currentUser, voiceFeedbackEnabled } = useAppSelector((state) => state.auth);
    const {
        phase,
        selectedSpecialty,
        selectedDoctorId,
        selectedSlotId,
        patientNotes,
        availableDoctors,
        doctorsStatus,
        submitStatus,
        errorMessage,
    } = useAppSelector((state) => state.booking);
    const appointments = useAppSelector((state) => state.appointments.items);

    useEffect(() => {
        if (selectedSpecialty && doctorsStatus === 'idle') {
            dispatch(fetchDoctorsBySpecialty(selectedSpecialty));
        }
    }, [selectedSpecialty, doctorsStatus, dispatch]);

    const selectedDoctor =
        availableDoctors.find((doc) => doc.id === selectedDoctorId) ?? null;
    const selectedSlot =
        selectedDoctor?.slots.find((slot) => slot.id === selectedSlotId) ?? null;

    const currentStepNumber =
        phase === 'selection' ? 1 : phase === 'slot' ? 2 : 3;

    const handleSpecialtyChange = (specialty: SpecialtyArea) => {
        dispatch(selectSpecialty(specialty));
        dispatch(fetchDoctorsBySpecialty(specialty));
    };

    const handleConfirmBooking = async () => {
        if (!currentUser || !selectedDoctor || !selectedSlot) {
            return;
        }

        const resultAction = await dispatch(
            confirmBooking({
                patientId: currentUser.id,
                doctorId: selectedDoctor.id,
                doctorName: selectedDoctor.fullName,
                specialtyArea: selectedDoctor.specialtyArea,
                specialtyName: selectedDoctor.specialtyName,
                location: selectedDoctor.location,
                date: selectedSlot.date,
                dateLabel: selectedSlot.dateLabel,
                time: selectedSlot.time,
                notes: patientNotes.trim(),
            })
        );

        if (confirmBooking.fulfilled.match(resultAction)) {
            const successMsg = `Cita confirmada con ${selectedDoctor.fullName} para el ${selectedSlot.dateLabel} a las ${selectedSlot.time}.`;
            toast.success(successMsg);
            announceSpeech(successMsg, voiceFeedbackEnabled);
        } else if (confirmBooking.rejected.match(resultAction)) {
            const failMsg =
                resultAction.payload ?? 'No se pudo confirmar la cita. Intente nuevamente.';
            toast.error(failMsg);
            announceSpeech(`Error al confirmar cita. ${failMsg}`, voiceFeedbackEnabled);
        }
    };

    const latestConfirmedAppointment = appointments[0];

    return (
        <div className="form-container" style={{ maxWidth: '54rem' }}>
            <h1 style={{ marginBottom: '1rem' }}>Agendar cita médica</h1>

            <StepProgressBar steps={BOOKING_STEPS} currentStep={currentStepNumber} />

            <div className="card">
                {phase === 'selection' && (
                    <SpecialtyDoctorStep
                        selectedSpecialty={selectedSpecialty}
                        selectedDoctorId={selectedDoctorId}
                        doctors={availableDoctors}
                        isLoadingDoctors={doctorsStatus === 'loading'}
                        errorMessage={errorMessage}
                        onSelectSpecialty={handleSpecialtyChange}
                        onSelectDoctor={(doctorId) => dispatch(selectDoctor(doctorId))}
                        onNext={() => {
                            dispatch(setBookingPhase('slot'));
                            announceSpeech('Paso 2: Seleccione fecha y horario.', voiceFeedbackEnabled);
                        }}
                    />
                )}

                {phase === 'slot' && selectedDoctor && (
                    <DateTimeStep
                        doctor={selectedDoctor}
                        selectedSlotId={selectedSlotId}
                        patientNotes={patientNotes}
                        onSelectSlot={(slotId) => dispatch(selectSlot(slotId))}
                        onChangeNotes={(notes) => dispatch(setPatientNotes(notes))}
                        onBack={() => dispatch(setBookingPhase('selection'))}
                        onNext={() => {
                            dispatch(setBookingPhase('review'));
                            announceSpeech('Paso 3: Revise y confirme su cita.', voiceFeedbackEnabled);
                        }}
                    />
                )}

                {phase === 'review' && currentUser && selectedDoctor && selectedSlot && (
                    <BookingSummaryStep
                        patientName={currentUser.fullName}
                        doctor={selectedDoctor}
                        slot={selectedSlot}
                        patientNotes={patientNotes}
                        isSubmitting={submitStatus === 'loading'}
                        errorMessage={errorMessage}
                        onBack={() => dispatch(setBookingPhase('slot'))}
                        onConfirm={handleConfirmBooking}
                    />
                )}

                {phase === 'confirmed' && (
                    <section aria-labelledby="booking-confirmed-heading">
                        <div className="alert-banner alert-success" role="status">
                            Su cita médica ha sido agendada exitosamente.
                        </div>
                        <h2 id="booking-confirmed-heading">Comprobante de cita confirmada</h2>

                        {latestConfirmedAppointment && (
                            <div style={{ margin: '1.25rem 0' }}>
                                <AppointmentCard appointment={latestConfirmedAppointment} />
                            </div>
                        )}

                        <div className="actions-row">
                            <AccessibleButton
                                variant="secondary"
                                onClick={() => dispatch(resetBooking())}
                            >
                                Agendar otra cita
                            </AccessibleButton>

                            <AccessibleButton
                                variant="primary"
                                onClick={() => {
                                    dispatch(resetBooking());
                                    navigate('/appointments');
                                }}
                            >
                                Ir a Mis Citas
                            </AccessibleButton>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
