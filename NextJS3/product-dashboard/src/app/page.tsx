"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import type { Product } from "../types/product"
import { getErrorMessage } from "../utils/error"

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

    return (
        <>
            <h1 className="text-3xl font-bold text-brand dark:text-blue-400">
                Product Inventory Dashboard
            </h1>

            <p>Manage your products in one place.</p>

            {
                loading ? (
                    <p>Loading...</p>
                ) : errorMsg ? (
                    <p>{errorMsg}</p>
                ) : (
                    <>
                        <p>Total Products: {totalProducts}</p>
                        <p>Active Products: {activeProducts}</p>
                        <p>Total Stock: {totalStock}</p>
                    </>
                )
            }
        </>
    )
}
