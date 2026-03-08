import { Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/utils';

interface ThemeToggleProps {
    isDarkMode: boolean;
    onToggle: () => void;
}

export function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
    return (
        <button
            onClick={onToggle}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 relative overflow-hidden group"
            style={{
                background: isDarkMode ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255,255,255,0.5)',
                border: isDarkMode ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(209, 213, 219, 0.4)',
                backdropFilter: 'blur(8px)',
            }}
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
            <div className={cn(
                'transition-all duration-500 flex items-center justify-center absolute inset-0',
                isDarkMode ? 'transform -translate-y-full opacity-0' : 'transform translate-y-0 opacity-100'
            )}>
                <Moon className="w-4.5 h-4.5 text-indigo-600 group-hover:scale-110 transition-transform" />
            </div>
            <div className={cn(
                'transition-all duration-500 flex items-center justify-center absolute inset-0',
                isDarkMode ? 'transform translate-y-0 opacity-100' : 'transform translate-y-full opacity-0'
            )}>
                <Sun className="w-4.5 h-4.5 text-amber-500 group-hover:scale-110 transition-transform" />
            </div>
        </button>
    );
}
