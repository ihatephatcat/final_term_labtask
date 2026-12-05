import { useState, useEffect } from 'react'
import './App.css'
import './LoadingSpinner.css'
import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import type { StudentProps } from './StudentCard'
import StatBadge from './StatBadge'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import type { SortOption } from './SortControls'
import { studentData } from './studentData'

function App() {

    const [students, setStudents] = useState<StudentProps[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [query, setQuery] = useState("")
    const [favorites, setFavorites] = useState<string[]>([])
    const [sortBy, setSortBy] = useState<SortOption>("default")

    useEffect(() => {

        const timer = setTimeout(() => {
            setStudents(studentData)
            setIsLoading(false)
        }, 1500)

        return () => {
            clearTimeout(timer)
        }

    }, [])

    function handleFavoriteChange(id: string, isFavorite: boolean) {

        setFavorites(previousFavorites => {

            if (isFavorite) {

                if (previousFavorites.includes(id)) {
                    return previousFavorites
                }

                return [...previousFavorites, id]

            } else {

                return previousFavorites.filter(
                    favoriteId => favoriteId !== id
                )

            }

        })
    }

    const searchText = query.trim().toLowerCase()

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchText) ||
        student.major.toLowerCase().includes(searchText)
    )

    const sortedStudents = [...filteredStudents]

    if (sortBy === "name") {

        sortedStudents.sort((a, b) =>
            a.name.localeCompare(b.name)
        )

    } else if (sortBy === "gpa") {

        sortedStudents.sort((a, b) =>
            b.gpa - a.gpa
        )

    }

    const displayedCount = sortedStudents.length

    useEffect(() => {

        document.title = isLoading
            ? "Dashboard — Loading..."
            : `Dashboard — ${displayedCount} ${displayedCount === 1 ? "Student" : "Students"}`

    }, [displayedCount, isLoading])

    const totalStudents = students.length

    const averageGPA = totalStudents > 0
        ? (
            students.reduce((total, student) => total + student.gpa, 0)
            / totalStudents
        ).toFixed(2)
        : "—"

    return (
        <>

            <DashboardHeader
                title="Student Dashboard"
                tagline="Manage and explore student information"
                favoriteCount={favorites.length}
            />

            <main>

                <section id="overview">

                    <h2>Dashboard Overview</h2>

                    <p>View student academic information.</p>

                    <div className="overviewStats">

                        <StatBadge
                            label="Total Students"
                            value={isLoading ? "—" : totalStudents}
                        />

                        <StatBadge
                            label="Average GPA"
                            value={averageGPA}
                        />

                    </div>

                </section>

                <section id="students">

                    <h2>Students</h2>

                    <SearchBar
                        query={query}
                        onSearch={setQuery}
                    />

                    <SortControls
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                    />

                    {
                        isLoading ? (

                            <div className="loadingState" role="status">

                                <div className="loadingSpinner"></div>

                                <p>Loading students...</p>

                            </div>

                        ) : (

                            <>

                                <p className="searchResults">
                                    Showing {displayedCount} of {totalStudents} {totalStudents === 1 ? "student" : "students"}
                                </p>

                                {
                                    displayedCount === 0 ? (

                                        <div className="emptyState">

                                            <h3>No students found</h3>

                                            <p>Try searching with a different name or major.</p>

                                        </div>

                                    ) : (

                                        <div className="studentGrid">

                                            {
                                                sortedStudents.map(student => (
                                                    <StudentCard
                                                        key={student.id}
                                                        name={student.name}
                                                        id={student.id}
                                                        avatar={student.avatar}
                                                        gpa={student.gpa}
                                                        major={student.major}
                                                        courses={student.courses}
                                                        initialFavorite={favorites.includes(student.id)}
                                                        onFavoriteChange={handleFavoriteChange}
                                                    />
                                                ))
                                            }

                                        </div>

                                    )
                                }

                            </>

                        )
                    }

                </section>

            </main>

        </>
    )
}

export default App