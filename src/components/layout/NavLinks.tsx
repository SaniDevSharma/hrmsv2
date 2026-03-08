import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface NavLink {
    name: string;
    path: string;
    submenus?: { name: string; path: string }[];
}

interface NavLinksProps {
    isDarkMode: boolean;
}

const navLinks: NavLink[] = [
    {
        name: 'Dashboard', path: '/',
        submenus: [
            { name: 'Analytics', path: '/analytics' },
            { name: 'Company Overview', path: '/overview' },
        ],
    },
    {
        name: 'Employee', path: '/employee',
        submenus: [
            { name: 'Directory', path: '/employee' },
            { name: 'Onboarding', path: '/employee/onboarding' },
            { name: 'Offboarding', path: '/employee/offboarding' },
        ],
    },
    {
        name: 'Recruitment', path: '/recruitment',
        submenus: [
            { name: 'Job Postings', path: '/recruitment/jobs' },
            { name: 'Candidates', path: '/recruitment/candidates' },
            { name: 'Interviews', path: '/recruitment/interviews' },
        ],
    },
    {
        name: 'Attendance', path: '/attendance',
        submenus: [
            { name: 'Daily Logs', path: '/attendance/logs' },
            { name: 'Leave Requests', path: '/attendance/leaves' },
            { name: 'Timesheets', path: '/attendance/timesheets' },
        ],
    },
    {
        name: 'Payroll', path: '/payroll',
        submenus: [
            { name: 'Salary Processing', path: '/payroll/processing' },
            { name: 'Payslips', path: '/payroll/payslips' },
            { name: 'Tax Deductions', path: '/payroll/taxes' },
        ],
    },
    {
        name: 'Performance', path: '/performance',
        submenus: [
            { name: 'Reviews', path: '/performance/reviews' },
            { name: 'Goals', path: '/performance/goals' },
        ],
    },
    { name: 'Training', path: '/training' },
    { name: 'Assets', path: '/assets' },
    { name: 'Helpdesk', path: '/helpdesk' },
    { name: 'Settings', path: '/settings' },
    { name: 'Reports', path: '/reports' },
    { name: 'AI Insights', path: '/insights' },
];

/* ── Submenu dropdown (hover-based) ── */
function SubMenu({ items, isDarkMode }: { items: { name: string; path: string }[]; isDarkMode: boolean }) {
    const location = useLocation();
    return (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 pt-1 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 ease-out translate-y-2 group-hover:translate-y-0 z-[70]">
            <div
                className="min-w-[180px] p-2 rounded-2xl shadow-xl"
                style={{
                    background: isDarkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.90)',
                    backdropFilter: 'blur(20px)',
                    border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(229, 231, 235, 0.6)',
                }}
            >
                {items.map((sub) => {
                    const isSubActive = location.pathname === sub.path;
                    return (
                        <Link
                            key={sub.name}
                            to={sub.path}
                            className={cn(
                                'block px-4 py-2 rounded-xl transition-all duration-200 text-sm mb-1 last:mb-0',
                                isSubActive
                                    ? isDarkMode ? 'bg-white/10 text-white font-semibold' : 'bg-black/5 text-black font-semibold'
                                    : isDarkMode ? 'text-gray-300 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-black/5 hover:text-black'
                            )}
                        >
                            {sub.name}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}

/* ── Main NavLinks component ── */
export function NavLinks({ isDarkMode }: NavLinksProps) {
    const location = useLocation();
    const [isMoreOpen, setIsMoreOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsMoreOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    if (location.pathname === '/') return null;

    return (
        <div
            className="flex space-x-1 p-1 rounded-full text-sm font-medium max-w-full relative z-50 flex-wrap sm:flex-nowrap justify-center"
            style={{
                background: isDarkMode ? 'rgba(29, 29, 31, 0.72)' : 'rgba(229, 229, 234, 0.5)',
                backdropFilter: 'blur(24px)',
                border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.05)',
            }}
        >
            {navLinks.slice(0, 5).map((link) => {
                const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
                return (
                    <div key={link.name} className="relative group">
                        <Link
                            to={link.path}
                            className={cn(
                                'relative px-4 py-1.5 rounded-full transition-all duration-300 whitespace-nowrap block',
                                isActive
                                    ? isDarkMode ? 'text-white bg-white/15 font-semibold' : 'text-black bg-white shadow-sm font-semibold'
                                    : isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-black hover:bg-black/5'
                            )}
                        >
                            <div className="flex items-center gap-1">
                                {link.name}
                                {link.submenus && <ChevronDown className="w-3.5 h-3.5 opacity-50 group-hover:rotate-180 transition-transform duration-300" />}
                            </div>
                        </Link>
                        {link.submenus && <SubMenu items={link.submenus} isDarkMode={isDarkMode} />}
                    </div>
                );
            })}

            {/* More Dropdown */}
            {navLinks.length > 5 && (
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsMoreOpen(!isMoreOpen)}
                        className={cn(
                            'flex items-center gap-1.5 relative px-4 py-2 rounded-xl transition-all duration-300 whitespace-nowrap',
                            isMoreOpen
                                ? isDarkMode ? 'text-white bg-white/10 font-medium' : 'text-gray-900 bg-white/60 font-medium shadow-sm'
                                : isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/10' : 'text-gray-500 hover:text-gray-900 hover:bg-white/50'
                        )}
                    >
                        More <ChevronDown className={cn('w-4 h-4 transition-transform duration-200', isMoreOpen && 'rotate-180')} />
                    </button>

                    {isMoreOpen && (
                        <div
                            className="absolute top-full left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 mt-3 min-w-[200px] p-2 rounded-2xl shadow-xl z-[60] origin-top"
                            style={{
                                background: isDarkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.85)',
                                backdropFilter: 'blur(20px)',
                                border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(229, 231, 235, 0.6)',
                                animation: 'scaleIn 0.2s ease-out both',
                            }}
                        >
                            {navLinks.slice(5).map((link) => {
                                const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
                                return (
                                    <div key={link.name} className="relative group/more">
                                        <Link
                                            to={link.path}
                                            onClick={() => !link.submenus && setIsMoreOpen(false)}
                                            className={cn(
                                                'flex justify-between items-center px-4 py-2.5 rounded-xl transition-all duration-200 text-sm mb-1 last:mb-0',
                                                isActive
                                                    ? isDarkMode ? 'bg-indigo-500/20 text-indigo-300 font-semibold' : 'bg-indigo-50 text-indigo-600 font-semibold'
                                                    : isDarkMode ? 'text-gray-300 hover:bg-slate-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100/50 hover:text-gray-900'
                                            )}
                                        >
                                            {link.name}
                                            {link.submenus && <ChevronDown className="w-3.5 h-3.5 opacity-50 -rotate-90 group-hover/more:rotate-0 transition-transform duration-300" />}
                                        </Link>

                                        {link.submenus && (
                                            <div className="absolute top-0 right-full mr-2 opacity-0 pointer-events-none group-hover/more:opacity-100 group-hover/more:pointer-events-auto transition-all duration-300 translate-x-2 group-hover/more:translate-x-0 z-[75]">
                                                <div
                                                    className="min-w-[180px] p-2 rounded-2xl shadow-xl"
                                                    style={{
                                                        background: isDarkMode ? 'rgba(30, 41, 59, 0.98)' : 'rgba(255, 255, 255, 0.95)',
                                                        backdropFilter: 'blur(20px)',
                                                        border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(229, 231, 235, 0.6)',
                                                    }}
                                                >
                                                    {link.submenus.map((sub) => {
                                                        const isSubActive = location.pathname === sub.path;
                                                        return (
                                                            <Link
                                                                key={sub.name}
                                                                to={sub.path}
                                                                onClick={() => setIsMoreOpen(false)}
                                                                className={cn(
                                                                    'block px-4 py-2 rounded-xl transition-all duration-200 text-sm mb-1 last:mb-0',
                                                                    isSubActive
                                                                        ? isDarkMode ? 'bg-indigo-500/20 text-indigo-300 font-semibold' : 'bg-indigo-50 text-indigo-600 font-semibold'
                                                                        : isDarkMode ? 'text-gray-300 hover:bg-slate-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100/50 hover:text-gray-900'
                                                                )}
                                                            >
                                                                {sub.name}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
