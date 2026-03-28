import './globals.css';
import './theme.css';
import Providers from '../components/Providers';

export const viewport = {
    themeColor: '#0a0a0f',
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export const metadata = {
    title: 'Aether | Pro Tracker',
    description: 'Gestiona múltiples cuentas de League of Legends con timer de decay preciso',
    manifest: '/manifest.json',
    appleWebApp: {
        capable: true,
        statusBarStyle: 'black-translucent',
        title: 'Aether',
    },
    formatDetection: {
        telephone: false,
    },
    // Open Graph for SEO
    openGraph: {
        title: 'Aether | Pro Tracker',
        description: 'Gestión de cuentas de LoL con visualizaciones modernas',
        url: 'https://lol-manager-8bivqdi9t-frankmt00-3495s-projects.vercel.app',
        siteName: 'Aether',
        images: [{ url: '/icon-512.png' }],
        locale: 'es_ES',
        type: 'website',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
