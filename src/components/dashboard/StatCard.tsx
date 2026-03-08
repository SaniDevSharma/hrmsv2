import { useState, useEffect } from 'react';
import { Users, TrendingUp } from 'lucide-react';

interface StatCardProps {
    total: number;
    subtitle: string;
}

export function StatCard({ total, subtitle }: StatCardProps) {
    const [displayCount, setDisplayCount] = useState(0);

    useEffect(() => {
        setDisplayCount(0);
        const duration = 1200;
        const steps = 40;
        const increment = total / steps;
        let current = 0;
        let cancelled = false;
        const timer = setInterval(() => {
            if (cancelled) return;
            current += increment;
            if (current >= total) {
                setDisplayCount(total);
                clearInterval(timer);
            } else {
                setDisplayCount(Math.floor(current));
            }
        }, duration / steps);
        return () => { cancelled = true; clearInterval(timer); };
    }, [total]);

    return (
        <div
            className="relative text-white rounded-[1.5rem] p-6 overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
            style={{
                background: 'linear-gradient(135deg, #6366f1 0%, #7c3aed 40%, #a855f7 100%)',
                boxShadow: '0 8px 32px rgba(99, 102, 241, 0.3), 0 2px 8px rgba(0,0,0,0.1)',
            }}
        >
            {/* Decorative orbs */}
            <div
                className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }}
            />
            <div
                className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full opacity-15"
                style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }}
            />

            <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-2.5 font-medium text-sm">
                        <span
                            className="p-2 rounded-xl"
                            style={{
                                background: 'rgba(255,255,255,0.15)',
                                backdropFilter: 'blur(8px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                            }}
                        >
                            <Users className="w-4 h-4" />
                        </span>
                        Total Employees
                    </div>
                    {/* Trend badge */}
                    <div
                        className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl"
                        style={{
                            background: 'rgba(255,255,255,0.15)',
                            backdropFilter: 'blur(8px)',
                            border: '1px solid rgba(255,255,255,0.1)',
                        }}
                    >
                        <TrendingUp className="w-3.5 h-3.5" />
                        +5.2%
                    </div>
                </div>
                <div
                    className="text-6xl font-extrabold mb-2 tracking-tight tabular-nums"
                    style={{ textShadow: '0 2px 20px rgba(0,0,0,0.15)' }}
                >
                    {displayCount.toLocaleString()}
                </div>
                <div className="text-sm text-white/70">{subtitle}</div>
            </div>
        </div>
    );
}
