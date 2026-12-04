import CourseTag from './CourseTag'
import type { CourseTagProps } from './CourseTag'
import StatBadge from './StatBadge'

export interface StudentProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: CourseTagProps[]
}

export default function StudentCard({
    name,
    id,
    avatar,
    gpa,
    major,
    courses
}: StudentProps) {
    return (
        <div className="studentCard">

            <div className="studentAvatar">
                {avatar}
            </div>

            <h2>{name}</h2>

            <p>Student ID: {id}</p>
            <p>Major: {major}</p>

            <div className="studentStats">

                <StatBadge label="GPA" value={gpa} />

                <StatBadge
                    label="Courses"
                    value={courses.length}
                />

            </div>

            <h3>Enrolled Courses</h3>

            <div className="courseList">

                {
                    courses.map(course => (
                        <CourseTag
                            key={course.courseName}
                            courseName={course.courseName}
                            color={course.color}
                        />
                    ))
                }

            </div>

        </div>
    )
}