"use client"

import { useState } from "react"

type PriceStockFormProps = {
    initialPrice: number | string,
    initialStock: number,
    onUpdate: (price: number, stock: number) => Promise<void>
}

export default function PriceStockForm({ initialPrice, initialStock, onUpdate }: PriceStockFormProps) {
    const [price, setPrice] = useState<string>(String(initialPrice))
    const [stock, setStock] = useState<string>(String(initialStock))
    const [submitting, setSubmitting] = useState<boolean>(false)

    return (
        <form noValidate onSubmit={async (e) => {
            e.preventDefault()
            setSubmitting(true)

            try {
                await onUpdate(Number(price), Number(stock))
            }
            finally {
                setSubmitting(false)
            }
        }}>
            <label htmlFor="updatePrice">Price: </label>
            <input
                className="border"
                type="number"
                step="any"
                id="updatePrice"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />
            <br />

            <label htmlFor="updateStock">Stock: </label>
            <input
                className="border"
                type="number"
                id="updateStock"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
            />
            <br />

            <button className="border px-2" type="submit" disabled={submitting}>
                {submitting ? "Updating..." : "Update"}
            </button>
        </form>
    )
}
