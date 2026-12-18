"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
    const pathname = usePathname()

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" }
    ]

    return (
        <nav className="flex flex-wrap items-center gap-5 border-b border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
            {
                links.map((link) => {
                    const active = pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href + "/"))

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-brand text-white hover:bg-brand-dark" : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"}`}
                        >
                            {link.name}
                        </Link>
                    )
                })
            }
        </nav>
    )
}
