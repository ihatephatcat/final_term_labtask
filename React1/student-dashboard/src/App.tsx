import './App.css'
import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import type { StudentProps } from './StudentCard'

function App() {

    const students: StudentProps[] = [
        {
            name: "Tanvir Ahmed",
            id: "1001",
            avatar: "TA",
            gpa: 3.85,
            major: "CSE"
        },
        {
            name: "Nusrat Jahan",
            id: "1002",
            avatar: "NJ",
            gpa: 3.92,
            major: "EEE"
        },
        {
            name: "Sami Hasan",
            id: "1003",
            avatar: "SH",
            gpa: 3.65,
            major: "CSE"
        },
        {
            name: "Arisha Rahman",
            id: "1004",
            avatar: "AR",
            gpa: 3.78,
            major: "BBA"
        }
    ]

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
                </section>

                <section id="students">

                    <h2>Students</h2>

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
                                />
                            ))
                        }

                    </div>

                </section>

            </main>

        </>
    )
}

export default App