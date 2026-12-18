import Link from "next/link"

export default function Rendering() {
    const methods = [
        {
            name: "CSR",
            description: "Client-Side Rendering",
            href: "/rendering/csr"
        },
        {
            name: "SSR",
            description: "Server-Side Rendering",
            href: "/rendering/ssr"
        },
        {
            name: "SSG",
            description: "Static Site Generation",
            href: "/rendering/ssg"
        }
    ]

    return (
        <>
            <h1 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                Rendering Methods
            </h1>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {
                    methods.map((method) => (
                        <Link
                            key={method.href}
                            href={method.href}
                            className="rounded-lg border border-gray-200 bg-white p-5 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:hover:bg-gray-800"
                        >
                            <h2 className="mb-2 text-lg font-semibold">
                                {method.name}
                            </h2>

                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                {method.description}
                            </p>
                        </Link>
                    ))
                }
            </div>
        </>
    )
}
