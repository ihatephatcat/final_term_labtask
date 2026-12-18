import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <h1 className="mb-2 text-2xl font-bold">404 - Page Not Found</h1>

            <p className="mb-4 text-gray-600 dark:text-gray-300">
                The requested resource was not found.
            </p>

            <Link href="/products" className="text-brand hover:underline dark:text-blue-400">
                Back to products
            </Link>
        </>
    )
}
