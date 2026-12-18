"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../types/product"
import ProductForm from "./ProductForm"
import type { ProductFormData } from "./ProductForm"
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
        return <p>Loading...</p>
    }

    if (!product) {
        return (
            <>
                <p>{errorMsg || "Product not found"}</p>
                <Link href="/products" className="underline">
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
            <h1>Edit Product</h1>

            <ProductForm
                initialValues={initialValues}
                onSubmit={updateProduct}
            />

            <p className="text-red-600">{errorMsg}</p>

            <Link href={`/products/${id}`} className="underline">
                Back to product details
            </Link>
        </>
    )
}
