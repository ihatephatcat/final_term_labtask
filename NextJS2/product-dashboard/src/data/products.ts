import type { Product } from "../types/product"

export const products: Product[] = [
    {
        id: 1,
        name: "iPhone 15",
        description: "Apple smartphone",
        price: 999.99,
        stock: 50,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-18",
        updatedAt: "2026-12-18"
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        description: "Samsung smartphone",
        price: 799.99,
        stock: 30,
        category: "Electronics",
        isActive: true,
        createdAt: "2026-12-18",
        updatedAt: "2026-12-18"
    },
    {
        id: 3,
        name: "T-Shirt",
        description: "Cotton t-shirt",
        price: 15.99,
        stock: 100,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-18",
        updatedAt: "2026-12-18"
    },
    {
        id: 4,
        name: "Jeans",
        description: null,
        price: 39.99,
        stock: 8,
        category: "Clothing",
        isActive: true,
        createdAt: "2026-12-18",
        updatedAt: "2026-12-18"
    },
    {
        id: 5,
        name: "Office Chair",
        description: "Adjustable office chair",
        price: 149.99,
        stock: 15,
        category: "Furniture",
        isActive: true,
        createdAt: "2026-12-18",
        updatedAt: "2026-12-18"
    },
    {
        id: 6,
        name: "Study Table",
        description: "Wooden study table",
        price: 199.99,
        stock: 0,
        category: "Furniture",
        isActive: false,
        createdAt: "2026-12-18",
        updatedAt: "2026-12-18"
    }
]
