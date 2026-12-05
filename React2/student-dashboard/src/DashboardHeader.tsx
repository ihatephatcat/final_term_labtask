import PropTypes from 'prop-types'

interface HeaderProps {
    title: string,
    tagline: string
}

export default function DashboardHeader({ title, tagline }: HeaderProps) {
    return (
        <header className="dashboardHeader">
            <h1>{title}</h1>
            <p>{tagline}</p>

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