import React, { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
    Plus, Search, BookOpen, Target,
    TrendingUp, Compass, BrainCircuit,
    Terminal, Layout, LogOut, User, Mail, GraduationCap, Sun, Moon, Edit2, Save, X, Check, Sparkles
} from 'lucide-react'
import {
    Radar, RadarChart, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis,
    ResponsiveContainer
} from 'recharts'

const Dashboard = ({ onNavigate, darkMode, toggleDarkMode }) => {

    const [activeTab, setActiveTab] = useState('Dashboard')
    const [recommendations, setRecommendations] = useState([])
    const [userData, setUserData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [isEditing, setIsEditing] = useState(false)
    const [editForm, setEditForm] = useState({})
    const [saveStatus, setSaveStatus] = useState(null)

    const storedName = localStorage.getItem("userName")
    const token = localStorage.getItem("token")
    const userName = storedName || "User"

    useEffect(() => {
        const fetchMLRecommendations = async () => {
            try {
                const userRes = await fetch("http://localhost:5000/api/profile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })

                const fetchedUserData = await userRes.json()
                setUserData(fetchedUserData)
                setEditForm(fetchedUserData)

                if (!fetchedUserData.skills) return

                const mlRes = await fetch("http://localhost:8000/predict", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        skills: fetchedUserData.skills.join(",")
                    })
                })

                const mlData = await mlRes.json()
                setRecommendations(mlData.recommendations || [])
                setLoading(false)

            } catch (error) {
                console.error("Error:", error)
                setLoading(false)
            }
        }

        fetchMLRecommendations()
    }, [token])

    const handleSaveProfile = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(editForm)
            })

            if (res.ok) {
                const updated = await res.json()
                setUserData(updated)
                setIsEditing(false)
                setSaveStatus("success")

                // Update local storage if name changed
                if (updated.name) {
                    localStorage.setItem("userName", updated.name)
                }

                // Auto remove message after 2 seconds
                setTimeout(() => {
                    setSaveStatus(null)
                }, 2000)
            } else {
                setSaveStatus("error")
            }

        } catch (error) {
            console.error("Save Error:", error)
            setSaveStatus("error")
        }
    }
    // Dynamic Skill Analysis Engine
    const skillData = useMemo(() => {
        const categories = [
            { name: 'Frontend', keys: ['html', 'css', 'react', 'javascript', 'vue', 'angular', 'next', 'tailwind', 'ui', 'ux'] },
            { name: 'Backend', keys: ['node', 'express', 'python', 'django', 'java', 'spring', 'go', 'php', 'c#', 'ruby', 'api'] },
            { name: 'Database', keys: ['sql', 'mongodb', 'postgre', 'mysql', 'redis', 'database', 'nosql', 'prisma'] },
            { name: 'Cloud/Ops', keys: ['aws', 'docker', 'cloud', 'kubernetes', 'gcp', 'azure', 'devops', 'jenkins'] },
            { name: 'AI/Core', keys: ['ai', 'ml', 'machine', 'deep', 'algorithm', 'system', 'architecture', 'data structure'] },
            { name: 'Soft Skills', keys: ['communication', 'teamwork', 'agile', 'leadership', 'management', 'planning'] },
        ]

        const userSkills = userData?.skills || []

        // Calculate Base Analysis (User's Current Skills)
        const baseData = categories.map(cat => {
            const matchCount = userSkills.filter(s =>
                cat.keys.some(k => s.toLowerCase().includes(k))
            ).length
            return {
                subject: cat.name,
                A: Math.min(25 + (matchCount * 35), 150), // 25 base, 35 per matching skill
                fullMark: 150
            }
        })

        // Overlay Target Role data if recommendations exist
        if (recommendations && recommendations.length > 0) {
            const topRole = recommendations[0]
            const requiredSkills = [
                ...(topRole.matched_skills || []),
                ...(topRole.missing_skills || [])
            ]

            return baseData.map((item, idx) => {
                const cat = categories[idx]
                const reqCount = requiredSkills.filter(s =>
                    cat.keys.some(k => s.toLowerCase().includes(k))
                ).length
                return {
                    ...item,
                    B: Math.min(80 + (reqCount * 20), 140) // Target expectations
                }
            })
        }

        return baseData
    }, [userData, recommendations])

    const navItems = [
        { id: 'Dashboard', icon: Layout, label: 'Dashboard', color: 'from-blue-500 to-cyan-500' },
        { id: 'Learning Path', icon: Target, label: 'Learning Path', color: 'from-emerald-500 to-teal-500' },
        { id: 'Course Suggestions', icon: BookOpen, label: 'Course Library', color: 'from-orange-500 to-red-500' },
        { id: 'Profile Details', icon: User, label: 'Profile Details', color: 'from-purple-500 to-pink-500' },
    ]

    const tieredCourses = {
        beginner: [
            { title: "Foundations: Web Development", platform: "The Odin Project", type: "Full Stack", icon: Compass, tags: ['html', 'css', 'javascript', 'web'] },
            { title: "Responsive Web Design", platform: "freeCodeCamp", type: "Frontend", icon: Layout, tags: ['css', 'flexbox', 'grid', 'html'] },
            { title: "AI For Everyone", platform: "DeepLearning.AI", type: "AI/ML", icon: BrainCircuit, tags: ['ai', 'ml', 'data'] },
            { title: "Intro to HTML/CSS & JS", platform: "IBM / Coursera", type: "Web", icon: Terminal, tags: ['html', 'css', 'javascript'] },
            { title: "Elements of AI", platform: "University of Helsinki", type: "AI Foundations", icon: Target, tags: ['ai', 'logic'] }
        ],
        intermediate: [
            { title: "Full-Stack JavaScript", platform: "The Odin Project", type: "Advanced Web", icon: Terminal, tags: ['node', 'express', 'javascript', 'backend'] },
            { title: "Machine Learning Specialization", platform: "Stanford / Andrew Ng", type: "AI/ML", icon: BrainCircuit, tags: ['ml', 'math', 'python'] },
            { title: "React Meta Professional", platform: "Meta / Coursera", type: "Frontend", icon: Layout, tags: ['react', 'frontend', 'javascript'] },
            { title: "Applied AI with Deep Learning", platform: "IBM", type: "Neural Networks", icon: TrendingUp, tags: ['ai', 'deep learning', 'pytorch', 'tensorflow'] },
            { title: "Intermediate JS Nanodegree", platform: "Udacity", type: "JavaScript", icon: Terminal, tags: ['javascript', 'async', 'oop'] }
        ],
        advanced: [
            { title: "Natural Language Processing", platform: "DeepLearning.AI", type: "Advanced AI", icon: BrainCircuit, tags: ['nlp', 'transformers', 'gpt'] },
            { title: "Reinforcement Learning", platform: "University of Alberta", type: "AI Agents", icon: Target, tags: ['rl', 'agents', 'gym'] },
            { title: "Generative AI Engineering", platform: "IBM / Coursera", type: "Gen AI", icon: BrainCircuit, tags: ['genai', 'llm', 'prompting'] },
            { title: "Agentic AI & Gen AI A-Z", platform: "Udemy (2026)", type: "Modern AI", icon: Sparkles, tags: ['agents', 'ai', 'automation'] },
            { title: "Full-Stack System Design", platform: "ByteByteGo", type: "Architecture", icon: Layout, tags: ['system design', 'scalability', 'architecture'] }
        ]
    }

    const isCourseRelevant = (courseTags) => {
        // Scan ALL recommended roles for missing skills
        const allMissing = recommendations.flatMap(rec => rec.missing_skills || []);
        if (allMissing.length === 0) return false;

        return courseTags.some(tag =>
            allMissing.some(m =>
                m.toLowerCase().includes(tag.toLowerCase()) ||
                tag.toLowerCase().includes(m.toLowerCase())
            )
        );
    }

    const renderContent = () => {
        switch (activeTab) {

            case 'Dashboard':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-4">

                        {/* STATS */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <StatCard label="Top Match Role" value={recommendations.length > 0 ? recommendations[0].role : "Analyzing..."} icon={BrainCircuit} color="text-blue-600 dark:text-blue-400" bg="bg-blue-50 dark:bg-blue-900/20" />
                            <StatCard label="Skill Gaps Found" value={recommendations.length > 0 ? recommendations[0].missing_skills?.length : 0} icon={TrendingUp} color="text-emerald-600 dark:text-emerald-400" bg="bg-emerald-50 dark:bg-emerald-900/20" />
                            <StatCard label="Profile Match" value={recommendations.length > 0 ? recommendations[0].match_score : "Live"} icon={Target} color="text-purple-600 dark:text-purple-400" bg="bg-purple-50 dark:bg-purple-900/20" />
                        </div>

                        {/* RADAR & ML Recs */}
                        <div className="grid lg:grid-cols-2 gap-4">
                            {/* RADAR */}
                            <div className="bg-white dark:bg-slate-900/50 rounded-2xl p-4 shadow-sm border border-slate-200/60 dark:border-slate-800 flex flex-col relative overflow-hidden transition-colors">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 dark:bg-blue-900/10 rounded-bl-full -z-10 opacity-60"></div>
                                <h2 className="text-sm font-bold mb-3 text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <Target className="text-blue-500" size={16} /> Skill Profile Analysis
                                </h2>
                                <div className="h-[200px] flex-1">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadarChart data={skillData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                                            <PolarGrid stroke={darkMode ? "#334155" : "#e2e8f0"} />
                                            <PolarAngleAxis dataKey="subject" tick={{ fill: darkMode ? '#94a3b8' : '#475569', fontSize: 9, fontWeight: 700 }} />
                                            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />

                                            {/* Target Level Radar - Subtle background comparison */}
                                            {recommendations.length > 0 && (
                                                <Radar name="Market Target" dataKey="B" stroke="#8b5cf6" strokeWidth={1} strokeDasharray="4 4" fill="#8b5cf6" fillOpacity={0.1} />
                                            )}

                                            <Radar name="Your Expertise" dataKey="A" stroke="#3b82f6" strokeWidth={2} fill="url(#colorUv)" fillOpacity={0.6} />

                                            <defs>
                                                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.2} />
                                                </linearGradient>
                                            </defs>
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* ML RECOMMENDATIONS */}
                            <div className="bg-white dark:bg-slate-900/50 rounded-2xl p-4 shadow-sm border border-slate-200/60 dark:border-slate-800 relative overflow-hidden transition-colors">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 dark:bg-indigo-900/10 rounded-bl-full -z-10 opacity-50"></div>
                                <h2 className="text-sm font-bold mb-3 text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                    <Target className="text-indigo-500" size={16} /> Top Career Matches
                                </h2>

                                {loading ? (
                                    <div className="flex justify-center items-center h-40">
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-indigo-600"></div>
                                    </div>
                                ) : recommendations.length === 0 ? (
                                    <p className="text-slate-500 dark:text-slate-400 text-xs bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">No recommendations found yet. Add more skills!</p>
                                ) : (
                                    <div className="space-y-3">
                                        {recommendations.slice(0, 3).map((rec, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md transition-all group cursor-pointer border-l-4 border-l-indigo-500">
                                                <div className="flex justify-between items-center mb-3">
                                                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{rec.role}</h3>
                                                    <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-md text-[10px] font-black border border-emerald-200 dark:border-emerald-800">
                                                        {rec.match_score} MATCH
                                                    </span>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="flex items-start gap-2">
                                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></div>
                                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                                            <span className="font-bold text-emerald-600 dark:text-emerald-400 mr-1">Got:</span>
                                                            {rec.matched_skills?.join(", ")}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-start gap-2">
                                                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0"></div>
                                                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                                            <span className="font-bold text-rose-600 dark:text-rose-400 mr-1">Gap:</span>
                                                            {rec.missing_skills?.join(", ")}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )
            case 'Learning Path':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="bg-white dark:bg-slate-900/50 p-6 md:p-10 rounded-[2.5rem] shadow-sm border border-slate-200/60 dark:border-slate-800 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 dark:bg-emerald-900/10 rounded-bl-full -z-10 opacity-60"></div>
                        <h2 className="text-2xl font-black mb-10 text-slate-800 dark:text-white flex items-center gap-3">
                            <Target className="text-emerald-500" size={32} /> Structured Learning Path
                        </h2>
                        <div className="space-y-10 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:rounded-full before:bg-gradient-to-b before:from-emerald-400 before:via-blue-400 before:to-transparent">
                            {recommendations.length > 0 ? (
                                recommendations[0].missing_skills?.slice(0, 4).map((skill, index) => (
                                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.15 }} key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-white dark:border-slate-800 bg-slate-100 dark:bg-slate-800 group-hover:bg-gradient-to-br group-hover:from-emerald-400 group-hover:to-teal-500 text-slate-400 group-hover:text-white transition-all shadow-md shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 text-base font-bold z-10">
                                            {index + 1}
                                        </div>
                                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-8 rounded-3xl border border-slate-200/60 dark:border-slate-700 bg-white dark:bg-slate-800/80 backdrop-blur-sm shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 hover:border-emerald-300 dark:hover:border-emerald-600 transition-all group-hover:-translate-y-1">
                                            <h3 className="font-black text-slate-800 dark:text-white text-xl mb-3 capitalize group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">Master {skill}</h3>
                                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Focus on <span className="font-bold text-emerald-600 dark:text-emerald-400">{skill}</span> to improve your profile match for <span className="font-bold text-slate-900 dark:text-white">{recommendations[0].role}</span>.</p>
                                        </div>
                                    </motion.div>
                                ))
                            ) : (
                                <p className="text-slate-500 dark:text-slate-400 text-sm text-center py-10 bg-white/60 dark:bg-slate-800/60 rounded-3xl border border-slate-200/60 dark:border-slate-800">Need more data to generate a learning path.</p>
                            )}
                        </div>
                    </motion.div>
                )
            case 'Course Suggestions':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-12">
                        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900/50 p-8 rounded-[2rem] border border-orange-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-bl-full -z-10" />
                            <div>
                                <h2 className="text-3xl font-black text-slate-800 dark:text-white mb-2">Global Learning Library</h2>
                                <p className="text-slate-500 dark:text-slate-400 font-medium">Curated paths from beginner to world-class mastery.</p>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl text-xs font-black uppercase tracking-widest border border-orange-200 dark:border-orange-800">
                                <Sparkles size={14} /> 2026 Updated
                            </div>
                        </header>

                        {/* Rendering Tiers */}
                        {['beginner', 'intermediate', 'advanced'].map((tier) => (
                            <section key={tier} className="space-y-6">
                                <div className="flex items-center gap-4 mb-2">
                                    <div className={`w-1 h-8 rounded-full ${tier === 'beginner' ? 'bg-emerald-500' : tier === 'intermediate' ? 'bg-blue-500' : 'bg-purple-600'}`} />
                                    <h3 className="text-xl font-black text-slate-800 dark:text-white uppercase tracking-widest flex items-center gap-3">
                                        {tier} Path
                            
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {tieredCourses[tier].map((course, idx) => {
                                        const isRelevant = isCourseRelevant(course.tags);
                                        return (
                                            <motion.div
                                                whileHover={{ y: -5 }}
                                                key={idx}
                                                className={`group bg-white dark:bg-slate-900 p-6 rounded-[2rem] border ${isRelevant ? 'border-orange-500 shadow-orange-500/5 ring-1 ring-orange-500/20' : 'border-slate-100 dark:border-slate-800'} hover:border-orange-400/50 hover:shadow-xl hover:shadow-orange-500/5 transition-all relative overflow-hidden`}
                                            >
                                                {isRelevant && (
                                                    <div className="absolute top-0 right-10 px-3 py-1 bg-orange-500 text-white text-[10px] font-black rounded-b-xl shadow-lg z-20 flex items-center gap-1">
                                                        <BrainCircuit size={10} /> AI RECOMMENDED
                                                    </div>
                                                )}
                                                <div className="flex items-start justify-between mb-6">
                                                    <div className={`w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all shadow-inner`}>
                                                        <course.icon size={22} className="group-hover:scale-110 transition-transform" />
                                                    </div>
                                                    <span className="text-[10px] font-black py-1 px-3 bg-slate-50 dark:bg-slate-800 text-slate-500 rounded-full border border-slate-100 dark:border-slate-700 uppercase tracking-tighter">
                                                        {course.type}
                                                    </span>
                                                </div>
                                                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-orange-600 transition-colors uppercase">{course.title}</h4>
                                                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-4">{course.platform}</p>

                                                <div className="flex flex-wrap gap-1 mb-6">
                                                    {course.tags.slice(0, 3).map(tag => (
                                                        <span key={tag} className="text-[9px] bg-slate-50 dark:bg-slate-800/50 px-2 py-0.5 rounded text-slate-400 uppercase font-bold">{tag}</span>
                                                    ))}
                                                </div>

                                                <div className="pt-4 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center group-hover:border-orange-100 transition-colors">
                                                    <span className="text-[10px] font-black text-slate-400 group-hover:text-orange-400 transition-colors uppercase tracking-widest">
                                                        {isRelevant ? "Targeted Skill" : "Global Standard"}
                                                    </span>
                                                    <TrendingUp size={14} className="text-slate-300 group-hover:text-orange-400 transition-all" />
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </section>
                        ))}
                    </motion.div>
                )
            case 'Profile Details':
                return (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="space-y-6">
                        {/* Profile Header Card */}
                        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-purple-500/5 border border-slate-200/60 dark:border-slate-800 p-8 md:p-10 relative overflow-hidden transition-all">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-pink-500/10 blur-3xl -z-10"></div>
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 blur-3xl -z-10"></div>
                            
                            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                                <div className="relative group">
                                    <div className="w-40 h-40 bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 rounded-[2.5rem] flex items-center justify-center text-white text-6xl font-black shadow-2xl shadow-purple-500/30 border-4 border-white dark:border-slate-800 rotate-3 group-hover:rotate-0 transition-transform duration-500 cursor-pointer">
                                        {(isEditing ? editForm?.name : userData?.name)?.charAt(0).toUpperCase() || 'U'}
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl shadow-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 text-purple-600">
                                        <Sparkles size={24} />
                                    </div>
                                </div>
                                
                                <div className="flex-1 text-center md:text-left">
                                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={editForm.name || ""}
                                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                className="text-4xl font-black text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/80 border-2 border-purple-500/50 rounded-2xl px-6 py-2 outline-none focus:border-purple-500 transition-all w-full md:w-auto"
                                            />
                                        ) : (
                                            <h2 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">{userData?.name || 'Loading...'}</h2>
                                        )}
                                        {!isEditing && (
                                            <span className="px-4 py-1.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-full text-xs font-black uppercase tracking-widest border border-purple-200 dark:border-purple-800 w-fit mx-auto md:mx-0">
                                                Verified Talent
                                            </span>
                                        )}
                                    </div>
                                    
                                    <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                                        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold text-sm">
                                            <Mail size={16} className="text-blue-500" /> {userData?.email || 'N/A'}
                                        </div>
                                        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-bold text-sm">
                                            <Target size={16} className="text-emerald-500" /> {userData?.location || 'Global'}
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                                    className={`relative overflow-hidden group px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-wider transition-all shadow-xl hover:-translate-y-1 active:scale-95 ${isEditing ? 'bg-emerald-500 text-white shadow-emerald-500/20' : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-slate-900/10 dark:shadow-white/10'}`}
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        {isEditing ? <><Save size={18} /> Sync Changes</> : <><Edit2 size={18} /> Modify Profile</>}
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-3 gap-6">
                            {/* Career Insight Card */}
                            <div className="lg:col-span-2 space-y-6">
                                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 p-8 shadow-sm">
                                    <div className="flex items-center justify-between mb-8">
                                        <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3">
                                            <Compass className="text-blue-500" size={24} /> Recommended Career Paths
                                        </h3>
                                        <span className="text-[10px] bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full font-black uppercase tracking-tighter">AI Analysis Live</span>
                                    </div>
                                    
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {recommendations.length > 0 ? recommendations.slice(0, 4).map((rec, i) => (
                                            <div key={i} className="p-6 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:shadow-blue-500/5 transition-all group border-l-4 border-l-blue-500">
                                                <div className="flex justify-between items-start mb-4">
                                                    <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-tight text-base group-hover:text-blue-600 transition-colors">{rec.role}</h4>
                                                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center shadow-sm">
                                                        <TrendingUp size={18} className="text-blue-500" />
                                                    </div>
                                                </div>
                                                <div className="space-y-3">
                                                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
                                                        <span>MATCH CONFIDENCE</span>
                                                        <span className="text-emerald-500 font-black">{rec.match_score}</span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                                        <motion.div 
                                                            initial={{ width: 0 }}
                                                            animate={{ width: rec.match_score }}
                                                            className="h-full bg-gradient-to-r from-blue-500 to-emerald-500"
                                                        />
                                                    </div>
                                                    <p className="text-[10px] text-slate-400 font-medium">Top skills: {rec.matched_skills?.slice(0,2).join(", ")}</p>
                                                </div>
                                            </div>
                                        )) : (
                                            <div className="col-span-2 text-center py-10 text-slate-400 font-bold">Complete your profile to unlock career recommendations.</div>
                                        )}
                                    </div>
                                </div>

                                {/* Skills Section */}
                                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 p-8 shadow-sm">
                                    <h3 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-3 mb-8">
                                        <Terminal className="text-emerald-500" size={24} /> Core Competencies
                                    </h3>
                                    <div className="flex flex-wrap gap-3">
                                        {(isEditing ? editForm.skills : userData?.skills)?.length > 0 ? (isEditing ? editForm.skills : userData.skills).map((skill, idx) => (
                                            <div key={idx} className="group relative">
                                                <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                                                <div className="relative px-6 py-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl text-sm font-black text-slate-800 dark:text-slate-200 shadow-sm hover:border-emerald-500/50 transition-all cursor-default">
                                                    {skill}
                                                </div>
                                            </div>
                                        )) : <p className="text-slate-400 font-bold py-4">No skills registered.</p>}
                                        {isEditing && (
                                            <div className="px-6 py-3 bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-2xl text-sm font-bold text-slate-400 cursor-pointer hover:border-purple-500 hover:text-purple-500 transition-all">
                                                + ADD NEW SKILL
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Info Cards */}
                            <div className="space-y-6">
                                {/* Personal Card */}
                                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 p-8 shadow-sm relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full -z-10"></div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-purple-600 flex items-center gap-2">
                                        <User size={20} /> Identity
                                    </h3>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Age / Seniority</label>
                                            {isEditing ? (
                                                <input type="number" value={editForm.age || ""} onChange={(e) => setEditForm({ ...editForm, age: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 font-bold outline-none focus:border-purple-500" />
                                            ) : (
                                                <p className="text-xl font-black text-slate-800 dark:text-white">{userData?.age || 'Not Set'} Years</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Base Location</label>
                                            {isEditing ? (
                                                <input type="text" value={editForm.location || ""} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 font-bold outline-none focus:border-purple-500" />
                                            ) : (
                                                <p className="text-xl font-black text-slate-800 dark:text-white">{userData?.location || 'Not Set'}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Education Card */}
                                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200/60 dark:border-slate-800 p-8 shadow-sm relative overflow-hidden">
                                     <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-bl-full -z-10"></div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-pink-600 flex items-center gap-2">
                                        <GraduationCap size={20} /> Academy
                                    </h3>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Qualification</label>
                                            {isEditing ? (
                                                <input type="text" value={editForm.qualification || ""} onChange={(e) => setEditForm({ ...editForm, qualification: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 font-bold outline-none focus:border-pink-500" />
                                            ) : (
                                                <p className="text-lg font-black text-slate-800 dark:text-white leading-tight">{userData?.qualification || 'Not Set'}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Institution</label>
                                            {isEditing ? (
                                                <input type="text" value={editForm.university || ""} onChange={(e) => setEditForm({ ...editForm, university: e.target.value })} className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 font-bold outline-none focus:border-pink-500" />
                                            ) : (
                                                <p className="text-sm font-bold text-slate-600 dark:text-slate-400 leading-relaxed">{userData?.university || 'Not Set'}</p>
                                            )}
                                        </div>
                                        {!isEditing && (
                                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                                <span className="text-[10px] font-black text-pink-500 bg-pink-50 dark:bg-pink-900/20 px-3 py-1 rounded-lg">BATCH {userData?.passingYear || 'N/A'}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )

            default:
                return null
        }
    }

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-500 ease-in-out">

            {/* SIDEBAR - Dark Blue Theme */}
            <aside className="w-72 bg-[#1e40af] dark:bg-slate-900 border-r border-[#1e3a8a] dark:border-slate-800 hidden lg:flex flex-col fixed inset-y-0 shadow-2xl z-20">
                <div className="p-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-blue-500/40 group cursor-pointer hover:rotate-6 transition-transform">
                            <Compass className="text-white w-7 h-7" />
                        </div>
                        <span className="text-2xl font-black text-white tracking-tight">SkillGap AI</span>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-3 overflow-y-auto">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className="relative w-full flex items-center gap-4 px-5 py-4 rounded-2xl font-bold transition-all group overflow-hidden"
                        >
                            {/* Animated Background Indicator */}
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="activeTabIndicator"
                                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${item.color} opacity-20`}
                                    initial={false}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}

                            {/* Animated Left Border */}
                            {activeTab === item.id && (
                                <motion.div
                                    layoutId="activeTabBorder"
                                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-3/5 rounded-r-full bg-gradient-to-b ${item.color}`}
                                    initial={false}
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}

                            <div className={`relative z-10 flex items-center gap-4 w-full ${activeTab === item.id ? 'text-white' : 'text-blue-100/70 hover:text-white dark:text-slate-400 dark:hover:text-white'}`}>
                                <item.icon size={22} className={`transition-all duration-300 ${activeTab === item.id ? 'text-white' : 'text-blue-200 group-hover:text-white group-hover:scale-110'}`} />
                                <span className="text-base tracking-wide">{item.label}</span>
                            </div>
                        </button>
                    ))}
                </nav>

                <div className="p-6 border-t border-[#1e3a8a] dark:border-slate-800 bg-[#1e40af] dark:bg-slate-900 space-y-4">
                    <button
                        onClick={toggleDarkMode}
                        className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/20 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold transition-all shadow-lg"
                    >
                        {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-300" />}
                        <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>

                    <button
                        onClick={() => {
                            localStorage.removeItem("token")
                            localStorage.removeItem("userName")
                            onNavigate('landing')
                        }}
                        className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-blue-100 hover:text-white hover:bg-red-500/20 dark:hover:bg-red-500/10 font-bold transition-all text-xs group"
                    >
                        <LogOut size={18} className="text-blue-200 group-hover:text-red-400 transition-colors" /> LOGOUT
                    </button>
                </div>
            </aside>

            {/* MAIN */}
            <main className="flex-1 lg:ml-72 p-5 lg:p-8 transition-all duration-500 overflow-y-auto text-sm">
                <div className="max-w-5xl mx-auto">
                    <header className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-8">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 tracking-tight uppercase">
                                {activeTab}
                            </h1>
                            <p className="text-slate-600 dark:text-slate-400 font-medium text-sm">
                                Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:to-indigo-400 font-bold text-lg">{userName}</span> 👋
                            </p>
                        </div>

                        {/* Mobile view toggle (hidden on desktop sidebar) */}
                        <div className="lg:hidden flex items-center gap-4">
                            <button
                                onClick={toggleDarkMode}
                                className="p-3 rounded-2xl bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800"
                            >
                                {darkMode ? <Sun size={24} className="text-amber-500" /> : <Moon size={24} className="text-indigo-600" />}
                            </button>
                        </div>
                    </header>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

        </div>
    )
}

// ================= STAT CARD =================
const StatCard = ({ label, value, icon: Icon, color, bg }) => (
    <div className={`p-4 rounded-2xl shadow-sm border border-slate-200/60 dark:border-slate-800 flex items-center gap-4 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 ${bg} backdrop-blur-sm`}>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-white dark:bg-slate-800 shadow-lg shadow-black/5`}>
            <Icon className={color} size={24} />
        </div>
        <div>
            <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-0.5 uppercase tracking-wider">{label}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none tracking-tight">{value}</p>
        </div>
    </div>
)

export default Dashboard