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
    const [submitted, setSubmitted] = useState<boolean>(false)

    const invalidPrice = submitted && (
        price === "" ||
        Number(price) <= 0 ||
        !Number.isFinite(Number(price))
    )

    const invalidStock = submitted && (
        Number(stock) < 0 ||
        !Number.isInteger(Number(stock))
    )

    function inputStyle(invalid: boolean) {
        return `w-full rounded-md border bg-gray-50 px-3 py-2.5 text-sm outline-none focus:ring-2 dark:bg-gray-950 ${
            invalid
                ? "border-red-500 focus:ring-red-100 dark:focus:ring-red-950"
                : "border-gray-200 focus:border-gray-500 focus:ring-gray-200 dark:border-gray-700 dark:focus:border-gray-400 dark:focus:ring-gray-700"
        }`
    }

    return (
        <form className="space-y-5 rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900" noValidate onSubmit={async (e) => {
            e.preventDefault()
            setSubmitted(true)
            setSubmitting(true)

            try {
                await onUpdate(Number(price), Number(stock))
            }
            finally {
                setSubmitting(false)
            }
        }}>
            <div>
                <label className="mb-1.5 block text-sm font-medium" htmlFor="updatePrice">
                    Price
                </label>

                <input
                    className={inputStyle(invalidPrice)}
                    type="number"
                    step="any"
                    id="updatePrice"
                    aria-invalid={invalidPrice}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
            </div>

            <div>
                <label className="mb-1.5 block text-sm font-medium" htmlFor="updateStock">
                    Stock
                </label>

                <input
                    className={inputStyle(invalidStock)}
                    type="number"
                    id="updateStock"
                    aria-invalid={invalidStock}
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                />
            </div>

            <div className="border-t border-gray-200 pt-4 dark:border-gray-800">
                <Button type="submit" disabled={submitting}>
                    {submitting ? "Updating..." : "Update"}
                </Button>
            </div>
        </form>
    )
}
