"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import type { Product } from "../../types/product"
import ProductCard from "../../custom_components/ProductCard"
import { getErrorMessage } from "../../utils/error"

export default function Products() {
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

    return (
        <>
            <h1>Products</h1>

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