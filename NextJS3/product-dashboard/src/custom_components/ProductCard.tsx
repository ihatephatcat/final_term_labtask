import type { Product } from "../types/product"
import Link from "next/link"
import styles from "./ProductCard.module.css"

type ProductCardProps = {
    product: Product,
    onToggle?: (id: number) => Promise<void>,
    onDelete?: (id: number) => Promise<void>
}

export default function ProductCard({ product, onToggle, onDelete }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <h2 className="text-brand-dark dark:text-blue-300">
                {product.name}
            </h2>

            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>{product.description === null ? "No description" : product.description}</p>
            <p>{product.isActive ? "Active" : "Inactive"}</p>

            <Link href={`/products/${product.id}`}>
                View details
            </Link>

            {
                onToggle && (
                    <button
                        className="border px-2 ml-2"
                        type="button"
                        onClick={() => onToggle(product.id)}
                    >
                        Toggle Active
                    </button>
                )
            }

            {
                onDelete && (
                    <button
                        className="border px-2 ml-2 text-red-600"
                        type="button"
                        onClick={() => onDelete(product.id)}
                    >
                        Delete
                    </button>
                )
            }
        </div>
    )
}
