"use client"
import { nameSite } from '@/constant/shareItem'
import { AdminConText } from '@/context/adminContext'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import React, { useContext, useState, useRef, useEffect } from 'react'
import NotiSuccess from '../../components/share/NotiSuccess'
import NotiError from '../../components/share/NotiError'


const Page = () => {
    const initForm = {
        gmail: '',
        password: ''
    }
    const [formData, setFormData] = useState(initForm)
    const [error, setError] = useState(null)
    const [mes, setMes] = useState(null)
    const [showPassword, setShowPassword] = useState(false)
    const [isValidating, setIsValidating] = useState(false)
    const [focusedField, setFocusedField] = useState(null)
    const emailInputRef = useRef(null)
    const router = useRouter()
    const { loginAdmin } = useContext(AdminConText)

    useEffect(() => {
        emailInputRef.current?.focus()
    }, [])

    const { mutateAsync, isPending } = useMutation({
        mutationFn: () => axios.post(`${process.env.url_backend_axios}/admin/login`, formData, { withCredentials: true })
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.gmail || !formData.password) {
            setError('Vui lòng điền đầy đủ email và mật khẩu')
            return
        }
        try {
            const res = await mutateAsync()
            if (res.data.error == true) {
                return setError(res.data.mes)
            }
            setError(null)
            setMes(res.data.mes)
            loginAdmin(res.data)
            setTimeout(() => {
                router.push("/kim-admin")
            }, 1000)
        } catch (err) {
            setError('Đã xảy ra lỗi, vui lòng thử lại')
        }
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
        setError(null)
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !isPending) {
            handleSubmit(e)
        }
    }

    return (
        <>
            <style>{`
                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes glow {
                    0%, 100% { box-shadow: 0 0 20px rgba(130, 36, 227, 0.5); }
                    50% { box-shadow: 0 0 40px rgba(130, 36, 227, 0.8); }
                }
                .animate-slide-up {
                    animation: slideInUp 0.6s ease-out;
                }
                .animate-fade-in {
                    animation: fadeIn 0.8s ease-out;
                }
                .input-focus-glow:focus {
                    box-shadow: 0 0 20px rgba(130, 36, 227, 0.3);
                }
            `}</style>
            
            <section className="min-h-screen bg-gradient-to-br from-dark via-dark-2 to-dark-2 flex items-center justify-center px-4 py-8 relative overflow-hidden">
                {/* Animated background decorations */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple/5 rounded-full blur-3xl animate-fade-in" style={{animationDelay: '0s'}}></div>
                    <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-bold/5 rounded-full blur-3xl animate-fade-in" style={{animationDelay: '0.2s'}}></div>
                </div>

                <div className="w-full max-w-md relative z-10">
                    {/* Logo/Brand */}
                    <div className="text-center mb-10 animate-slide-up">
                        <a href="/" className="inline-flex items-center justify-center mb-8 group">
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-r from-purple to-blue-bold rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="relative w-16 h-16 bg-gradient-to-br from-purple to-blue-bold rounded-2xl flex items-center justify-center group-hover:shadow-2xl group-hover:shadow-purple/50 transition-all duration-300 transform group-hover:scale-110">
                                    <span className="text-white font-bold text-3xl">K</span>
                                </div>
                            </div>
                        </a>
                        <h2 className="text-3xl font-bold text-white mb-2">{nameSite}</h2>
                        <p className="text-textBlur text-sm font-light tracking-wide">ADMIN DASHBOARD</p>
                    </div>

                    {/* Form Card */}
                    <div className="relative animate-slide-up" style={{animationDelay: '0.1s'}}>
                        {/* Card border glow */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple/20 to-blue-bold/20 rounded-3xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <div className="relative bg-gradient-to-br from-dark-2 to-dark rounded-3xl border border-dark-2/80 backdrop-blur-xl shadow-2xl overflow-hidden">
                            {/* Decorative gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple/8 via-transparent to-blue-bold/8 pointer-events-none"></div>

                            <div className="relative p-10 sm:p-12">
                                <div className="mb-2">
                                    <h1 className="text-3xl font-bold text-white">Đăng nhập</h1>
                                    <div className="h-1 w-12 bg-gradient-to-r from-purple to-blue-bold rounded-full mt-3"></div>
                                </div>
                                <p className="text-textBlur text-sm mb-8 mt-2">Nhập thông tin tài khoản của bạn</p>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Email Input */}
                                    <div className="space-y-2">
                                        <label htmlFor="gmail" className="block text-sm font-semibold text-text-dark uppercase tracking-wider">
                                            Email
                                        </label>
                                        <div className="relative group">
                                            
                                            <input
                                                ref={emailInputRef}
                                                onChange={handleChange}
                                                onKeyPress={handleKeyPress}
                                                onFocus={() => setFocusedField('gmail')}
                                                onBlur={() => setFocusedField(null)}
                                                name="gmail"
                                                id="gmail"
                                                type="email"
                                                value={formData.gmail}
                                                className="input-focus-glow w-full bg-dark/50 border-2 border-dark/80 text-white pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:border-purple focus:bg-dark/80 transition-all duration-300 placeholder:text-textBlur/70 font-medium"
                                                placeholder="your@email.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Password Input */}
                                    <div className="space-y-2">
                                        <label htmlFor="password" className="block text-sm font-semibold text-text-dark uppercase tracking-wider">
                                            Mật khẩu
                                        </label>
                                        <div className="relative group">
                                            
                                            <input
                                                onChange={handleChange}
                                                onKeyPress={handleKeyPress}
                                                onFocus={() => setFocusedField('password')}
                                                onBlur={() => setFocusedField(null)}
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                id="password"
                                                value={formData.password}
                                                className="input-focus-glow w-full bg-dark/50 border-2 border-dark/80 text-white pl-12 pr-12 py-3 rounded-xl focus:outline-none focus:border-purple focus:bg-dark/80 transition-all duration-300 placeholder:text-textBlur/70 font-medium"
                                                placeholder="••••••••"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-textBlur hover:text-text-dark transition-colors duration-200 hover:scale-110 p-2"
                                            >
                                                {showPassword ? (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                    </svg>
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Error Message */}
                                    {error && (
                                        <div className="p-4 bg-red-900/30 border-2 border-red-500/50 rounded-xl animate-slide-up">
                                            <p className="text-red-200 text-sm font-medium flex items-start gap-3">
                                                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                                                </svg>
                                                <span>{error}</span>
                                            </p>
                                        </div>
                                    )}

                                    {/* Success Message */}
                                    {mes && (
                                        <div className="p-4 bg-green-900/30 border-2 border-green-500/50 rounded-xl animate-slide-up">
                                            <p className="text-green-200 text-sm font-medium flex items-start gap-3">
                                                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span>{mes}</span>
                                            </p>
                                        </div>
                                    )}

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={isPending}
                                        className="w-full py-3 px-4 mt-8 bg-gradient-to-r from-purple via-purple to-blue-bold text-white font-bold rounded-xl hover:shadow-2xl hover:shadow-purple/50 focus:outline-none focus:ring-2 focus:ring-purple/50 focus:ring-offset-2 focus:ring-offset-dark-2 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 group relative overflow-hidden text-base tracking-wide"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                                        {isPending ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span>Đang xử lý...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Đăng nhập</span>
                                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                </form>

                                {/* Footer */}
                                <div className="mt-10 text-center border-t border-dark-2/50 pt-8">
                                    <p className="text-textBlur text-sm leading-relaxed">
                                        Gặp vấn đề đăng nhập?{' '}
                                        <a href="/contact" className="text-transparent bg-clip-text bg-gradient-to-r from-purple to-blue-bold hover:opacity-80 transition-opacity font-semibold">
                                            Liên hệ hỗ trợ
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer text */}
                    <div className="mt-10 text-center text-textBlur text-xs tracking-wide animate-fade-in" style={{animationDelay: '0.3s'}}>
                        <p>© 2025 {nameSite}. All rights reserved.</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Page