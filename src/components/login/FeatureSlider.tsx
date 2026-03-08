import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface SlideData {
    emoji: string;
    tag: string;
    title: string;
    description: string;
    accentSoft: string;
    stats: { label: string; value: string }[];
    features: string[];
    bg: string;
}

interface FeatureSliderProps {
    slides: SlideData[];
    activeSlide: number;
    isAnimating: boolean;
    slideDirection: 'left' | 'right';
    onGoToSlide: (index: number, dir: 'left' | 'right') => void;
    onPrev: () => void;
    onNext: () => void;
}

export function FeatureSlider({ slides, activeSlide, isAnimating, slideDirection, onGoToSlide, onPrev, onNext }: FeatureSliderProps) {
    const slide = slides[activeSlide];

    return (
        <div
            className="hidden md:flex flex-col w-[48%] shrink-0 relative overflow-hidden"
            style={{ background: slide.bg, transition: 'background 0.7s ease', minHeight: '620px' }}
        >
            {/* Dot grid overlay */}
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
            {/* Glow blobs */}
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, ${slide.accentSoft} 0%, transparent 70%)`, transition: 'background 0.6s ease' }} />
            <div className="absolute -top-16 -left-16 w-56 h-56 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, ${slide.accentSoft} 0%, transparent 70%)`, transition: 'background 0.6s ease' }} />

            {/* Top brand */}
            <div className="relative z-10 px-8 pt-8 flex items-center gap-2.5 shrink-0">
                <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-base shrink-0"
                    style={{ background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.22)', boxShadow: '0 4px 16px rgba(0,0,0,0.25)' }}
                >
                    ✧
                </div>
                <div>
                    <span className="text-[15px] font-black tracking-[0.16em] text-white block" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>
                        SAVIOR ONE
                    </span>
                    <span className="text-[9px] text-white/45 font-semibold uppercase tracking-[0.22em]">HRMS Platform v2.0</span>
                </div>
                <span className="ml-auto text-[11px] font-bold text-white/35 tabular-nums">
                    {String(activeSlide + 1).padStart(2, '0')}/{String(slides.length).padStart(2, '0')}
                </span>
            </div>

            {/* Slide content */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-8 py-6">
                <div
                    key={activeSlide}
                    style={{
                        animation: isAnimating
                            ? `slideOut${slideDirection === 'left' ? 'Left' : 'Right'} 0.28s ease-out both`
                            : 'sliderFadeIn 0.42s ease-out both',
                    }}
                >
                    <span
                        className="inline-block text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest text-white/80 mb-4"
                        style={{ background: 'rgba(255,255,255,0.11)', border: '1px solid rgba(255,255,255,0.16)' }}
                    >
                        {slide.tag}
                    </span>

                    <div
                        className="w-13 h-13 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5"
                        style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.16)', boxShadow: `0 8px 24px ${slide.accentSoft}` }}
                    >
                        {slide.emoji}
                    </div>

                    <h2 className="text-[22px] font-extrabold text-white mb-3 leading-tight" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}>
                        {slide.title}
                    </h2>
                    <p className="text-[13px] leading-relaxed text-white/60 mb-6 max-w-xs">
                        {slide.description}
                    </p>

                    <div className="flex gap-5 mb-6">
                        {slide.stats.map(s => (
                            <div key={s.label}>
                                <div className="text-xl font-black text-white mb-0.5" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>{s.value}</div>
                                <div className="text-[10px] text-white/45 font-semibold uppercase tracking-wider">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                        {slide.features.map(f => (
                            <span
                                key={f}
                                className="text-[11px] px-2.5 py-1 rounded-lg text-white/75 font-medium"
                                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.11)' }}
                            >
                                ✓ {f}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom nav */}
            <div className="relative z-10 px-8 pb-7 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-1.5">
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => onGoToSlide(i, i > activeSlide ? 'left' : 'right')}
                            className="rounded-full transition-all duration-300"
                            style={{ width: i === activeSlide ? '24px' : '7px', height: '7px', background: i === activeSlide ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.28)' }}
                        />
                    ))}
                </div>
                <div className="flex gap-1.5">
                    {[{ icon: ChevronLeft, action: onPrev }, { icon: ChevronRight, action: onNext }].map(({ icon: Icon, action }, idx) => (
                        <button
                            key={idx}
                            onClick={action}
                            className="w-8 h-8 rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-all duration-200"
                            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                            onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.16)'}
                            onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.08)'}
                        >
                            <Icon className="w-3.5 h-3.5" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
