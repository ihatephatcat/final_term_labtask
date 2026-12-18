import { Suspense } from "react"
import ProductDetailsClient from "../../../custom_components/ProductDetailsClient"

export const instant = false

type ProductPageProps = {
    params: Promise<{
        id: string
    }>
}

async function ProductDetails({ params }: ProductPageProps) {
    const { id } = await params

    return <ProductDetailsClient key={id} id={id} />
}

export default function ProductDetailsPage({ params }: ProductPageProps) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <ProductDetails params={params} />
        </Suspense>
    )
}
