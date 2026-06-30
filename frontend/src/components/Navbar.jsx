import React from 'react'
import { Sparkles, LayoutDashboard, LogIn, UserPlus, Sun, Moon } from 'lucide-react'

const Navbar = ({ onNavigate, currentView, darkMode, toggleDarkMode }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate('landing')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300">
                            <Sparkles className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">SkillGap AI</span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => onNavigate('landing')}
                            className={`text-sm font-semibold transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${currentView === 'landing' ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-400'}`}
                        >
                            Home
                        </button>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300"
                            aria-label="Toggle Theme"
                        >
                            {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-600" />}
                        </button>

                        <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-1"></div>

                        <button
                            onClick={() => onNavigate('auth', 'login')}
                            className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                            <LogIn size={18} />
                            <span className="hidden sm:inline">Login</span>
                        </button>
                        <button
                            onClick={() => onNavigate('auth', 'signup')}
                            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 flex items-center gap-2 hover:-translate-y-0.5"
                        >
                            <UserPlus size={18} />
                            <span className="hidden sm:inline">Sign Up</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
