"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname()

    return (
        <nav className="navbar">
            <Link href="/" className={pathname === "/" ? "active-link" : ""}>
                Home
            </Link>

            <Link href="/products" className={pathname === "/products" || pathname.startsWith("/products/") ? "active-link" : ""}>
                Products
            </Link>

            <Link href="/about" className={pathname === "/about" ? "active-link" : ""}>
                About
            </Link>

            <Link href="/help" className={pathname === "/help" ? "active-link" : ""}>
                Help
            </Link>
        </nav>
    )
}