import type { Product } from "../types/product"
import Link from "next/link"
import styles from "./ProductCard.module.css"

type ProductCardProps = {
    product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <div className={styles.card}>
            <h2>{product.name}</h2>
            <p>Category: {product.category}</p>
            <p>Price: {product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>{product.description === null ? "No description" : product.description}</p>
            <p>{product.isActive ? "Active" : "Inactive"}</p>

            <Link href={`/products/${product.id}`}>
                View details
            </Link>
        </div>
    )
}