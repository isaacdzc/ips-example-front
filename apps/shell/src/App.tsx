import { Component, lazy, Suspense, type ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useFocusSpeech } from '@ips/shared-ui';
import { MainLayout } from './components/layout/MainLayout';
import { ProtectedRoute } from './components/layout/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { useAppSelector } from './store';

const Booking = lazy(() => import('agendamiento/App'));
const Appointments = lazy(() => import('citas/App'));

class RemoteBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }

  render() {
    if (this.state.failed) {
      return (
        <div className="card" role="alert">
          <h1>Módulo no disponible</h1>
          <p>Este servicio no está disponible en este momento. Las demás secciones siguen funcionando.</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>Volver a intentar</button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const { currentUser, voiceFeedbackEnabled } = useAppSelector((state) => state.auth);
  useFocusSpeech(voiceFeedbackEnabled);

  const remote = (component: 'booking' | 'appointments') => {
    if (!currentUser) return null;
    const props = { user: currentUser, voiceFeedbackEnabled };
    return (
      <RemoteBoundary key={component}>
        <Suspense fallback={<p role="status">Cargando módulo...</p>}>
          {component === 'booking' ? <Booking {...props} /> : <Appointments {...props} />}
        </Suspense>
      </RemoteBoundary>
    );
  };

  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors closeButton />
      <MainLayout>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/book" element={remote('booking')} />
            <Route path="/appointments" element={remote('appointments')} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
