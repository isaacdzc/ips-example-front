import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { MainLayout } from './components/layout/MainLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { useFocusSpeech } from './hooks/useFocusSpeech';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { MyAppointmentsPage } from './pages/MyAppointmentsPage';
import { useAppSelector } from './store';

export function App() {
  const voiceFeedbackEnabled = useAppSelector(
    (state) => state.auth.voiceFeedbackEnabled
  );

  useFocusSpeech(voiceFeedbackEnabled);

  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors closeButton />
      <MainLayout>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/book" element={<BookAppointmentPage />} />
            <Route path="/appointments" element={<MyAppointmentsPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;