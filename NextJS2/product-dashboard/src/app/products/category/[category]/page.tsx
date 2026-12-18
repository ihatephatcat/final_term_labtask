import { Suspense } from "react"
import CategoryProductsClient from "../../../../custom_components/CategoryProductsClient"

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
        <Suspense fallback={<p>Loading...</p>}>
            <CategoryProducts params={params} />
        </Suspense>
    )
}
