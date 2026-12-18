"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../types/product"
import { getErrorMessage } from "../utils/error"
import PriceStockForm from "./PriceStockForm"

type ProductDetailsProps = {
    id: string
}

export default function ProductDetailsClient({ id }: ProductDetailsProps) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [updateError, setUpdateError] = useState<string>("")

    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get(`http://localhost:4000/products/${id}`)
                setProduct(response.data.data)
            }
            catch (error) {
                setErrorMsg(getErrorMessage(error))
            }
            finally {
                setLoading(false)
            }
        }

        loadProduct()
    }, [id])

    async function updatePriceStock(price: number, stock: number) {
        setUpdateError("")

        try {
            await axios.patch(`http://localhost:4000/products/${id}`, {
                price: price,
                stock: stock
            })

            const response = await axios.get(`http://localhost:4000/products/${id}`)
            setProduct(response.data.data)
        }
        catch (error) {
            setUpdateError(getErrorMessage(error))
        }
    }

    if (loading) {
        return <p>Loading...</p>
    }

    if (errorMsg || !product) {
        return (
            <>
                <p>{errorMsg || "Product not found"}</p>
                <Link href="/products" className="underline">
                    Back to products
                </Link>
            </>
        )
    }

    return (
        <>
            <h1>Product Details</h1>

            <p>ID: {product.id}</p>
            <p>Name: {product.name}</p>
            <p>Description: {product.description === null ? "No description" : product.description}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created At: {product.createdAt}</p>
            <p>Updated At: {product.updatedAt}</p>

            <br />

            <h2>Update Price and Stock</h2>

            <PriceStockForm
                key={`${product.price}-${product.stock}`}
                initialPrice={product.price}
                initialStock={product.stock}
                onUpdate={updatePriceStock}
            />

            <p className="text-red-600">{updateError}</p>

            <br />

            <Link href="/products" className="underline">
                Back to products
            </Link>
        </>
    )
}
