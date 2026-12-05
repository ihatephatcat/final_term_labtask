import { useContext } from 'react'
import { StudentContext } from './StudentContext'
import './SortControls.css'

export type SortOption = "default" | "name" | "gpa"

export default function SortControls() {

    const studentContext = useContext(StudentContext)

    if (!studentContext) {
        throw new Error(
            "SortControls must be inside StudentProvider"
        )
    }

    const { sortBy, setSortBy } = studentContext

    return (
        <div className="sortControls">

            <span className="sortLabel">Sort by:</span>

            <div className="sortButtons">

                <button
                    type="button"
                    className={sortBy === "default"
                        ? "sortButton active"
                        : "sortButton"}
                    onClick={() => setSortBy("default")}
                    aria-pressed={sortBy === "default"}
                >
                    Default
                </button>

                <button
                    type="button"
                    className={sortBy === "name"
                        ? "sortButton active"
                        : "sortButton"}
                    onClick={() => setSortBy("name")}
                    aria-pressed={sortBy === "name"}
                >
                    Name (A–Z)
                </button>

                <button
                    type="button"
                    className={sortBy === "gpa"
                        ? "sortButton active"
                        : "sortButton"}
                    onClick={() => setSortBy("gpa")}
                    aria-pressed={sortBy === "gpa"}
                >
                    GPA (High to Low)
                </button>

            </div>

        </div>
    )
}