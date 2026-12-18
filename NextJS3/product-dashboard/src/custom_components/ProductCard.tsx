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
        <div className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 ${!product.isActive ? "opacity-75" : ""}`}>
            <h2 className="mb-2 text-lg font-bold text-brand-dark dark:text-blue-300">
                {product.name}
            </h2>

            <div className="mb-3 space-y-1 text-sm">
                <p>Category: {product.category}</p>
                <p>Price: ${product.price}</p>
                <p>Stock: {product.stock}</p>
                <p>{product.description === null ? "No description" : product.description}</p>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${product.isActive ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}>
                    {product.isActive ? "Active" : "Inactive"}
                </span>

                {
                    product.stock < 10 && (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
                            Low stock
                        </span>
                    )
                }
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <Link
                    href={`/products/${product.id}`}
                    className="text-sm font-medium text-brand hover:underline dark:text-blue-400"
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
