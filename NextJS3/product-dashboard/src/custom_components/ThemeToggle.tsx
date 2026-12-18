"use client"

import { useEffect } from "react"
import Button from "./Button"

export default function ThemeToggle() {
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme")

        const darkMode = savedTheme === "dark" ||
            (savedTheme === null && window.matchMedia("(prefers-color-scheme: dark)").matches)

        document.documentElement.classList.toggle("dark", darkMode)
    }, [])

    function toggleTheme() {
        const darkMode = document.documentElement.classList.toggle("dark")

        localStorage.setItem("theme", darkMode ? "dark" : "light")
    }

    return (
        <Button variant="secondary" onClick={toggleTheme}>
            <span className="dark:hidden">Dark Mode</span>
            <span className="hidden dark:inline">Light Mode</span>
        </Button>
    )
}
