import type { ButtonHTMLAttributes } from "react"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "primary" | "secondary" | "danger"
}

export default function Button({
    variant = "primary",
    type = "button",
    className = "",
    ...props
}: ButtonProps) {
    const styles = {
        primary: "bg-brand text-white hover:bg-brand-dark",
        secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",
        danger: "bg-red-600 text-white hover:bg-red-700"
    }

    return (
        <button
            {...props}
            type={type}
            className={`rounded-md px-3 py-2 text-sm font-medium cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
        />
    )
}
