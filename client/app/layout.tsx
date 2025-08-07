import "./globals.css"
import Header from "../components/Header"
import Footer from "../components/Footer"
export const metadata = {
    title: 'Supply Chain',
    description: 'Supply Chain Management System',
}

import { ReactNode } from 'react';

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en">
            <body>
                <Header />
                <main className="container mx-auto p-10">{children}</main>
                <Footer />
            </body>
        </html>
    )
}
