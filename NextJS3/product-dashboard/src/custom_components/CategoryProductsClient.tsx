"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../types/product"
import ProductCard from "./ProductCard"
import ErrorAlert from "./ErrorAlert"
import SkeletonCards from "./SkeletonCards"
import { getErrorMessage } from "../utils/error"

type CategoryProductsProps = {
    category: string
}

export default function CategoryProductsClient({ category }: CategoryProductsProps) {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get(
                    `http://localhost:4000/products/category/${encodeURIComponent(category)}`
                )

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
    }, [category])

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Category: {category}
                </h1>

                <Link
                    href="/products"
                    className="text-sm text-gray-600 hover:underline dark:text-gray-300"
                >
                    Back to products
                </Link>
            </div>

            {
                loading ? (
                    <SkeletonCards />
                ) : errorMsg ? (
                    <ErrorAlert message={errorMsg} />
                ) : products.length === 0 ? (
                    <p className="rounded-lg border border-gray-200 bg-white p-8 text-center text-sm text-gray-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
                        No products yet
                    </p>
                ) : (
                    <div className="product-grid">
                        {
                            products.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}
