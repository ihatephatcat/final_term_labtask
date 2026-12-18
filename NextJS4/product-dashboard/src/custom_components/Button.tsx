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
        primary: "border-brand bg-brand text-white hover:bg-brand-dark dark:border-gray-100 dark:bg-gray-100 dark:text-gray-950 dark:hover:bg-gray-300",
        secondary: "border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:bg-gray-800",
        danger: "border-red-200 bg-white text-red-700 hover:bg-red-50 dark:border-red-900 dark:bg-gray-900 dark:text-red-300 dark:hover:bg-red-950"
    }

    return (
        <button
            {...props}
            type={type}
            className={`rounded-md border px-3 py-2 text-sm font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
        />
    )
}
