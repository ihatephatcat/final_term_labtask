import { useContext } from 'react'
import { StudentContext } from './StudentContext'
import './SearchBar.css'

export default function SearchBar() {

    const studentContext = useContext(StudentContext)

    if (!studentContext) {
        throw new Error(
            "SearchBar must be inside StudentProvider"
        )
    }

    const { query, setQuery } = studentContext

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
                onChange={event => setQuery(event.target.value)}
            />

        </div>
    )
}