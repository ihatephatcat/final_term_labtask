import PropTypes from 'prop-types'
import './SortControls.css'

export type SortOption = "default" | "name" | "gpa"

interface SortControlsProps {
    sortBy: SortOption,
    onSortChange: (option: SortOption) => void
}

export default function SortControls({
    sortBy,
    onSortChange
}: SortControlsProps) {
    return (
        <div className="sortControls">

            <span className="sortLabel">Sort by:</span>

            <div className="sortButtons">

                <button
                    type="button"
                    className={sortBy === "default"
                        ? "sortButton active"
                        : "sortButton"}
                    onClick={() => onSortChange("default")}
                    aria-pressed={sortBy === "default"}
                >
                    Default
                </button>

                <button
                    type="button"
                    className={sortBy === "name"
                        ? "sortButton active"
                        : "sortButton"}
                    onClick={() => onSortChange("name")}
                    aria-pressed={sortBy === "name"}
                >
                    Name (A–Z)
                </button>

                <button
                    type="button"
                    className={sortBy === "gpa"
                        ? "sortButton active"
                        : "sortButton"}
                    onClick={() => onSortChange("gpa")}
                    aria-pressed={sortBy === "gpa"}
                >
                    GPA (High to Low)
                </button>

            </div>

        </div>
    )
}

SortControls.propTypes = {
    sortBy: PropTypes.oneOf([
        "default",
        "name",
        "gpa"
    ]).isRequired,

    onSortChange: PropTypes.func.isRequired
}