"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../types/product"
import { getErrorMessage } from "../utils/error"
import PriceStockForm from "./PriceStockForm"
import Button from "./Button"
import ErrorAlert from "./ErrorAlert"
import SkeletonCards from "./SkeletonCards"

type ProductDetailsProps = {
    id: string
}

export default function ProductDetailsClient({ id }: ProductDetailsProps) {
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [updateError, setUpdateError] = useState<string>("")
    const [toggleError, setToggleError] = useState<string>("")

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

    async function toggleActive() {
        setToggleError("")

        try {
            const response = await axios.patch(`http://localhost:4000/products/${id}/toggle`)
            setProduct(response.data.data)
        }
        catch (error) {
            setToggleError(getErrorMessage(error))
        }
    }

    if (loading) {
        return <SkeletonCards />
    }

    if (errorMsg || !product) {
        return (
            <>
                <ErrorAlert message={errorMsg || "Product not found"} />

                <Link href="/products" className="text-brand hover:underline dark:text-blue-400">
                    Back to products
                </Link>
            </>
        )
    }

    return (
        <>
            <h1 className="mb-4 text-2xl font-bold">Product Details</h1>

            <div className="mb-6 space-y-2 rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
                <p>ID: {product.id}</p>
                <p>Name: {product.name}</p>
                <p>Description: {product.description === null ? "No description" : product.description}</p>
                <p>Price: ${product.price}</p>
                <p>Stock: {product.stock}</p>
                <p>Category: {product.category}</p>

                <div className="flex flex-wrap items-center gap-2">
                    <span>Status:</span>

                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${product.isActive ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}>
                        {product.isActive ? "Active" : "Inactive"}
                    </span>

                    {
                        product.stock < 10 && (
                            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                                Low stock
                            </span>
                        )
                    }
                </div>

                <p className="break-all">Created At: {product.createdAt}</p>
                <p className="break-all">Updated At: {product.updatedAt}</p>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                    <Button variant="secondary" onClick={toggleActive}>
                        Toggle Active
                    </Button>

                    <Link
                        href={`/products/${id}/edit`}
                        className="text-brand hover:underline dark:text-blue-400"
                    >
                        Edit
                    </Link>
                </div>

                <ErrorAlert message={toggleError} />
            </div>

            <h2 className="mb-3 text-lg font-bold">Update Price and Stock</h2>

            <PriceStockForm
                key={`${product.price}-${product.stock}`}
                initialPrice={product.price}
                initialStock={product.stock}
                onUpdate={updatePriceStock}
            />

            <div className="max-w-lg">
                <ErrorAlert message={updateError} />
            </div>

            <Link href="/products" className="mt-4 inline-block text-brand hover:underline dark:text-blue-400">
                Back to products
            </Link>
        </>
    )
}
