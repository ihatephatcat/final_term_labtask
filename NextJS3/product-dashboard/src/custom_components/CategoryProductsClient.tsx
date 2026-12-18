"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../types/product"
import ProductCard from "./ProductCard"
import { getErrorMessage } from "../utils/error"

type CategoryProps = {
    category: string
}

export default function CategoryProductsClient({ category }: CategoryProps) {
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
            <h1>Category: {category}</h1>

            <Link href="/products" className="underline">
                Back to products
            </Link>

            {
                loading ? (
                    <p>Loading...</p>
                ) : errorMsg ? (
                    <p>{errorMsg}</p>
                ) : products.length === 0 ? (
                    <p>No products yet</p>
                ) : (
                    <div className="product-grid">
                        {
                            products.map((p) => (
                                <ProductCard key={p.id} product={p}></ProductCard>
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}