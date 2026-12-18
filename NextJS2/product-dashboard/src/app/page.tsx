import { products } from "../data/products"

export default function Home() {
    const totalProducts = products.length
    const activeProducts = products.filter((p) => p.isActive).length
    const totalStock = products.reduce((total, p) => total + p.stock, 0)

    return (
        <>
            <h1>Product Inventory Dashboard</h1>
            <p>Manage your products in one place.</p>

            <p>Total Products: {totalProducts}</p>
            <p>Active Products: {activeProducts}</p>
            <p>Total Stock: {totalStock}</p>
        </>
    )
}