"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../types/product"
import ProductForm from "./ProductForm"
import type { ProductFormData } from "./ProductForm"
import ErrorAlert from "./ErrorAlert"
import SkeletonCards from "./SkeletonCards"
import { getErrorMessage } from "../utils/error"

type EditProductProps = {
    id: string
}

export default function EditProductClient({ id }: EditProductProps) {
    const router = useRouter()

    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")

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

    async function updateProduct(data: ProductFormData) {
        setErrorMsg("")

        const productData = {
            name: data.name.trim(),
            description: data.description.trim() || null,
            price: Number(data.price),
            stock: Number(data.stock),
            category: data.category.trim(),
            isActive: data.isActive ?? true
        }

        try {
            await axios.put(`http://localhost:4000/products/${id}`, productData)
            router.push(`/products/${id}`)
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    if (loading) {
        return <SkeletonCards />
    }

    if (!product) {
        return (
            <>
                <ErrorAlert message={errorMsg || "Product not found"} />

                <Link href="/products" className="text-brand hover:underline dark:text-blue-400">
                    Back to products
                </Link>
            </>
        )
    }

    const initialValues: ProductFormData = {
        name: product.name,
        description: product.description ?? "",
        price: String(product.price),
        stock: String(product.stock),
        category: product.category,
        isActive: product.isActive
    }

    return (
        <>
            <h1 className="mb-4 text-2xl font-bold">Edit Product</h1>

            <ProductForm
                initialValues={initialValues}
                onSubmit={updateProduct}
            />

            <div className="max-w-lg">
                <ErrorAlert message={errorMsg} />
            </div>

            <Link
                href={`/products/${id}`}
                className="mt-4 inline-block text-brand hover:underline dark:text-blue-400"
            >
                Back to product details
            </Link>
        </>
    )
}
