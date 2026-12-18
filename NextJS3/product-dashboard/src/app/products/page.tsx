"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import Link from "next/link"
import type { Product } from "../../types/product"
import ProductCard from "../../custom_components/ProductCard"
import Button from "../../custom_components/Button"
import ErrorAlert from "../../custom_components/ErrorAlert"
import SkeletonCards from "../../custom_components/SkeletonCards"
import { getErrorMessage } from "../../utils/error"

export default function Products() {
    const [products, setProducts] = useState<Product[]>([])
    const [categories, setCategories] = useState<string[]>([])
    const [keyword, setKeyword] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(true)
    const [errorMsg, setErrorMsg] = useState<string>("")
    const [toggleError, setToggleError] = useState<string>("")
    const [deleteError, setDeleteError] = useState<string>("")

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get("http://localhost:4000/products")
                const data: Product[] = response.data.data

                setProducts(data)
                setCategories([...new Set(data.map((p) => p.category))])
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

    async function searchProducts() {
        setLoading(true)
        setErrorMsg("")

        try {
            let url = "http://localhost:4000/products"

            if (keyword.trim() !== "") {
                url = `http://localhost:4000/products/search?keyword=${encodeURIComponent(keyword.trim())}`
            }

            const response = await axios.get(url)
            const data: Product[] = response.data.data

            setProducts(data)

            if (keyword.trim() === "") {
                setCategories([...new Set(data.map((p) => p.category))])
            }
        }
        catch (error) {
            setErrorMsg(getErrorMessage(error))
        }
        finally {
            setLoading(false)
        }
    }

    async function toggleProduct(id: number) {
        setToggleError("")

        try {
            const response = await axios.patch(`http://localhost:4000/products/${id}/toggle`)
            const updatedProduct: Product = response.data.data

            setProducts((previous) => previous.map((p) => (
                p.id === id ? updatedProduct : p
            )))
        }
        catch (error) {
            setToggleError(getErrorMessage(error))
        }
    }

    async function deleteProduct(id: number) {
        setDeleteError("")

        const confirmed = window.confirm("Are you sure you want to delete this product?")

        if (!confirmed) {
            return
        }

        try {
            await axios.delete(`http://localhost:4000/products/${id}`)

            setProducts((previous) => previous.filter((p) => p.id !== id))
        }
        catch (error) {
            setDeleteError(getErrorMessage(error))
        }
    }

    return (
        <>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-bold">Products</h1>

                <Link
                    href="/products/new"
                    className="rounded-md bg-brand px-3 py-2 text-sm font-medium text-white hover:bg-brand-dark"
                >
                    Add Product
                </Link>
            </div>

            <form className="mb-4 flex flex-wrap items-center gap-2" onSubmit={(e) => {
                e.preventDefault()
                searchProducts()
            }}>
                <label htmlFor="keyword" className="text-sm font-medium">
                    Search:
                </label>

                <input
                    id="keyword"
                    type="text"
                    className="rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />

                <Button type="submit" disabled={loading}>
                    Search
                </Button>
            </form>

            <div className="mb-4">
                <p className="mb-2 font-medium">Categories:</p>

                <div className="flex flex-wrap gap-2">
                    {
                        categories.map((category) => (
                            <Link
                                key={category}
                                href={`/products/category/${encodeURIComponent(category)}`}
                                className="rounded-md bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
                            >
                                {category}
                            </Link>
                        ))
                    }
                </div>
            </div>

            <ErrorAlert message={toggleError} />
            <ErrorAlert message={deleteError} />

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
                                <ProductCard
                                    key={p.id}
                                    product={p}
                                    onToggle={toggleProduct}
                                    onDelete={deleteProduct}
                                />
                            ))
                        }
                    </div>
                )
            }
        </>
    )
}
