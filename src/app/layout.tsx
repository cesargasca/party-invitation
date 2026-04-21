import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Party RSVP App",
  description: "Invitaciones familiares con RSVP y panel administrativo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

