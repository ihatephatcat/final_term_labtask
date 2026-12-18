type RenderInfoProps = {
    label: string
}

export default function RenderInfo({ label }: RenderInfoProps) {
    const renderedAt = new Date().toISOString()

    return (
        <div className="mb-5 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <p className="mb-1 text-sm font-semibold">
                {label}
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-400">
                Rendered at (UTC): {renderedAt}
            </p>
        </div>
    )
}
