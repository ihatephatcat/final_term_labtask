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

    const inputStyle = "w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800"
    const labelStyle = "mb-1 block text-sm font-medium"

    return (
        <form className="max-w-lg space-y-4 rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900" noValidate onSubmit={async (e) => {
            e.preventDefault()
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
                <input className={inputStyle} type="text" id="name"
                    value={formData.name}
                    onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value })
                    }}
                />
            </div>

            <div>
                <label className={labelStyle} htmlFor="description">Description (optional)</label>
                <input className={inputStyle} type="text" id="description"
                    value={formData.description}
                    onChange={(e) => {
                        setFormData({ ...formData, description: e.target.value })
                    }}
                />
            </div>

            <div>
                <label className={labelStyle} htmlFor="price">Price</label>
                <input className={inputStyle} type="number" step="any" id="price"
                    value={formData.price}
                    onChange={(e) => {
                        setFormData({ ...formData, price: e.target.value })
                    }}
                />
            </div>

            <div>
                <label className={labelStyle} htmlFor="stock">Stock (optional)</label>
                <input className={inputStyle} type="number" id="stock"
                    value={formData.stock}
                    onChange={(e) => {
                        setFormData({ ...formData, stock: e.target.value })
                    }}
                />
            </div>

            <div>
                <label className={labelStyle} htmlFor="category">Category</label>
                <input className={inputStyle} type="text" id="category"
                    value={formData.category}
                    onChange={(e) => {
                        setFormData({ ...formData, category: e.target.value })
                    }}
                />
            </div>

            <div className="flex items-center gap-2">
                <input
                    className="h-4 w-4 accent-brand"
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

            <Button type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit"}
            </Button>
        </form>
    )
}
