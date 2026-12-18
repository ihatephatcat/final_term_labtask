import { Suspense } from "react"
import EditProductClient from "../../../../custom_components/EditProductClient"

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
        <Suspense fallback={<p>Loading...</p>}>
            <EditProduct params={params} />
        </Suspense>
    )
}
