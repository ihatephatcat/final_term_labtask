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
            setStudents(studentData)
            setIsLoading(false)
        }, 1500)

        return () => {
            clearTimeout(timer)
        }

    }, [])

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
                addStudent
            }}
        >

            {children}

        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired
}