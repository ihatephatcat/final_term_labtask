import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import ThemeProvider from './ThemeProvider'
import StudentProvider from './StudentProvider'

createRoot(document.getElementById('root')!).render(
    <StrictMode>

        <ThemeProvider>

            <StudentProvider>

                <App />

            </StudentProvider>

        </ThemeProvider>

    </StrictMode>
)