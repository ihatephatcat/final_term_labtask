import ProductCard from "../../custom_components/ProductCard"
import { products } from "../../data/products"

export default function Products() {
    return (
        <>
            <h1>Products</h1>

            <div className="product-grid">
                {
                    products.map((p) => (
                        <ProductCard key={p.id} product={p}></ProductCard>
                    ))
                }
            </div>
        </>
    )
}
