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
            <h1 className="mb-3 text-2xl font-bold">
                Category: {category}
            </h1>

            <Link
                href="/products"
                className="mb-4 inline-block text-brand hover:underline dark:text-blue-400"
            >
                Back to products
            </Link>

            {
                loading ? (
                    <SkeletonCards />
                ) : errorMsg ? (
                    <ErrorAlert message={errorMsg} />
                ) : products.length === 0 ? (
                    <p>No products yet</p>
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
