import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { FeatureSlider } from '../components/login/FeatureSlider';
import type { SlideData } from '../components/login/FeatureSlider';
import { LoginForm } from '../components/login/LoginForm';

const slides: SlideData[] = [
    {
        emoji: '🧑‍💼',
        tag: 'Employee Management',
        title: 'Your Entire Workforce, One Place',
        description: 'Manage employee profiles, departments, roles and employment types from a single, beautiful dashboard. Onboard and offboard with zero friction.',
        accentSoft: 'rgba(99,102,241,0.22)',
        stats: [{ label: 'Employees', value: '2,400+' }, { label: 'Departments', value: '18' }, { label: 'Accuracy', value: '99.9%' }],
        features: ['Employee Directory', 'Role & Department Mgmt', 'Onboarding Workflows', 'Document Vault'],
        bg: 'linear-gradient(145deg, #1e1b4b, #312e81, #1e293b)',
    },
    {
        emoji: '📅',
        tag: 'Attendance & Leave',
        title: 'Smart Time & Attendance Tracking',
        description: 'Real-time check-in / check-out, automated leave approvals and insightful attendance snapshots keep your team on schedule.',
        accentSoft: 'rgba(6,182,212,0.22)',
        stats: [{ label: 'Accuracy', value: '98.5%' }, { label: 'Leave Types', value: '12' }, { label: 'Approval', value: '< 1 hr' }],
        features: ['Daily Check-in / Check-out', 'Leave Request & Approval', 'Overtime Tracking', 'Timesheets'],
        bg: 'linear-gradient(145deg, #0c1445, #0f2d5c, #0f172a)',
    },
    {
        emoji: '💰',
        tag: 'Payroll Processing',
        title: 'Automated, Accurate Payroll',
        description: 'Calculate salaries, apply tax deductions, generate payslips and disburse payments — all automated, all compliant, completely error-free.',
        accentSoft: 'rgba(16,185,129,0.22)',
        stats: [{ label: 'Accuracy', value: '100%' }, { label: 'Payslips/mo', value: '2,400' }, { label: 'Speed', value: '< 5 min' }],
        features: ['Salary Computation', 'Tax & Compliance', 'Payslip Generation', 'Multi-Currency'],
        bg: 'linear-gradient(145deg, #052e16, #0f172a, #1a1a2e)',
    },
    {
        emoji: '📊',
        tag: 'AI Insights & Performance',
        title: 'AI-Powered People Analytics',
        description: 'Set goals, run performance reviews and let AI surface actionable insights about productivity trends, flight risks and top performers.',
        accentSoft: 'rgba(249,115,22,0.22)',
        stats: [{ label: 'KPIs', value: '50+' }, { label: 'Review Cycle', value: 'Quarterly' }, { label: 'Prediction', value: '94%' }],
        features: ['Goal Setting & OKRs', 'Performance Reviews', 'AI Trend Analysis', 'Custom Reports'],
        bg: 'linear-gradient(145deg, #2d1208, #1e0a1a, #0f172a)',
    },
    {
        emoji: '🎓',
        tag: 'Recruitment & Training',
        title: 'Hire & Grow the Best Talent',
        description: 'Post jobs, screen candidates, schedule interviews and run structured training programs — all from one unified platform.',
        accentSoft: 'rgba(236,72,153,0.22)',
        stats: [{ label: 'Time-to-Hire', value: '−40%' }, { label: 'Modules', value: '200+' }, { label: 'Acceptance', value: '87%' }],
        features: ['Job Board & ATS', 'Interview Scheduler', 'Learning Management', 'Certification Tracking'],
        bg: 'linear-gradient(145deg, #2d0a2e, #1e0a2e, #0f172a)',
    },
];

export function LoginPage() {
    const navigate = useNavigate();
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [activeSlide, setActiveSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('left');

    useEffect(() => {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
    }, []);

    const toggleDarkMode = () => {
        setIsDarkMode(p => !p);
        document.documentElement.classList.toggle('dark');
    };

    const goToSlide = useCallback((index: number, dir: 'left' | 'right' = 'left') => {
        if (isAnimating) return;
        setIsAnimating(true);
        setSlideDirection(dir);
        setTimeout(() => { setActiveSlide(index); setIsAnimating(false); }, 320);
    }, [isAnimating]);

    const nextSlide = useCallback(() => goToSlide((activeSlide + 1) % slides.length, 'left'), [activeSlide, goToSlide]);
    const prevSlide = useCallback(() => goToSlide((activeSlide - 1 + slides.length) % slides.length, 'right'), [activeSlide, goToSlide]);

    useEffect(() => {
        const t = setInterval(nextSlide, 5000);
        return () => clearInterval(t);
    }, [nextSlide]);

    const handleLogin = async (email: string, password: string) => {
        setError('');
        if (!email || !password) { setError('Please fill in all fields.'); return; }
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 1400));
        setIsLoading(false);
        navigate('/dashboard');
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
            style={{
                background: isDarkMode
                    ? 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #312e81 100%)'
                    : 'linear-gradient(135deg, #e8e0f0 0%, #f0e6f0 15%, #f5ebe0 30%, #e8dff5 50%, #dbeafe 70%, #ede9fe 85%, #fce7f3 100%)',
                transition: 'background 0.5s ease',
            }}
        >
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', animation: 'float 8s ease-in-out infinite' }} />
                <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)', animation: 'float 10s ease-in-out infinite reverse' }} />
            </div>

            {/* Dark mode toggle */}
            <button
                onClick={toggleDarkMode}
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{ background: isDarkMode ? 'rgba(30,41,59,0.7)' : 'rgba(255,255,255,0.65)', border: isDarkMode ? '1px solid rgba(255,255,255,0.10)' : '1px solid rgba(209,213,219,0.5)', backdropFilter: 'blur(12px)', boxShadow: '0 4px 14px rgba(0,0,0,0.10)' }}
                title="Toggle theme"
            >
                {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {/* ── THE WINDOW ── */}
            <div
                className="relative w-full max-w-[960px] flex rounded-3xl overflow-hidden"
                style={{
                    animation: 'fadeInUp 0.55s ease-out both',
                    boxShadow: isDarkMode
                        ? '0 32px 80px rgba(0,0,0,0.55), 0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
                        : '0 32px 80px rgba(99,102,241,0.14), 0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
                }}
            >
                <FeatureSlider
                    slides={slides}
                    activeSlide={activeSlide}
                    isAnimating={isAnimating}
                    slideDirection={slideDirection}
                    onGoToSlide={goToSlide}
                    onPrev={prevSlide}
                    onNext={nextSlide}
                />

                <LoginForm
                    isDarkMode={isDarkMode}
                    onSubmit={handleLogin}
                    isLoading={isLoading}
                    error={error}
                />
            </div>
        </div>
    );
}
