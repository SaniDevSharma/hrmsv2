import { AppCard } from '../components/landing/AppCard';
import { FeatureCard } from '../components/landing/FeatureCard';
import type { AppDef } from '../components/landing/AppCard';

/* ── helpers ── */
function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning,';
    if (h < 18) return 'Good Afternoon,';
    return 'Good Evening,';
}

/* ── data ── */
const apps: AppDef[] = [
    {
        id: 'hrms', title: 'HRMS', subtitle: 'Core HR Management',
        icon: '👥', status: 'Active', href: '/dashboard',
        accentFrom: '#6366f1', accentTo: '#8b5cf6',
        tags: ['Employees', 'Roles', 'Departments', 'Reports'],
        images: [
            'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80',
        ],
    },
    {
        id: 'timeoffice', title: 'Time Office', subtitle: 'Attendance & Scheduling',
        icon: '🕐', status: 'Active', href: '/employee',
        accentFrom: '#06b6d4', accentTo: '#3b82f6',
        tags: ['Shift Roster', 'Biometrics', 'Leave Mgmt', 'Analytics'],
        images: [
            'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
        ],
    },
    {
        id: 'payroll', title: 'Payroll', subtitle: 'Salary & Compliance',
        icon: '💰', status: 'Active', href: '/payroll',
        accentFrom: '#10b981', accentTo: '#059669',
        tags: ['Salary Process', 'Payslip Gen', 'TDS / Tax', 'Bank Transfer'],
        images: [
            'https://images.unsplash.com/photo-1554224155-98406852d0a7?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80',
        ],
    },
    {
        id: 'aerm', title: 'AERM', subtitle: 'Employee Relations',
        icon: '🤝', status: 'Active', href: '/aerm',
        accentFrom: '#8b5cf6', accentTo: '#a855f7',
        tags: ['Onboarding', 'Appraisals', 'Training', 'Exit Process'],
        images: [
            'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
        ],
    },
    {
        id: 'helpdesk', title: 'Help Desk', subtitle: 'IT & Facility Support',
        icon: '🎧', status: 'Active', href: '/helpdesk',
        accentFrom: '#f43f5e', accentTo: '#ec4899',
        tags: ['Ticketing', 'IT Support', 'SLA Tracking'],
        images: [
            'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=600&q=80',
        ],
    },
    {
        id: 'travel', title: 'Travel Desk', subtitle: 'Trip & Expense',
        icon: '✈️', status: 'Beta', href: '/travel',
        accentFrom: '#14b8a6', accentTo: '#06b6d4',
        tags: ['Trip Request', 'Expense Claim', 'Approvals'],
        images: [
            'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=600&q=80',
        ],
    },
];

/* ── Main Landing Page component ── */
/* NOTE: Rendered INSIDE <Layout> — so TopNavbar and glass-card wrapper are already provided */
export function LandingPage() {
    return (
        <div className="flex flex-col gap-8">

            {/* ── Hero ─────────────────────────────── */}
            <div className="text-center py-8" style={{ animation: 'fadeInUp 0.5s ease-out both' }}>
                {/* Status pill */}
                <div
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 cursor-default"
                    style={{
                        background: 'rgba(99,102,241,0.08)',
                        border: '1px solid rgba(99,102,241,0.2)',
                    }}
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-slate-400">All Systems Running</span>
                </div>

                <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="text-2xl font-black text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                        {getGreeting()}
                    </div>
                </div>

                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 text-gray-900 dark:text-white">
                    Enterprise{' '}
                    <span
                        style={{
                            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)',
                            backgroundSize: '200% 200%',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            animation: 'gradientShift 3s ease infinite',
                        }}
                    >
                        Ecosystem
                    </span>
                </h1>
                <p className="text-base md:text-lg text-gray-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
                    Seamlessly manage your workforce, operations, and resources from one unified, intelligent interface.
                </p>
            </div>

            {/* ── Stats bento row ─────────────────── */}
            <div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                style={{ animation: 'fadeInUp 0.5s ease-out 0.1s both' }}
            >
                {[
                    { v: '6', l: 'Active Apps', icon: '📦', bg: 'rgba(99,102,241,0.12)' },
                    { v: '450+', l: 'Active Users', icon: '👤', bg: 'rgba(16,185,129,0.12)' },
                    { v: '99.9%', l: 'Uptime', icon: '📈', bg: 'rgba(139,92,246,0.12)' },
                    { v: 'Fast', l: 'Performance', icon: '⚡', bg: 'rgba(245,158,11,0.12)' },
                ].map(s => (
                    <div key={s.l} className="glass-inner p-4 rounded-xl flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: s.bg }}>
                            {s.icon}
                        </div>
                        <div>
                            <div className="text-xl font-extrabold text-gray-800 dark:text-white">{s.v}</div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">{s.l}</div>
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Section label ───────────────────── */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-extrabold text-gray-800 dark:text-white">Available Applications</h2>
                    <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">Click any card to launch the module</p>
                </div>
                <div
                    className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 dark:text-indigo-400 cursor-default"
                    style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.18)' }}
                >
                    ✦ Explore Our Products
                </div>
            </div>

            {/* ── App cards grid ───────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {apps.map((app, i) => (
                    <div key={app.id} style={{ animation: `fadeInUp 0.5s ease-out ${0.12 + i * 0.06}s both` }}>
                        <AppCard app={app} />
                    </div>
                ))}
            </div>

            {/* ── Feature spotlight ─────────────────── */}
            <div style={{ animation: 'fadeInUp 0.5s ease-out 0.45s both' }}>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-gray-800 dark:text-white">
                        Powerful{' '}
                        <span style={{ background: 'linear-gradient(90deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                            HR Solutions
                        </span>
                    </h2>
                    <span className="text-xs text-gray-400 dark:text-slate-500">A complete suite for modern teams</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Time Office */}
                    <div className="glass-inner p-5 rounded-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(6,182,212,0.12)' }}>🕐</div>
                            <div>
                                <div className="font-bold text-sm text-gray-800 dark:text-white">Time Office</div>
                                <div className="text-xs text-gray-400 dark:text-slate-400">Attendance & Scheduling</div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-slate-400 mb-3 leading-relaxed">
                            Comprehensive time tracking with shift roster management, biometric integration, leave management, and powerful analytics.
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { icon: '📅', t: 'Shift Roster', s: 'Flexible scheduling' },
                                { icon: '👆', t: 'Biometrics', s: 'Face recognition' },
                                { icon: '✅', t: 'Leave Mgmt', s: 'Full tracking' },
                                { icon: '📊', t: 'Analytics', s: 'Deep insights' },
                                { icon: '⏱️', t: 'Overtime', s: 'Auto calculation' },
                                { icon: '🔔', t: 'Smart Alerts', s: 'Instant notify' },
                            ].map(f => <FeatureCard key={f.t} icon={f.icon} title={f.t} desc={f.s} />)}
                        </div>
                    </div>

                    {/* Payroll */}
                    <div className="glass-inner p-5 rounded-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'rgba(16,185,129,0.12)' }}>💰</div>
                            <div>
                                <div className="font-bold text-sm text-gray-800 dark:text-white">Payroll</div>
                                <div className="text-xs text-gray-400 dark:text-slate-400">Salary & Compliance</div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-slate-400 mb-3 leading-relaxed">
                            End-to-end payroll processing with salary calculations, payslip generation, TDS/tax compliance, and bank transfer integration.
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                            {[
                                { icon: '⚙️', t: 'Salary Process', s: 'One-click run' },
                                { icon: '📄', t: 'Payslip Gen', s: 'Auto PDF' },
                                { icon: '🏛️', t: 'TDS / Tax', s: 'Compliance' },
                                { icon: '🏦', t: 'Bank Transfer', s: 'Direct credit' },
                                { icon: '🛡️', t: 'PF & ESI', s: 'Auto deductions' },
                                { icon: '🥧', t: 'Cost Analytics', s: 'Salary insights' },
                            ].map(f => <FeatureCard key={f.t} icon={f.icon} title={f.t} desc={f.s} />)}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Footer ─────────────────────────────── */}
            <div
                className="text-center text-xs text-gray-400 dark:text-slate-600 py-3 border-t border-white/20 dark:border-white/5 flex flex-col md:flex-row items-center justify-center gap-2"
            >
                <span>© 2026 Savior HRMIS. All rights reserved.</span>
                <span className="hidden md:inline opacity-40">·</span>
                <div className="flex items-center gap-4">
                    {['Privacy Policy', 'Terms of Service', 'Support'].map(l => (
                        <a key={l} href="#" className="hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">{l}</a>
                    ))}
                </div>
            </div>

        </div>
    );
}
