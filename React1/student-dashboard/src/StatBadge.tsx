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