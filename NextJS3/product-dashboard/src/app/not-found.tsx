import Link from "next/link"

export default function NotFound() {
    return (
        <>
            <h1>404 - Page Not Found</h1>
            <p>The requested resource was not found.</p>

            <Link href="/products" className="underline">
                Back to products
            </Link>
        </>
    )
}