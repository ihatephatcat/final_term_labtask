import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import type { Theme } from './ThemeContext'
import './Theme.css'

interface ThemeProviderProps {
    children: ReactNode
}

export default function ThemeProvider({
    children
}: ThemeProviderProps) {

    const [theme, setTheme] = useState<Theme>("light")

    function toggleTheme() {

        setTheme(previousTheme =>
            previousTheme === "light" ? "dark" : "light"
        )

    }

    useEffect(() => {

        document.documentElement.setAttribute(
            "data-theme",
            theme
        )

    }, [theme])

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>

            {children}

        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired
}