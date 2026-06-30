import React from 'react'
import { Sparkles, Twitter, Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-16 px-4 mt-auto transition-colors duration-500 font-sans">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                {/* Core Brand Details */}
                <div className="flex flex-col items-center space-y-8 text-center mb-16">
                    <div className="flex items-center gap-3.5 group cursor-default">
                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-600/20 group-hover:rotate-6 transition-all duration-500">
                            <Sparkles className="text-white w-8 h-8" />
                        </div>
                        <span className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 tracking-tight">
                            SkillGap AI
                        </span>
                    </div>

                    <p className="max-w-2xl text-slate-600 dark:text-slate-400 text-lg md:text-xl leading-relaxed font-medium">
                        Empowering professionals with AI-driven skill analysis and personalized career evolutionary paths.
                        Bridge your potential to its peak.
                    </p>

                    <div className="flex items-center gap-6">
                        <a href="https://twitter.com" aria-label="Twitter" className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1.5 border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                            <Twitter size={24} />
                        </a>
                        <a href="https://github.com" aria-label="Github" className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1.5 border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                            <Github size={24} />
                        </a>
                        <a href="https://linkedin.com" aria-label="LinkedIn" className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1.5 border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                            <Linkedin size={24} />
                        </a>
                        <a href="mailto:hello@skillgap.ai" aria-label="Email" className="p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white dark:hover:bg-slate-800 transition-all shadow-sm hover:shadow-xl hover:-translate-y-1.5 border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                            <Mail size={24} />
                        </a>
                    </div>
                </div>

                {/* Bottom Alignment Section */}
                <div className="w-full max-w-5xl pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 text-sm font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest">
                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-lg shadow-indigo-500/40"></span>
                        <span>© 2026 SkillGap AI</span>
                    </div>

                    <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
                        <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Terms</a>
                        <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Cookies</a>
                        <a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer

