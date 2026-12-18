"use client"

import { useState } from "react"
import Button from "./Button"

type PriceStockFormProps = {
    initialPrice: number | string,
    initialStock: number,
    onUpdate: (price: number, stock: number) => Promise<void>
}

export default function PriceStockForm({ initialPrice, initialStock, onUpdate }: PriceStockFormProps) {
    const [price, setPrice] = useState<string>(String(initialPrice))
    const [stock, setStock] = useState<string>(String(initialStock))
    const [submitting, setSubmitting] = useState<boolean>(false)

    const inputStyle = "w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand dark:border-gray-600 dark:bg-gray-800"

    return (
        <form className="max-w-lg space-y-4 rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-900" noValidate onSubmit={async (e) => {
            e.preventDefault()
            setSubmitting(true)

            try {
                await onUpdate(Number(price), Number(stock))
            }
            finally {
                setSubmitting(false)
            }
        }}>
            <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="updatePrice">
                    Price
                </label>

                <input
                    className={inputStyle}
                    type="number"
                    step="any"
                    id="updatePrice"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium" htmlFor="updateStock">
                    Stock
                </label>

                <input
                    className={inputStyle}
                    type="number"
                    id="updateStock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                />
            </div>

            <Button type="submit" disabled={submitting}>
                {submitting ? "Updating..." : "Update"}
            </Button>
        </form>
    )
}
