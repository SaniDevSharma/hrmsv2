import { useRef, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface ProfileMenuProps {
    isDarkMode: boolean;
}

export function ProfileMenu({ isDarkMode }: ProfileMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="block focus:outline-none transition-transform duration-200 hover:scale-[1.05]"
            >
                <img
                    src="https://i.pravatar.cc/150?img=11"
                    alt="Profile"
                    className="w-10 h-10 rounded-xl object-cover shadow-sm pointer-events-none"
                    style={{
                        border: '2px solid rgba(255,255,255,0.6)',
                        boxShadow: isOpen
                            ? '0 0 0 2px rgba(99, 102, 241, 0.4), 0 2px 12px rgba(0,0,0,0.08)'
                            : '0 2px 12px rgba(0,0,0,0.08)',
                    }}
                />
            </button>

            {isOpen && (
                <div
                    className="absolute top-full right-0 mt-3 w-56 p-2 rounded-2xl shadow-xl z-[80] origin-top-right"
                    style={{
                        background: isDarkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.85)',
                        backdropFilter: 'blur(20px)',
                        border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(229, 231, 235, 0.6)',
                        animation: 'scaleIn 0.2s ease-out both',
                    }}
                >
                    <div
                        className="px-3 py-2 border-b"
                        style={{ borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(229, 231, 235, 0.5)' }}
                    >
                        <p className={cn('text-sm font-semibold', isDarkMode ? 'text-white' : 'text-gray-800')}>Administrator</p>
                        <p className={cn('text-xs truncate', isDarkMode ? 'text-gray-400' : 'text-gray-500')}>admin@saviorone.com</p>
                    </div>
                    <div className="py-2">
                        {[
                            { name: 'Edit Profile', path: '/settings/profile' },
                            { name: 'Change Password', path: '/settings/security' },
                            { name: 'Preferences', path: '/settings/preferences' },
                        ].map((item) => (
                            <Link
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    'block px-3 py-2 rounded-xl transition-all duration-200 text-sm mb-1',
                                    isDarkMode
                                        ? 'text-gray-300 hover:bg-slate-800 hover:text-white'
                                        : 'text-gray-600 hover:bg-gray-100/50 hover:text-gray-900'
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                    <div
                        className="pt-2 border-t"
                        style={{ borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(229, 231, 235, 0.5)' }}
                    >
                        <button
                            onClick={() => {
                                setIsOpen(false);
                                navigate('/login');
                            }}
                            className={cn(
                                'w-full text-left px-3 py-2 rounded-xl transition-all duration-200 text-sm font-medium',
                                isDarkMode
                                    ? 'text-red-400 hover:bg-red-500/10 hover:text-red-300'
                                    : 'text-red-500 hover:bg-red-50 hover:text-red-600'
                            )}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
