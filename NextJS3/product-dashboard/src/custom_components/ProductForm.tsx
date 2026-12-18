"use client"

import { useState } from "react"
import Button from "./Button"

export type ProductFormData = {
    name: string,
    description: string,
    price: string,
    stock: string,
    category: string,
    isActive: boolean | undefined
}

type ProductFormProps = {
    initialValues: ProductFormData,
    onSubmit: (data: ProductFormData) => Promise<void>
}

export default function ProductForm({ initialValues, onSubmit }: ProductFormProps) {
    const [formData, setFormData] = useState<ProductFormData>(initialValues)
    const [submitting, setSubmitting] = useState<boolean>(false)
    const [submitted, setSubmitted] = useState<boolean>(false)

    const invalidName = submitted && formData.name.trim() === ""

    const invalidPrice = submitted && (
        formData.price === "" ||
        Number(formData.price) <= 0 ||
        !Number.isFinite(Number(formData.price))
    )

    const invalidStock = submitted && formData.stock !== "" && (
        Number(formData.stock) < 0 ||
        !Number.isInteger(Number(formData.stock))
    )

    const invalidCategory = submitted && formData.category.trim() === ""

    function inputStyle(invalid: boolean = false) {
        return `w-full rounded-md border bg-gray-50 px-3 py-2.5 text-sm outline-none focus:ring-2 dark:bg-gray-950 ${
            invalid
                ? "border-red-500 focus:ring-red-100 dark:focus:ring-red-950"
                : "border-gray-200 focus:border-gray-500 focus:ring-gray-200 dark:border-gray-700 dark:focus:border-gray-400 dark:focus:ring-gray-700"
        }`
    }

    const labelStyle = "mb-1.5 block text-sm font-medium"

    return (
        <form className="max-w-xl space-y-5 rounded-lg border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-gray-900" noValidate onSubmit={async (e) => {
            e.preventDefault()
            setSubmitted(true)
            setSubmitting(true)

            try {
                await onSubmit(formData)
            }
            finally {
                setSubmitting(false)
            }
        }}>
            <div>
                <label className={labelStyle} htmlFor="name">Name</label>
                <input
                    className={inputStyle(invalidName)}
                    type="text"
                    id="name"
                    required
                    aria-invalid={invalidName}
                    value={formData.name}
                    onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value })
                    }}
                />
            </div>

            <div>
                <label className={labelStyle} htmlFor="description">
                    Description (optional)
                </label>

                <input
                    className={inputStyle()}
                    type="text"
                    id="description"
                    value={formData.description}
                    onChange={(e) => {
                        setFormData({ ...formData, description: e.target.value })
                    }}
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label className={labelStyle} htmlFor="price">Price</label>
                    <input
                        className={inputStyle(invalidPrice)}
                        type="number"
                        step="any"
                        id="price"
                        required
                        aria-invalid={invalidPrice}
                        value={formData.price}
                        onChange={(e) => {
                            setFormData({ ...formData, price: e.target.value })
                        }}
                    />
                </div>

                <div>
                    <label className={labelStyle} htmlFor="stock">Stock (optional)</label>
                    <input
                        className={inputStyle(invalidStock)}
                        type="number"
                        id="stock"
                        aria-invalid={invalidStock}
                        value={formData.stock}
                        onChange={(e) => {
                            setFormData({ ...formData, stock: e.target.value })
                        }}
                    />
                </div>
            </div>

            <div>
                <label className={labelStyle} htmlFor="category">Category</label>
                <input
                    className={inputStyle(invalidCategory)}
                    type="text"
                    id="category"
                    required
                    aria-invalid={invalidCategory}
                    value={formData.category}
                    onChange={(e) => {
                        setFormData({ ...formData, category: e.target.value })
                    }}
                />
            </div>

            <div className="flex items-center gap-2.5">
                <input
                    className="h-4 w-4 accent-brand dark:accent-gray-200"
                    type="checkbox"
                    id="isActive"
                    checked={formData.isActive ?? true}
                    onChange={(e) => {
                        setFormData({ ...formData, isActive: e.target.checked })
                    }}
                />

                <label htmlFor="isActive" className="text-sm font-medium">
                    Active
                </label>
            </div>

            <div className="border-t border-gray-200 pt-4 dark:border-gray-800">
                <Button type="submit" disabled={submitting}>
                    {submitting ? "Submitting..." : "Submit"}
                </Button>
            </div>
        </form>
    )
}
