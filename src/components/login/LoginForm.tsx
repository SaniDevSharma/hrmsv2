import { useState } from 'react';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';

interface LoginFormProps {
    isDarkMode: boolean;
    onSubmit: (email: string, password: string) => void;
    isLoading: boolean;
    error: string;
}

export function LoginForm({ isDarkMode, onSubmit, isLoading, error }: LoginFormProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passFocused, setPassFocused] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(email, password);
    };

    return (
        <div
            className="flex-1 flex flex-col justify-center px-8 py-10"
            style={{
                background: isDarkMode ? 'rgba(10,16,32,0.97)' : 'rgba(255,255,255,0.88)',
                backdropFilter: 'blur(24px)',
            }}
        >
            {/* Brand */}
            <div className="flex items-center gap-3 mb-7">
                <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-white text-lg shadow-xl shrink-0"
                    style={{ background: 'linear-gradient(135deg, #1e293b 0%, #6366f1 100%)', boxShadow: '0 6px 20px rgba(99,102,241,0.35), inset 0 1px 0 rgba(255,255,255,0.15)' }}
                >
                    ✧
                </div>
                <div>
                    <h1
                        className="text-[22px] font-black tracking-[0.11em] leading-none"
                        style={{
                            background: isDarkMode
                                ? 'linear-gradient(135deg, #ffffff 0%, #c7d2fe 60%, #818cf8 100%)'
                                : 'linear-gradient(135deg, #0f172a 0%, #3730a3 60%, #6366f1 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        SAVIOR ONE
                    </h1>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-0.5 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        Human Resource Management
                    </p>
                </div>
            </div>

            {/* Welcome */}
            <div className="mb-6">
                <h2 className={`text-xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Welcome back 👋</h2>
                <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>Sign in to your workspace to continue</p>
            </div>

            {/* Error */}
            {error && (
                <div
                    className="mb-4 px-3.5 py-2.5 rounded-xl text-xs font-medium flex items-center gap-2 text-red-600"
                    style={{ background: isDarkMode ? 'rgba(239,68,68,0.10)' : 'rgba(254,226,226,0.85)', border: '1px solid rgba(239,68,68,0.22)', animation: 'scaleIn 0.2s ease-out both' }}
                >
                    ⚠️ {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>Email Address</label>
                    <div className="relative">
                        <Mail className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200 ${emailFocused || email ? 'text-indigo-500' : isDarkMode ? 'text-slate-400' : 'text-gray-400'}`} />
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            onFocus={() => setEmailFocused(true)}
                            onBlur={() => setEmailFocused(false)}
                            placeholder="admin@saviorone.com"
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all duration-200 ${isDarkMode ? 'text-white placeholder-slate-500' : 'text-gray-800 placeholder-gray-300'}`}
                            style={{
                                background: isDarkMode ? (emailFocused ? 'rgba(30,41,59,0.8)' : 'rgba(30,41,59,0.5)') : (emailFocused ? 'rgba(255,255,255,0.98)' : 'rgba(248,250,252,0.8)'),
                                border: emailFocused ? '1.5px solid rgba(99,102,241,0.6)' : isDarkMode ? '1px solid rgba(255,255,255,0.10)' : '1px solid rgba(209,213,219,0.6)',
                                boxShadow: emailFocused ? '0 0 0 3px rgba(99,102,241,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
                            }}
                        />
                    </div>
                </div>

                {/* Password */}
                <div>
                    <label className={`block text-xs font-semibold mb-1.5 ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>Password</label>
                    <div className="relative">
                        <Lock className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors duration-200 ${passFocused || password ? 'text-indigo-500' : isDarkMode ? 'text-slate-400' : 'text-gray-400'}`} />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            onFocus={() => setPassFocused(true)}
                            onBlur={() => setPassFocused(false)}
                            placeholder="Enter your password"
                            className={`w-full pl-10 pr-12 py-2.5 rounded-xl text-sm outline-none transition-all duration-200 ${isDarkMode ? 'text-white placeholder-slate-500' : 'text-gray-800 placeholder-gray-300'}`}
                            style={{
                                background: isDarkMode ? (passFocused ? 'rgba(30,41,59,0.8)' : 'rgba(30,41,59,0.5)') : (passFocused ? 'rgba(255,255,255,0.98)' : 'rgba(248,250,252,0.8)'),
                                border: passFocused ? '1.5px solid rgba(99,102,241,0.6)' : isDarkMode ? '1px solid rgba(255,255,255,0.10)' : '1px solid rgba(209,213,219,0.6)',
                                boxShadow: passFocused ? '0 0 0 3px rgba(99,102,241,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(p => !p)}
                            className={`absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`}
                            tabIndex={-1}
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Remember + Forgot */}
                <div className="flex items-center justify-between pt-0.5">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                        <div
                            onClick={() => setRememberMe(r => !r)}
                            className="relative w-9 h-5 rounded-full transition-all duration-300 cursor-pointer"
                            style={{ background: rememberMe ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : isDarkMode ? 'rgba(51,65,85,0.8)' : 'rgba(203,213,225,0.8)', boxShadow: rememberMe ? '0 2px 10px rgba(99,102,241,0.3)' : 'none' }}
                        >
                            <span className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300" style={{ left: rememberMe ? 'calc(100% - 18px)' : '2px' }} />
                        </div>
                        <span className={`text-xs font-medium ${isDarkMode ? 'text-slate-300' : 'text-gray-500'}`}>Remember me</span>
                    </label>
                    <button type="button" className="text-xs font-semibold text-indigo-500 hover:text-indigo-600 transition-colors">Forgot password?</button>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 rounded-xl text-white text-sm font-bold tracking-wide transition-all duration-300"
                    style={{
                        background: isLoading ? 'linear-gradient(135deg, #6366f180, #8b5cf680)' : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                        boxShadow: isLoading ? 'none' : '0 6px 20px rgba(99,102,241,0.38)',
                        letterSpacing: '0.04em',
                    }}
                    onMouseEnter={e => { if (!isLoading) { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 10px 28px rgba(99,102,241,0.46)'; } }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 6px 20px rgba(99,102,241,0.38)'; }}
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                            Signing in…
                        </span>
                    ) : 'Sign In →'}
                </button>
            </form>

            {/* Demo hint */}
            <div className="flex items-center gap-3 mt-6 mb-3">
                <div className="flex-1 h-px" style={{ background: isDarkMode ? 'rgba(255,255,255,0.07)' : 'rgba(209,213,219,0.5)' }} />
                <span className={`text-[11px] ${isDarkMode ? 'text-slate-600' : 'text-gray-400'}`}>Demo Access</span>
                <div className="flex-1 h-px" style={{ background: isDarkMode ? 'rgba(255,255,255,0.07)' : 'rgba(209,213,219,0.5)' }} />
            </div>
            <div
                className="rounded-xl px-4 py-2.5 text-xs text-center"
                style={{ background: isDarkMode ? 'rgba(99,102,241,0.08)' : 'rgba(99,102,241,0.05)', border: isDarkMode ? '1px solid rgba(99,102,241,0.18)' : '1px solid rgba(99,102,241,0.12)' }}
            >
                <p className={isDarkMode ? 'text-slate-400' : 'text-gray-500'}>
                    Use <span className="font-semibold text-indigo-500">any email</span> &amp; <span className="font-semibold text-indigo-500">any password</span>
                </p>
            </div>

            <p className={`text-center text-[10px] mt-4 ${isDarkMode ? 'text-slate-600' : 'text-gray-400'}`}>
                Protected by enterprise-grade security · v2.0
            </p>
        </div>
    );
}
