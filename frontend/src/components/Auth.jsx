import React, { useState, useEffect, useRef } from 'react'
import { User, Mail, ShieldCheck, BookOpen, Layers, Upload, CheckCircle2, ArrowLeft, ArrowRight, X, FileText, Loader2, PartyPopper } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const API_URL = "http://localhost:5000/api"

const Auth = ({ onNavigate, initialMode = 'login' }) => {
    const [isLogin, setIsLogin] = useState(initialMode === 'login')
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const fileInputRef = useRef(null)

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        age: '',
        location: '',
        qualification: '',
        university: '',
        passingYear: '',
        skills: [],
        resume: null
    })

    const [skillInput, setSkillInput] = useState('')

    useEffect(() => {
        setIsLogin(initialMode === 'login')
        if (initialMode === 'login') setStep(1)
    }, [initialMode])

    const nextStep = () => setStep(s => s + 1)
    const prevStep = () => setStep(s => s - 1)

    // ================= LOGIN =================
    const handleLogin = async () => {
        try {
            setLoading(true)
            setError('')

            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password
                })
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data.message || 'Login failed')

            localStorage.setItem("token", data.token)
            localStorage.setItem("userName", data.name || "User")
            setSuccessMessage("Login Successful! Redirecting...")

            setTimeout(() => {
                onNavigate("dashboard")
            }, 1500)

        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    // ================= REGISTER =================
    const handleRegister = async () => {
        try {
            setLoading(true)
            setError('')

            const sendData = new FormData()
            Object.keys(formData).forEach(key => {
                if (key === "skills") {
                    sendData.append("skills", JSON.stringify(formData.skills))
                } else if (formData[key] !== null && formData[key] !== '') {
                    sendData.append(key, formData[key])
                }
            })

            const res = await fetch(`${API_URL}/register`, {
                method: 'POST',
                body: sendData
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data.message || 'Registration failed')

            localStorage.setItem("token", data.token)
            localStorage.setItem("userName", data.name || "User")
            setSuccessMessage("User Registered Successfully!")

            setTimeout(() => {
                onNavigate("dashboard")
            }, 1500)

        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    // ================= SKILL HANDLING =================
    const toggleSkill = (skill) => {
        if (formData.skills.includes(skill)) {
            setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) })
        } else {
            setFormData({ ...formData, skills: [...formData.skills, skill] })
        }
    }

    const handleAddSkill = () => {
        const skill = skillInput.trim()
        if (skill && !formData.skills.includes(skill)) {
            setFormData({ ...formData, skills: [...formData.skills, skill] })
        }
        setSkillInput('')
    }

    const steps = [
        { title: 'Details', icon: User },
        { title: 'Education', icon: BookOpen },
        { title: 'Skills', icon: Layers },
        { title: 'Resume', icon: Upload }
    ]

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-3 top-3.5 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="input pl-10"
                            />
                        </div>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="input pl-10"
                            />
                        </div>
                        <div className="relative">
                            <ShieldCheck className="absolute left-3 top-3.5 text-slate-400" size={18} />
                            <input
                                type="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="input pl-10"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="number"
                                placeholder="Age"
                                value={formData.age}
                                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                className="input"
                            />
                            <input
                                type="text"
                                placeholder="Location"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                className="input"
                            />
                        </div>
                    </div>
                )
            case 2:
                return (
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Highest Qualification"
                            value={formData.qualification}
                            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                            className="input"
                        />
                        <input
                            type="text"
                            placeholder="University/College"
                            value={formData.university}
                            onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                            className="input"
                        />
                        <input
                            type="text"
                            placeholder="Year of Passing"
                            value={formData.passingYear}
                            onChange={(e) => setFormData({ ...formData, passingYear: e.target.value })}
                            className="input"
                        />
                    </div>
                )
            case 3:
                return (
                    <div className="space-y-4">
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Select or enter skills:</p>
                        <div className="flex flex-wrap gap-2">
                            {['React', 'Node.js', 'Python', 'SQL', 'UI Design','Machine Learning','Data Science','Flask','Cloud'].map(skill => (
                                <button
                                    key={skill}
                                    onClick={() => toggleSkill(skill)}
                                    className={`px-4 py-2 rounded-xl border transition-all font-bold text-sm ${formData.skills.includes(skill)
                                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                                        : 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
                                        }`}
                                >
                                    {skill}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                            <input
                                placeholder="Add skill..."
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                                className="input flex-1"
                            />
                            <button
                                onClick={(e) => { e.preventDefault(); handleAddSkill(); }}
                                className="btn px-6 py-3 text-sm h-[48px]"
                            >
                                Add
                            </button>
                        </div>
                        {formData.skills.length > 0 && (
                            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex flex-wrap gap-2">
                                    {formData.skills.map(skill => (
                                        <span key={skill} className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg text-sm border border-slate-200 dark:border-slate-700 font-bold">
                                            {skill}
                                            <X size={14} className="cursor-pointer hover:text-red-500 transition-colors" onClick={() => toggleSkill(skill)} />
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )
            case 4:
                return (
                    <div className="space-y-4">
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept=".pdf,.docx"
                            onChange={(e) => {
                                const file = e.target.files[0]
                                if (file) setFormData({ ...formData, resume: file })
                            }}
                        />
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-[2rem] p-10 text-center transition-all cursor-pointer ${formData.resume ? 'border-indigo-500 bg-indigo-50/30 dark:bg-indigo-900/20' : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 hover:border-indigo-500/50'
                                }`}
                        >
                            {formData.resume ? (
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 rounded-2xl flex items-center justify-center mb-4">
                                        <FileText className="text-indigo-600 dark:text-indigo-400" size={32} />
                                    </div>
                                    <p className="text-slate-900 dark:text-white font-black">{formData.resume.name}</p>
                                    <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2 font-bold uppercase tracking-wider">Click to change file</p>
                                </div>
                            ) : (
                                <>
                                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                        <Upload className="text-slate-400 dark:text-slate-500" size={32} />
                                    </div>
                                    <p className="text-slate-800 dark:text-white font-black text-lg">Upload Resume</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">PDF or DOCX (Max 5MB)</p>
                                </>
                            )}
                        </div>
                    </div>
                )
            default: return null
        }
    }

    return (
        <div className="min-h-screen py-20 flex items-center justify-center px-4 bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
            {/* Success Popup */}
            <AnimatePresence>
                {successMessage && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
                    >
                        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-indigo-100 dark:border-slate-800">
                            <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center mx-auto mb-6">
                                <PartyPopper className="text-indigo-600 dark:text-indigo-400" size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Success!</h3>
                            <p className="text-slate-600 dark:text-slate-400 font-medium mb-6">{successMessage}</p>
                            <Loader2 className="animate-spin text-indigo-600 dark:text-indigo-400 mx-auto" size={24} />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="w-full max-w-xl">
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-black mb-2 text-slate-900 dark:text-white">
                            {isLogin ? 'Welcome Back' : 'Create Account'}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">
                            {isLogin ? "Sign in to your account" : "Get your personalized skill analysis"}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm font-bold flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-600" /> {error}
                        </div>
                    )}

                    {!isLogin && (
                        <div className="flex justify-between mb-12">
                            {steps.map((s, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 relative z-10 w-1/4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all bg-white ${step > i + 1 ? 'bg-indigo-600 border-indigo-600' : step === i + 1 ? 'border-indigo-500' : 'border-slate-200'}`}>
                                        {step > i + 1 ? <CheckCircle2 className="text-white" size={20} /> : <s.icon size={18} className={step === i + 1 ? 'text-indigo-600' : 'text-slate-400'} />}
                                    </div>
                                    <span className={`text-[10px] uppercase tracking-wider font-bold text-center ${step === i + 1 ? 'text-indigo-600' : 'text-slate-500'}`}>{s.title}</span>
                                    {i < steps.length - 1 && <div className={`absolute left-[60%] top-5 w-full h-0.5 -z-10 ${step > i + 1 ? 'bg-indigo-600' : 'bg-slate-100'}`} />}
                                </div>
                            ))}
                        </div>
                    )}

                    {isLogin ? (
                        <div className="space-y-6">
                            <div className="space-y-4">
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    <input
                                        type="email"
                                        placeholder="Email Address"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="input pl-10"
                                    />
                                </div>
                                <div className="relative">
                                    <ShieldCheck className="absolute left-3 top-3.5 text-slate-400" size={18} />
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="input pl-10"
                                    />
                                </div>
                            </div>
                            <button
                                onClick={handleLogin}
                                disabled={loading || successMessage}
                                className="btn w-full py-4 text-lg"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Login'}
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    {renderStep()}
                                </motion.div>
                            </AnimatePresence>

                            <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                {step > 1 && (
                                    <button onClick={prevStep} className="flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors font-black uppercase text-xs tracking-widest">
                                        <ArrowLeft size={18} /> Back
                                    </button>
                                )}
                                <button
                                    onClick={step === 4 ? handleRegister : nextStep}
                                    disabled={loading || successMessage}
                                    className={`btn ${step === 1 ? 'w-full py-4 text-lg' : 'px-8 py-3'}`}
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : (
                                        <>
                                            {step === 4 ? 'Complete Registration' : 'Continue'} <ArrowRight size={18} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wide">
                            {isLogin ? "New to SkillGap AI?" : "Already have an account?"}
                            <button
                                onClick={() => { setIsLogin(!isLogin); setStep(1); setError(''); }}
                                className="text-indigo-600 dark:text-indigo-400 ml-2 font-black hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors underline underline-offset-4"
                            >
                                {isLogin ? "Join Now" : "Sign In"}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Auth