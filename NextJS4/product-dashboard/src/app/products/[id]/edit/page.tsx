import { Suspense } from "react"
import EditProductClient from "../../../../custom_components/EditProductClient"
import SkeletonCards from "../../../../custom_components/SkeletonCards"

export const instant = false

type EditPageProps = {
    params: Promise<{
        id: string
    }>
}

async function EditProduct({ params }: EditPageProps) {
    const { id } = await params

    return <EditProductClient key={id} id={id} />
}

export default function EditProductPage({ params }: EditPageProps) {
    return (
        <Suspense fallback={<SkeletonCards />}>
            <EditProduct params={params} />
        </Suspense>
    )
}
