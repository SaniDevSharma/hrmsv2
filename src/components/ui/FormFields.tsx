import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Camera } from 'lucide-react';

// ── Section Header ────────────────────────────────────────────────────────────

export function SectionHeader({ icon, label, isDarkMode }: { icon: React.ReactNode; label: string; isDarkMode?: boolean }) {
    return (
        <div className="flex items-center gap-2 mb-4 pb-2" style={{ borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' }}>
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)' }}>
                <span className={isDarkMode ? 'text-slate-300' : 'text-gray-600'}>{icon}</span>
            </div>
            <span className={`text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>{label}</span>
        </div>
    );
}

// ── Input Field ───────────────────────────────────────────────────────────────

export function InputField({ label, value, onChange, type = 'text', icon, isDarkMode, placeholder, required, readOnly }: {
    label: string; value: string; onChange?: (v: string) => void; type?: string; icon?: React.ReactNode; isDarkMode?: boolean; placeholder?: string; required?: boolean; readOnly?: boolean;
}) {
    const [focused, setFocused] = useState(false);
    return (
        <div>
            <label className={`block text-xs font-semibold mb-1.5 ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                {label}{required && <span className="text-red-400 ml-0.5">*</span>}
            </label>
            <div className="relative">
                {icon && <div className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 transition-colors duration-200 ${focused || value ? 'text-indigo-500' : isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>{icon}</div>}
                <input
                    type={type}
                    value={value}
                    readOnly={readOnly}
                    onChange={e => onChange?.(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder={placeholder}
                    className={`w-full ${icon ? 'pl-9' : 'pl-3.5'} pr-3.5 py-2.5 rounded-xl text-sm outline-none transition-all duration-200 ${isDarkMode ? 'text-white placeholder-slate-500' : 'text-gray-800 placeholder-gray-400'} ${readOnly ? 'cursor-default' : ''}`}
                    style={{
                        background: readOnly
                            ? (isDarkMode ? 'rgba(30,41,59,0.25)' : 'rgba(243,244,246,0.7)')
                            : (isDarkMode ? (focused ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)') : (focused ? '#ffffff' : 'rgba(0,0,0,0.02)')),
                        border: focused && !readOnly
                            ? '1.5px solid #0071e3'
                            : isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                        boxShadow: focused && !readOnly ? '0 0 0 3px rgba(0,113,227,0.15)' : 'none',
                    }}
                />
            </div>
        </div>
    );
}

// ── Select Field ──────────────────────────────────────────────────────────────

export function SelectField({ label, value, onChange, options, icon, isDarkMode, required }: {
    label: string; value: string; onChange: (v: string) => void; options: string[]; icon?: React.ReactNode; isDarkMode?: boolean; required?: boolean;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
        document.addEventListener('mousedown', h);
        return () => document.removeEventListener('mousedown', h);
    }, []);
    return (
        <div>
            <label className={`block text-xs font-semibold mb-1.5 ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>
                {label}{required && <span className="text-red-400 ml-0.5">*</span>}
            </label>
            <div className="relative" ref={ref}>
                <button
                    type="button"
                    onClick={() => setOpen(o => !o)}
                    className={`w-full flex items-center gap-2 pl-3.5 pr-3.5 py-2.5 rounded-xl text-sm text-left outline-none transition-all duration-200 ${value ? (isDarkMode ? 'text-white' : 'text-gray-800') : (isDarkMode ? 'text-slate-500' : 'text-gray-400')}`}
                    style={{
                        background: isDarkMode ? (open ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)') : (open ? '#ffffff' : 'rgba(0,0,0,0.02)'),
                        border: open ? '1.5px solid #0071e3' : isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
                        boxShadow: open ? '0 0 0 3px rgba(0,113,227,0.15)' : 'none',
                    }}
                >
                    {icon && <span className={`shrink-0 w-3.5 h-3.5 ${value ? 'text-indigo-500' : isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>{icon}</span>}
                    <span className="flex-1 truncate">{value || `Select ${label}`}</span>
                    <ChevronDown className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''} ${isDarkMode ? 'text-slate-500' : 'text-gray-400'}`} />
                </button>
                {open && (
                    <div className="absolute z-50 top-full left-0 right-0 mt-1.5 rounded-xl overflow-hidden shadow-lg" style={{ background: isDarkMode ? 'rgba(44,44,46,0.98)' : 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', animation: 'scaleIn 0.14s ease-out both' }}>
                        <div className="max-h-44 overflow-y-auto custom-scrollbar py-1">
                            {options.map(opt => (
                                <button key={opt} type="button" onClick={() => { onChange(opt); setOpen(false); }}
                                    className={`w-full text-left px-4 py-2 text-sm transition-all duration-150 ${value === opt ? (isDarkMode ? 'bg-white/15 text-white font-semibold' : 'bg-black/5 text-black font-semibold') : (isDarkMode ? 'text-slate-300 hover:bg-white/10 hover:text-white' : 'text-gray-700 hover:bg-black/5 hover:text-black')}`}
                                >{opt}</button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

// ── Photo Upload ──────────────────────────────────────────────────────────────

export function PhotoUpload({ preview, onChange, isDarkMode }: { preview: string; onChange: (url: string) => void; isDarkMode?: boolean }) {
    const inputRef = useRef<HTMLInputElement>(null);
    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        onChange(url);
    };
    return (
        <div className="flex items-center gap-4">
            <div
                className="relative w-20 h-20 rounded-full overflow-hidden shrink-0 cursor-pointer group"
                onClick={() => inputRef.current?.click()}
                style={{ border: isDarkMode ? '2px dashed rgba(255,255,255,0.2)' : '2px dashed rgba(0,0,0,0.15)', background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)' }}
            >
                {preview ? (
                    <>
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                            <Camera className="w-5 h-5 text-white" />
                        </div>
                    </>
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1">
                        <Camera className={`w-6 h-6 ${isDarkMode ? 'text-indigo-400/50' : 'text-indigo-400/60'}`} />
                        <span className={`text-[9px] font-semibold ${isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>UPLOAD</span>
                    </div>
                )}
            </div>
            <div>
                <p className={`text-xs font-semibold mb-1 ${isDarkMode ? 'text-slate-200' : 'text-gray-700'}`}>Profile Photo</p>
                <p className={`text-[11px] mb-2 ${isDarkMode ? 'text-slate-500' : 'text-gray-400'}`}>JPG, PNG or WebP · Max 2 MB</p>
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full transition-all duration-200"
                    style={{ background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)', color: isDarkMode ? '#fff' : '#000' }}
                >
                    {preview ? 'Change Photo' : 'Choose File'}
                </button>
                <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
            </div>
        </div>
    );
}
