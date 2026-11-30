import type { Metadata, Viewport } from 'next';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './globals.css';
export const metadata: Metadata = {title:'Ludo Crown V2 | لودو كراون',description:'لعبة لودو عربية بواجهة ملكية وحركة واقعية'};
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:'#17122d'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="ar" dir="rtl"><body>{children}</body></html>}