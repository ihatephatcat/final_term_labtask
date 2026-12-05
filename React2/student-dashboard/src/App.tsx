import { useState, useEffect } from 'react'
import './App.css'
import './LoadingSpinner.css'
import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import type { StudentProps } from './StudentCard'
import StatBadge from './StatBadge'
import { studentData } from './studentData'

function App() {

    const [students, setStudents] = useState<StudentProps[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {

        const timer = setTimeout(() => {
            setStudents(studentData)
            setIsLoading(false)
        }, 1500)

        return () => {
            clearTimeout(timer)
        }

    }, [])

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

                    {
                        isLoading ? (

                            <div className="loadingState" role="status">

                                <div className="loadingSpinner"></div>

                                <p>Loading students...</p>

                            </div>

                        ) : (

                            <div className="studentGrid">

                                {
                                    students.map(student => (
                                        <StudentCard
                                            key={student.id}
                                            name={student.name}
                                            id={student.id}
                                            avatar={student.avatar}
                                            gpa={student.gpa}
                                            major={student.major}
                                            courses={student.courses}
                                        />
                                    ))
                                }

                            </div>

                        )
                    }

                </section>

            </main>

        </>
    )
}

export default App