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

                <Link href="/products" className="text-sm font-medium text-brand hover:underline dark:text-gray-100">
                    Back to products
                </Link>
            </>
        )
    }

    const labelStyle = "mb-1 text-xs text-gray-500 dark:text-gray-400"

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Product Details
                </h1>

                <Link href="/products" className="text-sm text-gray-600 hover:underline dark:text-gray-300">
                    Back to products
                </Link>
            </div>

            <div className="grid items-start gap-6 lg:grid-cols-2">

                <section className="rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900">
                    <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
                                {product.category}
                            </p>

                            <h2 className="text-xl font-semibold tracking-tight">
                                {product.name}
                            </h2>
                        </div>

                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.isActive ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"}`}>
                            {product.isActive ? "Active" : "Inactive"}
                        </span>
                    </div>

                    <p className="mb-5 break-words text-sm text-gray-600 dark:text-gray-400">
                        {product.description === null ? "No description" : product.description}
                    </p>

                    <div className="mb-5 grid grid-cols-2 gap-4 rounded-md bg-gray-50 p-4 dark:bg-gray-950">
                        <div>
                            <p className={labelStyle}>Price</p>
                            <p className="text-2xl font-semibold tracking-tight">
                                ${product.price}
                            </p>
                        </div>

                        <div>
                            <p className={labelStyle}>Stock</p>
                            <p className="text-2xl font-semibold">
                                {product.stock}
                            </p>

                            {
                                product.stock < 10 && (
                                    <span className="mt-1 inline-block rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 dark:bg-red-950 dark:text-red-200">
                                        Low stock
                                    </span>
                                )
                            }
                        </div>
                    </div>

                    <div className="grid gap-4 border-t border-gray-200 pt-4 text-sm dark:border-gray-800">
                        <div>
                            <p className={labelStyle}>Product ID</p>
                            <p>{product.id}</p>
                        </div>

                        <div>
                            <p className={labelStyle}>Created At</p>
                            <p className="break-all">{product.createdAt}</p>
                        </div>

                        <div>
                            <p className={labelStyle}>Updated At</p>
                            <p className="break-all">{product.updatedAt}</p>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                        <Button variant="secondary" onClick={toggleActive}>
                            Toggle Active
                        </Button>

                        <Link
                            href={`/products/${id}/edit`}
                            className="text-sm font-medium text-brand hover:underline dark:text-gray-100"
                        >
                            Edit Product
                        </Link>
                    </div>

                    <ErrorAlert message={toggleError} />
                </section>

                <section>
                    <h2 className="mb-4 text-lg font-semibold">
                        Update Price and Stock
                    </h2>

                    <PriceStockForm
                        key={`${product.price}-${product.stock}`}
                        initialPrice={product.price}
                        initialStock={product.stock}
                        onUpdate={updatePriceStock}
                    />

                    <ErrorAlert message={updateError} />
                </section>
            </div>
        </>
    )
}
