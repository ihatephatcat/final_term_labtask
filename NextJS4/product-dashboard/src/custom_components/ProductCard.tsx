import type { Product } from "../types/product"
import Link from "next/link"
import Button from "./Button"

type ProductCardProps = {
    product: Product,
    onToggle?: (id: number) => Promise<void>,
    onDelete?: (id: number) => Promise<void>
}

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
    return (
        <div className={`flex h-full min-w-0 flex-col gap-4 rounded-lg border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 ${!product.isActive ? "opacity-75" : ""}`}>

            <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                    <p className="mb-1 text-xs text-gray-500 dark:text-gray-400">
                        {product.category}
                    </p>

                    <h2 className="break-words text-lg font-semibold tracking-tight">
                        {product.name}
                    </h2>
                </div>

                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    product.isActive
                        ? "bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200"
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
                }`}>
                    {product.isActive ? "Active" : "Inactive"}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Price
                    </p>

                    <p className="mt-1 text-xl font-semibold tracking-tight">
                        ${product.price}
                    </p>
                </div>

                <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        Stock
                    </p>

                    <p className="mt-1 text-xl font-semibold tracking-tight">
                        {product.stock}
                    </p>

                    {
                        product.stock < 10 && (
                            <span className="mt-1 inline-block rounded-full bg-red-50 px-2 py-1 text-xs text-red-700 dark:bg-red-950 dark:text-red-200">
                                Low stock
                            </span>
                        )
                    }
                </div>
            </div>

            <p className="break-words text-sm text-gray-600 dark:text-gray-400">
                {product.description === null ? "No description" : product.description}
            </p>

            <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-gray-100 pt-4 dark:border-gray-800">

                <Link
                    href={`/products/${product.id}`}
                    className="mr-auto text-sm font-medium text-brand hover:underline dark:text-gray-100"
                >
                    View details
                </Link>

                {
                    onToggle && (
                        <Button
                            variant="secondary"
                            onClick={() => onToggle(product.id)}
                        >
                            Toggle Active
                        </Button>
                    )
                }

                {
                    onDelete && (
                        <Button
                            variant="danger"
                            onClick={() => onDelete(product.id)}
                        >
                            Delete
                        </Button>
                    )
                }
            </div>
        </div>
    )
}
