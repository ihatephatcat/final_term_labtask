import './App.css'
import DashboardHeader from './DashboardHeader'
import StudentCard from './StudentCard'
import type { StudentProps } from './StudentCard'
import StatBadge from './StatBadge'

function App() {

    const students: StudentProps[] = [
        {
            name: "Tanvir Ahmed",
            id: "1001",
            avatar: "TA",
            gpa: 3.85,
            major: "CSE",
            courses: [
                {
                    courseName: "Web Technology",
                    color: "#DBEAFE"
                },
                {
                    courseName: "Computer Networks",
                    color: "#DCFCE7"
                },
                {
                    courseName: "Artificial Intelligence",
                    color: "#F3E8FF"
                }
            ]
        },
        {
            name: "Nusrat Jahan",
            id: "1002",
            avatar: "NJ",
            gpa: 3.92,
            major: "EEE",
            courses: [
                {
                    courseName: "Digital Electronics",
                    color: "#DBEAFE"
                },
                {
                    courseName: "Circuit Analysis",
                    color: "#DCFCE7"
                },
                {
                    courseName: "Signal Processing",
                    color: "#FEF3C7"
                }
            ]
        },
        {
            name: "Sami Hasan",
            id: "1003",
            avatar: "SH",
            gpa: 3.65,
            major: "CSE",
            courses: [
                {
                    courseName: "Database Systems",
                    color: "#FEF3C7"
                },
                {
                    courseName: "Web Technology",
                    color: "#DBEAFE"
                },
                {
                    courseName: "Software Engineering",
                    color: "#F3E8FF"
                }
            ]
        },
        {
            name: "Arisha Rahman",
            id: "1004",
            avatar: "AR",
            gpa: 3.78,
            major: "BBA",
            courses: [
                {
                    courseName: "Marketing",
                    color: "#FCE7F3"
                },
                {
                    courseName: "Accounting",
                    color: "#DCFCE7"
                },
                {
                    courseName: "Business Management",
                    color: "#FEF3C7"
                }
            ]
        }
    ]

    const totalStudents = students.length

    const averageGPA = (
        students.reduce((total, student) => total + student.gpa, 0)
        / totalStudents
    ).toFixed(2)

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
                            value={totalStudents}
                        />

                        <StatBadge
                            label="Average GPA"
                            value={averageGPA}
                        />

                    </div>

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
                                    courses={student.courses}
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