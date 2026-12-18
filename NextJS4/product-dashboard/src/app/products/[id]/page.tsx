import { Suspense } from "react"
import ProductDetailsClient from "../../../custom_components/ProductDetailsClient"
import SkeletonCards from "../../../custom_components/SkeletonCards"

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
        <Suspense fallback={<SkeletonCards />}>
            <ProductDetails params={params} />
        </Suspense>
    )
}
