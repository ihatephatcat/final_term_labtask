import { useContext } from 'react'
import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import type { CourseTagProps } from './CourseTag'
import StatBadge from './StatBadge'
import { StudentContext } from './StudentContext'
import './Favorite.css'
import './RemoveStudent.css'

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

    const studentContext = useContext(StudentContext)

    if (!studentContext) {
        throw new Error(
            "StudentCard must be inside StudentProvider"
        )
    }

    const {
        favorites,
        toggleFavorite,
        removeStudent
    } = studentContext

    const isFavorite = favorites.includes(id)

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

            <button
                type="button"
                className={isFavorite
                    ? "favoriteButton active"
                    : "favoriteButton"}
                onClick={() => toggleFavorite(id)}
                aria-pressed={isFavorite}
                aria-label={`Favorite ${name}`}
            >
                {isFavorite ? "★ Favorited" : "☆ Favorite"}
            </button>

            <button
                type="button"
                className="removeButton"
                onClick={() => removeStudent(id)}
                aria-label={`Remove ${name}`}
            >
                Remove Student
            </button>

        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,

    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string.isRequired
        }).isRequired
    ).isRequired
}