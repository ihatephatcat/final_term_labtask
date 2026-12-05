import type { StudentProps } from './StudentCard'

export const studentData: StudentProps[] = [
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