"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import Link from "next/link"
import ProductForm from "../../../custom_components/ProductForm"
import type { ProductFormData } from "../../../custom_components/ProductForm"
import ErrorAlert from "../../../custom_components/ErrorAlert"
import { getErrorMessage } from "../../../utils/error"

type ProductInput = {
    name: string,
    description?: string,
    price: number,
    stock?: number,
    category: string,
    isActive?: boolean
}

export default function NewProduct() {
    const router = useRouter()
    const [errorMsg, setErrorMsg] = useState<string>("")

    const initialValues: ProductFormData = {
        name: "",
        description: "",
        price: "",
        stock: "",
        category: "",
        isActive: undefined
    }

    async function createProduct(data: ProductFormData) {
        setErrorMsg("")

        const product: ProductInput = {
            name: data.name.trim(),
            price: Number(data.price),
            category: data.category.trim()
        }

        if (data.description.trim() !== "") {
            product.description = data.description.trim()
        }

        if (data.stock !== "") {
            product.stock = Number(data.stock)
        }

        if (data.isActive !== undefined) {
            product.isActive = data.isActive
        }

        try {
            await axios.post("http://localhost:4000/products", product)
            router.push("/products")
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
    }

    return (
        <>
            <h1 className="mb-4 text-2xl font-bold">Add Product</h1>

            <ProductForm
                initialValues={initialValues}
                onSubmit={createProduct}
            />

            <div className="max-w-lg">
                <ErrorAlert message={errorMsg} />
            </div>

            <Link
                href="/products"
                className="mt-4 inline-block text-brand hover:underline dark:text-blue-400"
            >
                Back to products
            </Link>
        </>
    )
}
