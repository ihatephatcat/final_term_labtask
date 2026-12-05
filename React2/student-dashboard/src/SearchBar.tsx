import PropTypes from 'prop-types'
import './SearchBar.css'

interface SearchBarProps {
    query: string,
    onSearch: (value: string) => void
}

export default function SearchBar({
    query,
    onSearch
}: SearchBarProps) {
    return (
        <div className="searchBar">

            <label htmlFor="studentSearch">
                Search Students
            </label>

            <input
                id="studentSearch"
                type="text"
                placeholder="Search by name or major..."
                value={query}
                onChange={event => onSearch(event.target.value)}
            />

        </div>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    onSearch: PropTypes.func.isRequired
}