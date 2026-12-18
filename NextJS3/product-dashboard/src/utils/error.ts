import axios from "axios"

export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message

        if (Array.isArray(message)) {
            return message.join(", ")
        }

        if (typeof message === "string") {
            return message
        }
    }

    return "Unable to connect to the server."
}