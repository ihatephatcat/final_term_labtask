import Link from "next/link"

export default function SSG() {
    return (
        <>
            <h1 className="mb-4 text-2xl font-semibold tracking-tight">
                Static Site Generation
            </h1>

            <Link href="/rendering" className="text-sm text-gray-600 hover:underline dark:text-gray-300">
                Back to rendering methods
            </Link>
        </>
    )
}
