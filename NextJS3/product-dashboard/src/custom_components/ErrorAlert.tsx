type ErrorAlertProps = {
    message: string
}

export default function ErrorAlert({ message }: ErrorAlertProps) {
    if (!message) {
        return null
    }

    return (
        <div
            role="alert"
            className="my-3 rounded-md border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-200"
        >
            {message}
        </div>
    )
}
