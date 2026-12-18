export default function SkeletonCards() {
    return (
        <div className="product-grid" role="status" aria-label="Loading products">
            {
                Array.from({ length: 6 }, (_, index) => (
                    <div
                        key={index}
                        className="animate-pulse space-y-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900"
                    >
                        <div className="h-6 w-3/4 rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="h-4 w-2/3 rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="h-4 w-full rounded bg-gray-200 dark:bg-gray-700"></div>
                        <div className="h-8 w-1/2 rounded bg-gray-200 dark:bg-gray-700"></div>
                    </div>
                ))
            }
        </div>
    )
}
