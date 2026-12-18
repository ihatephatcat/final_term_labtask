"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import type { Product } from "../types/product"
import { getErrorMessage } from "../utils/error"
import ErrorAlert from "../custom_components/ErrorAlert"
import SkeletonCards from "../custom_components/SkeletonCards"

export default function Home() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get("http://localhost:4000/products")
                setProducts(response.data.data)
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

    const totalProducts = products.length
    const activeProducts = products.filter((p) => p.isActive).length
    const totalStock = products.reduce((total, p) => total + p.stock, 0)

    const stats = [
        { label: "Total Products", value: totalProducts },
        { label: "Active Products", value: activeProducts },
        { label: "Total Stock", value: totalStock }
    ]

    return (
        <>
            <h1 className="mb-6 text-2xl font-semibold tracking-tight text-brand sm:text-3xl dark:text-gray-100">
                Product Inventory Dashboard
            </h1>

            {
                loading ? (
                    <SkeletonCards />
                ) : errorMsg ? (
                    <ErrorAlert message={errorMsg} />
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        {
                            stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900"
                                >
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                        {stat.label}
                                    </p>

                                    <p className="mt-3 text-3xl font-semibold tracking-tight">
                                        {stat.value}
                                    </p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}
