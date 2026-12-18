"use client"

import { useState } from "react"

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

    return (
        <form noValidate onSubmit={async (e) => {
            e.preventDefault()
            setSubmitting(true)

            try {
                await onSubmit(formData)
            }
            finally {
                setSubmitting(false)
            }
        }}>
            <label htmlFor="name">Name: </label>
            <input className="border" type="text" id="name"
                value={formData.name}
                onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value })
                }}
            />
            <br />

            <label htmlFor="description">Description: </label>
            <input className="border" type="text" id="description"
                value={formData.description}
                onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value })
                }}
            />
            <br />

            <label htmlFor="price">Price: </label>
            <input className="border" type="number" step="any" id="price"
                value={formData.price}
                onChange={(e) => {
                    setFormData({ ...formData, price: e.target.value })
                }}
            />
            <br />

            <label htmlFor="stock">Stock: </label>
            <input className="border" type="number" id="stock"
                value={formData.stock}
                onChange={(e) => {
                    setFormData({ ...formData, stock: e.target.value })
                }}
            />
            <br />

            <label htmlFor="category">Category: </label>
            <input className="border" type="text" id="category"
                value={formData.category}
                onChange={(e) => {
                    setFormData({ ...formData, category: e.target.value })
                }}
            />
            <br />

            <label htmlFor="isActive">Active: </label>
            <input type="checkbox" id="isActive"
                checked={formData.isActive ?? true}
                onChange={(e) => {
                    setFormData({ ...formData, isActive: e.target.checked })
                }}
            />
            <br />

            <button className="border px-2" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit"}
            </button>
        </form>
    )
}
