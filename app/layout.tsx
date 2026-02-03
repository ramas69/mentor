import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Vers le Vert - Maïeutique IA",
    description: "L'accompagnement scolaire socratique pour Fatoumata",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" suppressHydrationWarning>
            <body suppressHydrationWarning>{children}</body>
        </html>
    );
}
