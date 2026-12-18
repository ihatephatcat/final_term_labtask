import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Suspense } from "react"
import Navbar from "../custom_components/Navbar"
import "./globals.css"

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"]
})

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"]
})

export const metadata: Metadata = {
    title: "Product Inventory Dashboard",
    description: "Manage your products in one place."
}

export default function RootLayout({
    children
}: LayoutProps<"/">) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <Suspense fallback={null}>
                    <Navbar />
                </Suspense>

                <main className="page-content">
                    {children}
                </main>
            </body>
        </html>
    )
}
