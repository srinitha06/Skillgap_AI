import React from 'react'
import { ArrowRight, BarChart3, GraduationCap, Target, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = ({ onNavigate }) => {
    return (
        <div className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-500 font-sans">
            {/* Unique Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40 dark:opacity-20">
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute top-10 left-[10%] w-72 h-72 bg-indigo-200 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        rotate: [0, -5, 0]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-10 right-[10%] w-96 h-96 bg-purple-200 rounded-full blur-[150px]"
                />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 text-sm font-bold mb-6 border border-slate-100 dark:border-slate-800 shadow-sm">
                            <Sparkles size={16} className="animate-pulse" />
                            <span className="tracking-wide text-xs">AI-POWERED CAREER EVOLUTION</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 text-slate-900 dark:text-white tracking-tight">
                            Bridge the <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500">Skill Gap</span> with Precision AI
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed font-medium">
                            The ultimate platform for modern professionals to analyze, map, and master the skills needed for the next leap in their career.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => onNavigate('auth')}
                                className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all flex items-center gap-2 group shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-1 active:scale-95"
                            >
                                Get Started Free
                                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => onNavigate('dashboard')}
                                className="px-8 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold transition-all hover:border-indigo-500 active:scale-95"
                            >
                                View Demo
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "circOut" }}
                        className="relative"
                    >
                        <div className="relative glass rounded-[3rem] p-6 bg-white/60 dark:bg-slate-900/60 shadow-2xl border-white dark:border-slate-800 backdrop-blur-3xl overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-500/5 to-purple-500/5 pointer-events-none" />
                            <div className="grid grid-cols-2 gap-5 relative z-10">
                                {[
                                    { icon: BarChart3, label: 'Gap Analysis', color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
                                    { icon: Target, label: 'Roadmaps', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
                                    { icon: GraduationCap, label: 'Course Match', color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-500/10' },
                                    { icon: Sparkles, label: 'AI Predict', color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-500/10' }
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        whileHover={{ scale: 1.02, y: -5 }}
                                        className="p-6 rounded-[2rem] bg-white/80 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/50 shadow-sm transition-all group"
                                    >
                                        <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-inner`}>
                                            <item.icon className={item.color} size={28} />
                                        </div>
                                        <p className="font-bold text-slate-900 dark:text-slate-100">{item.label}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
                {/* Tech Marquee - Adds unique movement and reduces whitespace */}
                <div className="mt-16 overflow-hidden relative py-6">
                    <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10" />
                    <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10" />
                    <motion.div
                        animate={{ x: [0, -1000] }}
                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                        className="flex items-center gap-12 whitespace-nowrap opacity-60 dark:opacity-40"
                    >
                        {['PYTHON', 'REACT', 'MACHINE LEARNING', 'CLOUD COMPUTING', 'SYSTEM DESIGN', 'UI/UX', 'DATA SCIENCE', 'DEVOPS', 'BLOCKCHAIN', 'CYBERSECURITY', 'PYTHON', 'REACT', 'MACHINE LEARNING', 'CLOUD COMPUTING', 'SYSTEM DESIGN', 'UI/UX', 'DATA SCIENCE', 'DEVOPS', 'BLOCKCHAIN', 'CYBERSECURITY'].map((tech, idx) => (
                            <span key={idx} className="text-2xl font-black text-slate-300 dark:text-slate-700 tracking-tighter">{tech}</span>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Features Section - Tightened */}
            <div className="mt-12 border-t border-slate-100 dark:border-slate-900 pt-16">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-3">Core Infrastructure</h2>
                        <div className="w-16 h-1 bg-indigo-600 mx-auto rounded-full"></div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: BarChart3, title: "Real-time Analytics", desc: "Instantly compare your current skill profile against industry standards globally.", color: "text-blue-600", bg: "bg-blue-50" },
                            { icon: Target, title: "Precision Mapping", desc: "Identify exactly which skills give you the most leverage for your next move.", color: "text-fuchsia-600", bg: "bg-fuchsia-50" },
                            { icon: GraduationCap, title: "Verified Resources", desc: "Access top-tier learning materials filtered by AI for quality and relevance.", color: "text-emerald-600", bg: "bg-emerald-50" }
                        ].map((feature, i) => (
                            <div key={i} className="group p-8 rounded-3xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                                <div className={`w-16 h-16 ${feature.bg} dark:bg-opacity-10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className={feature.color} size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {/* Benefits Section - Enhanced & Tightened */}
            <div className="mt-16 border-t border-slate-100 dark:border-slate-900 pt-16 pb-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-[0.2em] text-xs mb-3 block">Why Choose SkillGap AI?</span>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white">
                            Bridge your <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">Professional Gap</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Sparkles, title: "40% Faster Growth", desc: "AI-prioritized learning paths tailored to high-ROI skills.", color: "bg-indigo-600" },
                            { icon: Target, title: "Market Sync", desc: "Dynamic mapping that evolves with real-world industry trends.", color: "bg-purple-600" },
                            { icon: BarChart3, title: "Data-Driven", desc: "Objective analysis that removes guesswork from your career.", color: "bg-pink-600" },
                            { icon: GraduationCap, title: "Curated Hub", desc: "Direct access to top learning paths and resources.", color: "bg-sky-600" }
                        ].map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="p-8 rounded-[2.5rem] bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 transition-all shadow-sm"
                            >
                                <div className={`w-12 h-12 ${benefit.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20 text-white`}>
                                    <benefit.icon size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{benefit.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-medium">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Minimalist CTA - Tightened */}
                    <div className="mt-20 p-1 rounded-[3.5rem] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                        <div className="bg-white dark:bg-slate-950 rounded-[3.4rem] p-10 md:p-14 text-center relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">Ready to reach your peak?</h3>
                                <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
                                    Join thousands of professionals already using AI to stay ahead of the curve.
                                </p>
                                <button
                                    onClick={() => onNavigate('auth')}
                                    className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:shadow-xl hover:shadow-indigo-600/30 hover:scale-105 transition-all active:scale-95"
                                >
                                    Start Your Analysis Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero

