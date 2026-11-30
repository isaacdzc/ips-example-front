import type { ReactNode } from 'react';
import { Navbar } from './Navbar';

interface MainLayoutProps {
    children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    return (
        <div className="app-shell">
            <a href="#main-content" className="skip-link">
                Saltar al contenido principal
            </a>

            <Navbar />

            <main id="main-content" className="main-container" tabIndex={-1}>
                {children}
            </main>

            <footer className="footer">
                IPS Example — Portal de Atención Accesible en Salud Visual y Auditiva
            </footer>
        </div>
    );
}
