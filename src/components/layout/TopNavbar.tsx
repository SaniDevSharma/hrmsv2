import { Bell } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useState, useEffect } from 'react';
import { ClockWidget } from './ClockWidget';
import { ThemeToggle } from './ThemeToggle';
import { ProfileMenu } from './ProfileMenu';
import { NavLinks } from './NavLinks';

export function TopNavbar() {
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
    }, []);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <nav className="flex flex-col xl:flex-row justify-between items-center mb-6 gap-4 px-2 py-2">
            {/* Logo */}
            <div className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight px-2 shrink-0">
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-sm shadow-sm"
                    style={{
                        background: isDarkMode ? '#f5f5f7' : '#1d1d1f',
                        color: isDarkMode ? '#1d1d1f' : '#f5f5f7',
                    }}
                >
                    ✧
                </div>
                <span className="gradient-text-logo">SAVIOR ONE</span>
            </div>

            {/* Navigation Links */}
            <NavLinks isDarkMode={isDarkMode} />

            {/* Right Actions */}
            <div className="flex items-center gap-3 shrink-0">
                <ClockWidget />
                <ThemeToggle isDarkMode={isDarkMode} onToggle={toggleDarkMode} />

                {/* Bell */}
                <button
                    className={cn(
                        'w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300',
                        isDarkMode ? 'text-gray-300 hover:text-white bg-white/10 hover:bg-white/20' : 'text-gray-600 hover:text-black bg-black/5 hover:bg-black/10'
                    )}
                >
                    <Bell className="w-4.5 h-4.5" />
                </button>

                <ProfileMenu isDarkMode={isDarkMode} />
            </div>
        </nav>
    );
}
