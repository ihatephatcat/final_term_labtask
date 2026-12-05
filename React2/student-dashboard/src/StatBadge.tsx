import PropTypes from 'prop-types'

interface StatBadgeProps {
    label: string,
    value: string | number
}

export default function StatBadge({
    label,
    value
}: StatBadgeProps) {
    return (
        <div className="statBadge">
            <span className="statLabel">{label}: </span>
            <strong className="statValue">{value}</strong>
        </div>
    )
}

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,

    value: PropTypes.oneOfType([
        PropTypes.string,
        PropTypes.number
    ]).isRequired
}