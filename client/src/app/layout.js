import { ReservationProvider } from '@/context/ReservationContext';
import "./globals.css";
import "../styles/animations.css";

export const metadata = {
  title: "Table Reservation System",
  description: "Book your perfect dining experience in just a few steps.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ReservationProvider>
          {children}
        </ReservationProvider>
      </body>
    </html>
  );
}
