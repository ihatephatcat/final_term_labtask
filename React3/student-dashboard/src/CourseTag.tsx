import PropTypes from 'prop-types'
import type { CSSProperties } from 'react'

export interface CourseTagProps {
    courseName: string,
    color: string
}

export default function CourseTag({
    courseName,
    color
}: CourseTagProps) {

    const tagStyle = {
        "--course-color": color
    } as CSSProperties

    return (
        <span
            className="courseTag"
            style={tagStyle}
        >
            {courseName}
        </span>
    )
}

CourseTag.propTypes = {
    courseName: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired
}