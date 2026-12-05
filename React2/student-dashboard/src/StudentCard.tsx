import { useState } from 'react'
import PropTypes from 'prop-types'
import CourseTag from './CourseTag'
import type { CourseTagProps } from './CourseTag'
import StatBadge from './StatBadge'
import './Favorite.css'

export interface StudentProps {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    courses: CourseTagProps[]
}

interface StudentCardProps extends StudentProps {
    initialFavorite: boolean,
    onFavoriteChange: (id: string, isFavorite: boolean) => void
}

export default function StudentCard({
    name,
    id,
    avatar,
    gpa,
    major,
    courses,
    initialFavorite,
    onFavoriteChange
}: StudentCardProps) {

    const [isFavorite, setIsFavorite] = useState(initialFavorite)

    function toggleFavorite() {

        const newFavorite = !isFavorite

        setIsFavorite(newFavorite)

        onFavoriteChange(id, newFavorite)
    }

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
                onClick={toggleFavorite}
                aria-pressed={isFavorite}
                aria-label={`Favorite ${name}`}
            >
                {isFavorite ? "★ Favorited" : "☆ Favorite"}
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
    ).isRequired,

    initialFavorite: PropTypes.bool.isRequired,
    onFavoriteChange: PropTypes.func.isRequired
}