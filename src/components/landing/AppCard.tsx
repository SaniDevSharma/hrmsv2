import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface AppDef {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    status: 'Active' | 'Beta';
    tags: string[];
    images: string[];
    href: string;
    accentFrom: string;
    accentTo: string;
}

export function AppCard({ app }: { app: AppDef }) {
    const [imgIdx, setImgIdx] = useState(0);
    const [hovered, setHovered] = useState(false);

    useEffect(() => {
        const t = setInterval(() => setImgIdx(p => (p + 1) % app.images.length), 4000);
        return () => clearInterval(t);
    }, [app.images.length]);

    return (
        <div
            className="glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl cursor-pointer transition-all duration-300"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Header */}
            <div className="px-5 py-4 flex items-center justify-between border-b border-white/20 dark:border-white/5">
                <div className="flex items-center gap-3">
                    <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl transition-transform duration-300"
                        style={{
                            background: `linear-gradient(135deg, ${app.accentFrom}22, ${app.accentTo}33)`,
                            transform: hovered ? 'scale(1.1) rotate(6deg)' : 'scale(1)',
                        }}
                    >
                        {app.icon}
                    </div>
                    <div>
                        <div className="font-bold text-gray-800 dark:text-white text-sm">{app.title}</div>
                        <div className="text-xs text-gray-500 dark:text-slate-400">{app.subtitle}</div>
                    </div>
                </div>
                <span
                    className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider"
                    style={{
                        background: app.status === 'Active' ? 'rgba(16,185,129,0.1)' : 'rgba(20,184,166,0.1)',
                        color: app.status === 'Active' ? '#10b981' : '#14b8a6',
                        border: `1px solid ${app.status === 'Active' ? 'rgba(16,185,129,0.2)' : 'rgba(20,184,166,0.2)'}`,
                    }}
                >
                    {app.status}
                </span>
            </div>

            {/* Image slider */}
            <div className="relative w-full h-44 overflow-hidden bg-gray-100 dark:bg-slate-800/60">
                {app.images.map((src, i) => (
                    <img
                        key={src}
                        src={src}
                        alt={app.title}
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                        style={{
                            opacity: i === imgIdx ? 1 : 0,
                            transform: hovered ? 'scale(1.06)' : 'scale(1)',
                            zIndex: i === imgIdx ? 1 : 0,
                        }}
                    />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />

                {/* Launch overlay */}
                <Link
                    to={app.href}
                    className="absolute inset-0 flex items-center justify-center z-20 transition-all duration-300"
                    style={{
                        backdropFilter: hovered ? 'blur(3px)' : 'blur(0px)',
                        background: hovered ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0)',
                        opacity: hovered ? 1 : 0,
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    <span
                        className="px-5 py-2 rounded-full text-sm font-bold text-white flex items-center gap-1.5"
                        style={{
                            background: `linear-gradient(135deg, ${app.accentFrom}, ${app.accentTo})`,
                            boxShadow: `0 4px 20px ${app.accentFrom}66`,
                            transform: hovered ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
                            transition: 'transform 0.3s ease',
                        }}
                    >
                        Launch App <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                </Link>
            </div>

            {/* Tags */}
            <div className="p-5 flex-grow">
                <p className="text-[10px] text-gray-400 dark:text-slate-500 mb-2.5 font-bold uppercase tracking-widest">Key Features</p>
                <div className="flex flex-wrap gap-1.5">
                    {app.tags.map(tag => (
                        <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold text-gray-600 dark:text-slate-300 transition-colors duration-200 cursor-default hover:text-indigo-600 dark:hover:text-indigo-400"
                            style={{
                                background: 'rgba(255,255,255,0.35)',
                                border: '1px solid rgba(255,255,255,0.45)',
                            }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
