import { Suspense } from "react"
import { connection } from "next/server"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../../../types/product"
import RenderInfo from "../../../custom_components/RenderInfo"
import ErrorAlert from "../../../custom_components/ErrorAlert"
import { getErrorMessage } from "../../../utils/error"

export const instant = false

async function SSRProducts() {
    await connection()

    let products: Product[] = []
    let errorMsg = ""

    try {
        const response = await axios.get("http://localhost:4000/products")
        products = response.data.data
    }
    catch (error) {
        errorMsg = getErrorMessage(error)
    }

    return (
        <>
            <RenderInfo label="SSR" />

            {
                errorMsg ? (
                    <ErrorAlert message={errorMsg} />
                ) : (
                    <div className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
                        <h2 className="mb-3 font-semibold">Products</h2>

                        {
                            products.length === 0 ? (
                                <p>No products yet</p>
                            ) : (
                                <ul className="divide-y divide-gray-200 dark:divide-gray-800">
                                    {
                                        products.map((p) => (
                                            <li key={p.id} className="py-3 text-sm">
                                                {p.name}
                                            </li>
                                        ))
                                    }
                                </ul>
                            )
                        }
                    </div>
                )
            }
        </>
    )
}

export default function SSR() {
    return (
        <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Server-Side Rendering
                </h1>

                <Link
                    href="/rendering"
                    className="text-sm text-gray-600 hover:underline dark:text-gray-300"
                >
                    Back to rendering methods
                </Link>
            </div>

            <Suspense fallback={<p>Loading...</p>}>
                <SSRProducts />
            </Suspense>
        </>
    )
}
