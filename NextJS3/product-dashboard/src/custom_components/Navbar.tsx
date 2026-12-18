"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import Button from "./Button"
import ThemeToggle from "./ThemeToggle"

export default function Navbar() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState<boolean>(false)

    const links = [
        { name: "Home", href: "/" },
        { name: "Products", href: "/products" },
        { name: "About", href: "/about" },
        { name: "Help", href: "/help" }
    ]

    return (
        <nav className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">

                <Button
                    variant="secondary"
                    className="md:hidden"
                    aria-expanded={menuOpen}
                    aria-controls="nav-links"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "Close Menu" : "Menu"}
                </Button>

                <div
                    id="nav-links"
                    className={`${menuOpen ? "flex" : "hidden"} order-3 w-full flex-col gap-2 md:order-none md:flex md:w-auto md:flex-row md:items-center`}
                >
                    {
                        links.map((link) => {
                            const active = pathname === link.href ||
                                (link.href !== "/" && pathname.startsWith(link.href + "/"))

                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMenuOpen(false)}
                                    className={`rounded-md px-3 py-2 text-sm font-medium ${active ? "bg-brand text-white hover:bg-brand-dark" : "text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700"}`}
                                >
                                    {link.name}
                                </Link>
                            )
                        })
                    }
                </div>

                <div className="ml-auto">
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    )
}
