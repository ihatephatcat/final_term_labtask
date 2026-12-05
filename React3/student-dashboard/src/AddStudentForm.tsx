import { useState, useContext, useEffect } from 'react'
import type { FormEvent } from 'react'
import { StudentContext } from './StudentContext'
import type { StudentProps } from './StudentCard'
import './AddStudentForm.css'

interface FormData {
    name: string,
    id: string,
    major: string,
    gpa: string,
    courses: string
}

interface FormErrors {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string
}

const initialFormData: FormData = {
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: ""
}

const courseColors = [
    "#DBEAFE",
    "#DCFCE7",
    "#F3E8FF",
    "#FEF3C7",
    "#FCE7F3"
]

export default function AddStudentForm() {

    const studentContext = useContext(StudentContext)

    const [formData, setFormData] = useState<FormData>(initialFormData)
    const [errors, setErrors] = useState<FormErrors>({})

    const [successMessage, setSuccessMessage] = useState<{
        text: string
    } | null>(null)

    useEffect(() => {

        if (!successMessage) {
            return
        }

        const timer = setTimeout(() => {
            setSuccessMessage(null)
        }, 3000)

        return () => {
            clearTimeout(timer)
        }

    }, [successMessage])

    if (!studentContext) {
        throw new Error(
            "AddStudentForm must be inside StudentProvider"
        )
    }

    const { students, isLoading, addStudent } = studentContext

    function handleChange(field: keyof FormData, value: string) {

        setFormData(previousData => ({
            ...previousData,
            [field]: value
        }))

        setErrors(previousErrors => ({
            ...previousErrors,
            [field]: undefined
        }))
    }

    function validateForm() {

        const newErrors: FormErrors = {}

        if (formData.name.trim() === "") {

            newErrors.name = "Full name is required."

        }

        if (formData.id.trim() === "") {

            newErrors.id = "Student ID is required."

        } else if (!/^\d+$/.test(formData.id.trim())) {

            newErrors.id = "Student ID must be numeric."

        } else if (
            students.some(student =>
                student.id === formData.id.trim()
            )
        ) {

            newErrors.id = "Student ID already exists."

        }

        if (formData.major.trim() === "") {

            newErrors.major = "Major is required."

        }

        const gpa = Number(formData.gpa)

        if (formData.gpa.trim() === "") {

            newErrors.gpa = "GPA is required."

        } else if (
            !Number.isFinite(gpa) ||
            gpa < 0 ||
            gpa > 4
        ) {

            newErrors.gpa = "GPA must be between 0 and 4.0."

        }

        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }

    function generateAvatar(name: string) {

        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word.charAt(0))
            .join("")
            .toUpperCase()
    }

    function generateCourses(courses: string) {

        const courseNames = courses
            .split(",")
            .map(course => course.trim())
            .filter(course => course !== "")

        const uniqueCourses = [...new Set(courseNames)]

        return uniqueCourses.map((courseName, index) => ({
            courseName: courseName,
            color: courseColors[index % courseColors.length]
        }))
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault()

        if (isLoading) {
            return
        }

        if (!validateForm()) {
            setSuccessMessage(null)
            return
        }

        const newStudent: StudentProps = {
            name: formData.name.trim(),
            id: formData.id.trim(),
            major: formData.major.trim(),
            gpa: Number(formData.gpa),
            avatar: generateAvatar(formData.name),
            courses: generateCourses(formData.courses)
        }

        addStudent(newStudent)

        setFormData(initialFormData)
        setErrors({})

        setSuccessMessage({
            text: `${newStudent.name} has been registered successfully!`
        })
    }

    return (
        <form
            className="addStudentForm"
            onSubmit={handleSubmit}
            noValidate
        >

            <div className="formGrid">

                <div className="formGroup">

                    <label htmlFor="fullName">
                        Full Name
                    </label>

                    <input
                        id="fullName"
                        type="text"
                        placeholder="Enter full name"
                        value={formData.name}
                        onChange={event =>
                            handleChange("name", event.target.value)
                        }
                        className={errors.name ? "invalid" : ""}
                        aria-invalid={!!errors.name}
                    />

                    {errors.name && (
                        <span className="fieldError">
                            {errors.name}
                        </span>
                    )}

                </div>

                <div className="formGroup">

                    <label htmlFor="studentId">
                        Student ID
                    </label>

                    <input
                        id="studentId"
                        type="text"
                        inputMode="numeric"
                        placeholder="Enter student ID"
                        value={formData.id}
                        onChange={event =>
                            handleChange("id", event.target.value)
                        }
                        className={errors.id ? "invalid" : ""}
                        aria-invalid={!!errors.id}
                    />

                    {errors.id && (
                        <span className="fieldError">
                            {errors.id}
                        </span>
                    )}

                </div>

                <div className="formGroup">

                    <label htmlFor="major">
                        Major
                    </label>

                    <input
                        id="major"
                        type="text"
                        placeholder="e.g. CSE"
                        value={formData.major}
                        onChange={event =>
                            handleChange("major", event.target.value)
                        }
                        className={errors.major ? "invalid" : ""}
                        aria-invalid={!!errors.major}
                    />

                    {errors.major && (
                        <span className="fieldError">
                            {errors.major}
                        </span>
                    )}

                </div>

                <div className="formGroup">

                    <label htmlFor="gpa">
                        GPA
                    </label>

                    <input
                        id="gpa"
                        type="number"
                        min="0"
                        max="4"
                        step="any"
                        placeholder="e.g. 3.85"
                        value={formData.gpa}
                        onChange={event =>
                            handleChange("gpa", event.target.value)
                        }
                        className={errors.gpa ? "invalid" : ""}
                        aria-invalid={!!errors.gpa}
                    />

                    {errors.gpa && (
                        <span className="fieldError">
                            {errors.gpa}
                        </span>
                    )}

                </div>

                <div className="formGroup fullWidth">

                    <label htmlFor="courses">
                        Courses
                    </label>

                    <input
                        id="courses"
                        type="text"
                        placeholder="Web Technology, Database Systems"
                        value={formData.courses}
                        onChange={event =>
                            handleChange("courses", event.target.value)
                        }
                    />

                    <span className="fieldHint">
                        Separate course names using commas.
                    </span>

                </div>

            </div>

            <button
                type="submit"
                className="submitButton"
                disabled={isLoading}
            >
                Add Student
            </button>

            {successMessage && (
                <p className="validationMessage" role="status">
                    {successMessage.text}
                </p>
            )}

        </form>
    )
}