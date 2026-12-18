"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../../../types/product"
import ErrorAlert from "../../../custom_components/ErrorAlert"
import { getErrorMessage } from "../../../utils/error"

export default function CSR() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [receivedAt, setReceivedAt] = useState<string>("")

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get("http://localhost:4000/products")

                setProducts(response.data.data)
                setReceivedAt(new Date().toISOString())
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadProducts()
    }, [])

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold tracking-tight">
                    Client-Side Rendering
                </h1>

                <Link
                    href="/rendering"
                    className="text-sm text-gray-600 hover:underline dark:text-gray-300"
                >
                    Back to rendering methods
                </Link>
            </div>

            {
                loading ? (
                    <p>Loading...</p>
                ) : errorMsg ? (
                    <ErrorAlert message={errorMsg} />
                ) : (
                    <>
                        <div className="mb-5 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
                            <p className="mb-1 text-sm font-semibold">CSR</p>

                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                Browser received data at (UTC): {receivedAt}
                            </p>
                        </div>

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
                    </>
                )
            }
        </>
    )
}
