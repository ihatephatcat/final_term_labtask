import { useContext } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import { StudentContext } from './StudentContext'

interface HeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({
    title,
    tagline
}: HeaderProps) {

    const themeContext = useContext(ThemeContext)
    const studentContext = useContext(StudentContext)

    if (!themeContext) {
        throw new Error(
            "DashboardHeader must be inside ThemeProvider"
        )
    }

    if (!studentContext) {
        throw new Error(
            "DashboardHeader must be inside StudentProvider"
        )
    }

    const { theme, toggleTheme } = themeContext
    const { favorites } = studentContext

    return (
        <header className="dashboardHeader">

            <h1>{title}</h1>

            <p>{tagline}</p>

            <div className="favoriteCount">
                ★ Favorites: {favorites.length}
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
    tagline: PropTypes.string.isRequired
}