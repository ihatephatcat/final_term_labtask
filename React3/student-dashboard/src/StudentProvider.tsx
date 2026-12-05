import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { StudentContext } from './StudentContext'
import type { StudentProps } from './StudentCard'
import type { SortOption } from './SortControls'
import { studentData } from './studentData'

interface StudentProviderProps {
    children: ReactNode
}

const STORAGE_KEY = "react3-students"

export default function StudentProvider({
    children
}: StudentProviderProps) {

    const [students, setStudents] = useState<StudentProps[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [query, setQuery] = useState("")
    const [favorites, setFavorites] = useState<string[]>([])
    const [sortBy, setSortBy] = useState<SortOption>("default")

    useEffect(() => {

        const timer = setTimeout(() => {

            let initialStudents = studentData

            try {

                const savedStudents = localStorage.getItem(
                    STORAGE_KEY
                )

                if (savedStudents !== null) {

                    const parsedStudents = JSON.parse(savedStudents)

                    if (Array.isArray(parsedStudents)) {

                        initialStudents = parsedStudents

                    }

                }

            } catch (error) {

                console.warn(
                    "Unable to load saved students.",
                    error
                )

            }

            setStudents(initialStudents)
            setIsLoading(false)

        }, 1500)

        return () => {
            clearTimeout(timer)
        }

    }, [])

    useEffect(() => {

        if (isLoading) {
            return
        }

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(students)
            )

        } catch (error) {

            console.warn(
                "Unable to save student data.",
                error
            )

        }

    }, [students, isLoading])

    function toggleFavorite(id: string) {

        setFavorites(previousFavorites => {

            if (previousFavorites.includes(id)) {

                return previousFavorites.filter(
                    favoriteId => favoriteId !== id
                )

            } else {

                return [...previousFavorites, id]

            }

        })
    }

    function addStudent(student: StudentProps) {

        setStudents(previousStudents => {

            if (previousStudents.some(
                existingStudent => existingStudent.id === student.id
            )) {
                return previousStudents
            }

            return [...previousStudents, student]
        })

        setQuery("")
    }

    function removeStudent(id: string) {

        setStudents(previousStudents =>
            previousStudents.filter(
                student => student.id !== id
            )
        )

        setFavorites(previousFavorites =>
            previousFavorites.filter(
                favoriteId => favoriteId !== id
            )
        )
    }

    return (
        <StudentContext.Provider
            value={{
                students,
                isLoading,
                query,
                setQuery,
                sortBy,
                setSortBy,
                favorites,
                toggleFavorite,
                addStudent,
                removeStudent
            }}
        >

            {children}

        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired
}