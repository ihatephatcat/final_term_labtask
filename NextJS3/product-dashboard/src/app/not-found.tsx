import Link from "next/link"

export default function NotFound() {
    return (
        <div className="mx-auto max-w-lg rounded-lg border border-gray-200 bg-white p-8 text-center dark:border-gray-800 dark:bg-gray-900">
            <h1 className="mb-2 text-3xl font-semibold tracking-tight">
                404 - Page Not Found
            </h1>

            <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                The requested resource was not found.
            </p>

            <Link
                href="/products"
                className="inline-block rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark dark:bg-gray-100 dark:text-gray-950 dark:hover:bg-gray-300"
            >
                Back to products
            </Link>
        </div>
    )
}
