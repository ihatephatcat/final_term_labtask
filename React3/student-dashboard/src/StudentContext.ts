import { createContext } from 'react'
import type { StudentProps } from './StudentCard'
import type { SortOption } from './SortControls'

interface StudentContextType {
    students: StudentProps[],
    isLoading: boolean,

    query: string,
    setQuery: (value: string) => void,

    sortBy: SortOption,
    setSortBy: (option: SortOption) => void,

    favorites: string[],
    toggleFavorite: (id: string) => void,

    addStudent: (student: StudentProps) => void,
    removeStudent: (id: string) => void
}

export const StudentContext = createContext<StudentContextType | undefined>(
    undefined
)