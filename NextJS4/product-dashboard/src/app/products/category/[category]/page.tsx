import { Suspense } from "react"
import CategoryProductsClient from "../../../../custom_components/CategoryProductsClient"
import SkeletonCards from "../../../../custom_components/SkeletonCards"

export const instant = false

type CategoryPageProps = {
    params: Promise<{
        category: string
    }>
}

async function CategoryProducts({ params }: CategoryPageProps) {
    const { category } = await params
    const decodedCategory = decodeURIComponent(category)

    return <CategoryProductsClient key={decodedCategory} category={decodedCategory} />
}

export default function CategoryPage({ params }: CategoryPageProps) {
    return (
        <Suspense fallback={<SkeletonCards />}>
            <CategoryProducts params={params} />
        </Suspense>
    )
}
