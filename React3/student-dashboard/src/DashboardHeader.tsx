import { useContext } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'

interface HeaderProps {
    title: string,
    tagline: string,
    favoriteCount: number
}

export default function DashboardHeader({
    title,
    tagline,
    favoriteCount
}: HeaderProps) {

    const themeContext = useContext(ThemeContext)

    if (!themeContext) {
        throw new Error(
            "DashboardHeader must be inside ThemeProvider"
        )
    }

    const { theme, toggleTheme } = themeContext

    return (
        <header className="dashboardHeader">

            <h1>{title}</h1>

            <p>{tagline}</p>

            <div className="favoriteCount">
                ★ Favorites: {favoriteCount}
            </div>

            <button
                type="button"
                className="themeToggle"
                onClick={toggleTheme}
            >
                {theme === "light"
                    ? "☾ Dark Mode"
                    : "☀ Light Mode"}
            </button>

            <nav>
                <a href="#overview">Overview</a>
                <a href="#students">Students</a>
            </nav>

        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    favoriteCount: PropTypes.number.isRequired
}