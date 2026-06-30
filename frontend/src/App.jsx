import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Auth from './components/Auth'
import Dashboard from './components/Dashboard'
import Footer from './components/Footer'

function App() {
    const [view, setView] = useState('landing') // landing, auth, dashboard
    const [authMode, setAuthMode] = useState('login') // login or signup
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('darkMode')
        return saved ? JSON.parse(saved) : false
    })

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark')
            document.body.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
            document.body.classList.remove('dark')
        }
        localStorage.setItem('darkMode', JSON.stringify(darkMode))
    }, [darkMode])

    const toggleDarkMode = () => setDarkMode(prev => !prev)

    // Fixed navigation handler to ensure mode is respected
    const handleNavigate = (targetView, mode = 'login') => {
        // Simple check to prevent navigation if we're already there
        if (view === targetView && authMode === mode) return

        setView(targetView)
        if (targetView === 'auth') {
            setAuthMode(mode)
        }
    }

    useEffect(() => {
        const token = localStorage.getItem("token")
        if (view === 'dashboard' && !token) {
            setView('auth')
            setAuthMode('login')
        }
    }, [view])

    const renderView = () => {
        const commonProps = { onNavigate: handleNavigate, darkMode, toggleDarkMode }

        switch (view) {
            case 'landing':
                return <Hero onNavigate={(v) => handleNavigate(v, 'signup')} />
            case 'auth':
                return <Auth initialMode={authMode} onNavigate={(v) => handleNavigate(v)} />
            case 'dashboard':
                return <Dashboard {...commonProps} />
            default:
                return <Hero onNavigate={(v) => handleNavigate(v, 'signup')} />
        }
    }


    const isDashboard = view === 'dashboard'

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 selection:bg-indigo-500/30 flex flex-col transition-colors duration-500">
            {/* Conditionally render navbar/footer based on view */}
            {!isDashboard && (
                <Navbar
                    onNavigate={handleNavigate}
                    currentView={view}
                    darkMode={darkMode}
                    toggleDarkMode={toggleDarkMode}
                />
            )}
            <main className="flex-1">
                {renderView()}
            </main>
            {!isDashboard && <Footer />}
        </div>
    )
}

export default App
