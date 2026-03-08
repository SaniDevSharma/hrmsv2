import { useState, useEffect } from 'react';
import { X, User, Briefcase, Phone, Calendar, MapPin, Users, ShieldCheck } from 'lucide-react';
import type { Employee } from '../../types';
import { SectionHeader, InputField, SelectField, PhotoUpload } from '../ui/FormFields';

interface EditEmployeeModalProps {
    isOpen: boolean;
    employee: Employee | null;
    onClose: () => void;
    onSave: (updated: Employee) => void;
    isDarkMode?: boolean;
}

const departments = ['Engineering', 'Design', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations', 'Legal', 'Product', 'Customer Support'];
const roles = ['Software Engineer', 'Senior Engineer', 'Lead Engineer', 'Product Manager', 'UX Designer', 'HR Manager', 'Accountant', 'Marketing Specialist', 'Sales Representative', 'Operations Manager', 'Legal Counsel', 'Customer Support Agent'];
const employmentTypes: Employee['employmentType'][] = ['Full-Time', 'Part-Time', 'Contract'];
const statuses: Employee['status'][] = ['Effective', 'On-site', 'Absent', 'Leave'];
const genders = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];
const relationships = ['Spouse', 'Parent', 'Sibling', 'Child', 'Friend', 'Other'];
const countries = ['India', 'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'Singapore', 'UAE', 'Other'];

// ── Main Component ────────────────────────────────────────────────────────────

export function EditEmployeeModal({ isOpen, employee, onClose, onSave, isDarkMode }: EditEmployeeModalProps) {
    // Personal
    const [photo, setPhoto] = useState('');
    const [name, setName] = useState('');
    const [dob, setDob] = useState('');
    const [gender, setGender] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    // Address
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');
    // Employment
    const [role, setRole] = useState('');
    const [department, setDepartment] = useState('');
    const [employmentType, setEmploymentType] = useState<Employee['employmentType'] | ''>('');
    const [status, setStatus] = useState<Employee['status'] | ''>('Effective');
    const [reportingManager, setReportingManager] = useState('');
    // Identity
    const [nationalId, setNationalId] = useState('');
    const [taxId, setTaxId] = useState('');
    // Emergency
    const [emergencyName, setEmergencyName] = useState('');
    const [emergencyPhone, setEmergencyPhone] = useState('');
    const [emergencyRel, setEmergencyRel] = useState('');

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [saved, setSaved] = useState(false);

    const tabs = ['Personal', 'Address', 'Employment', 'Emergency'];
    const [activeTab, setActiveTab] = useState(tabs[0]);

    useEffect(() => {
        if (isOpen && employee) {
            setPhoto(employee.avatar || '');
            setName(employee.name);
            setPhone(employee.phoneNumber || '');
            setRole(employee.role);
            setDepartment(employee.department);
            setEmploymentType(employee.employmentType);
            setStatus(employee.status);
            // Reset extras
            setDob(''); setGender(''); setEmail('');
            setAddress(''); setCity(''); setCountry('');
            setReportingManager(''); setNationalId(''); setTaxId('');
            setEmergencyName(''); setEmergencyPhone(''); setEmergencyRel('');
            setErrors({}); setIsSubmitting(false); setSaved(false);
            setActiveTab(tabs[0]);
        }
    }, [isOpen, employee]);

    useEffect(() => {
        const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', h);
        return () => document.removeEventListener('keydown', h);
    }, [onClose]);

    if (!isOpen || !employee) return null;

    const validate = () => {
        const errs: Record<string, string> = {};
        if (!name.trim()) errs.name = 'Full name is required';
        if (!role) errs.role = 'Role is required';
        if (!department) errs.department = 'Department is required';
        if (!employmentType) errs.employmentType = 'Employment type is required';
        return errs;
    };

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        setErrors({});
        setIsSubmitting(true);
        await new Promise(r => setTimeout(r, 700));
        const updated: Employee = {
            ...employee,
            name: name.trim(),
            avatar: photo || employee.avatar,
            role,
            department,
            employmentType: employmentType as Employee['employmentType'],
            status: status as Employee['status'],
            phoneNumber: phone || employee.phoneNumber,
        };
        onSave(updated);
        setIsSubmitting(false);
        setSaved(true);
        setTimeout(() => onClose(), 850);
    };

    return (
        <>
            <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6">
                <div className="absolute inset-0" style={{ background: isDarkMode ? 'rgba(0,0,0,0.65)' : 'rgba(30,27,74,0.22)', backdropFilter: 'blur(6px)' }} onClick={onClose} />
                <div
                    className="relative w-full max-w-4xl flex flex-col rounded-3xl overflow-hidden shadow-2xl"
                    style={{
                        background: isDarkMode ? 'rgba(10,16,32,0.98)' : 'rgba(248,247,255,0.99)',
                        backdropFilter: 'blur(24px)',
                        border: isDarkMode ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(209,213,219,0.45)',
                        animation: 'scaleIn 0.3s cubic-bezier(0.16,1,0.3,1) both',
                        maxHeight: '85vh',
                    }}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-7 py-4 shrink-0" style={{ borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(209,213,219,0.35)' }}>
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)' }}>
                                <User className={`w-4.5 h-4.5 ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`} />
                            </div>
                            <div>
                                <h2 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Edit Employee</h2>
                                <p className={`text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-gray-400'}`}>
                                    Updating <span className="font-semibold text-indigo-500">{employee.name}</span> · <span className="font-mono">{employee.id}</span>
                                </p>
                            </div>
                        </div>
                        <button onClick={onClose} className={`w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-200 ${isDarkMode ? 'text-slate-400 hover:text-white hover:bg-white/10' : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100/60'}`}><X className="w-4 h-4" /></button>
                    </div>

                    {/* Tabs */}
                    <div className="flex px-7 py-2 gap-4 shrink-0" style={{ borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(209,213,219,0.35)' }}>
                        {tabs.map((t) => (
                            <button
                                key={t}
                                onClick={() => setActiveTab(t)}
                                className={`px-3 py-1.5 text-sm font-semibold transition-all duration-200 border-b-2 ${activeTab === t ? (isDarkMode ? 'border-white text-white' : 'border-indigo-600 text-indigo-700') : `border-transparent ${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* Scrollable body */}
                    <div className="flex-1 overflow-y-auto custom-scrollbar px-7 py-5 space-y-7">

                        {activeTab === 'Personal' && (
                            <section>
                                <SectionHeader icon={<User className="w-3.5 h-3.5" />} label="Personal Information" isDarkMode={isDarkMode} />
                                <div className="space-y-4">
                                    <PhotoUpload preview={photo} onChange={setPhoto} isDarkMode={isDarkMode} />
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="col-span-2">
                                            <InputField label="Full Name" value={name} onChange={setName} icon={<User className="w-3.5 h-3.5" />} isDarkMode={isDarkMode} placeholder="e.g. Jane Smith" required />
                                            {errors.name && <p className="text-[11px] text-red-500 mt-1">{errors.name}</p>}
                                        </div>
                                        <InputField label="Date of Birth" value={dob} onChange={setDob} type="date" icon={<Calendar className="w-3.5 h-3.5" />} isDarkMode={isDarkMode} />
                                        <SelectField label="Gender" value={gender} onChange={setGender} options={genders} isDarkMode={isDarkMode} />
                                        <InputField label="Email Address" value={email} onChange={setEmail} type="email" isDarkMode={isDarkMode} placeholder="jane@company.com" />
                                        <div>
                                            <InputField label="Phone Number" value={phone} onChange={setPhone} icon={<Phone className="w-3.5 h-3.5" />} isDarkMode={isDarkMode} placeholder="+91 98765 43210" />
                                            {errors.phone && <p className="text-[11px] text-red-500 mt-1">{errors.phone}</p>}
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'Address' && (
                            <section>
                                <SectionHeader icon={<MapPin className="w-3.5 h-3.5" />} label="Address" isDarkMode={isDarkMode} />
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="col-span-2">
                                        <InputField label="Address Line" value={address} onChange={setAddress} isDarkMode={isDarkMode} placeholder="Street, Building, Floor" />
                                    </div>
                                    <InputField label="City" value={city} onChange={setCity} isDarkMode={isDarkMode} placeholder="Mumbai" />
                                    <SelectField label="Country" value={country} onChange={setCountry} options={countries} isDarkMode={isDarkMode} />
                                </div>
                            </section>
                        )}

                        {activeTab === 'Employment' && (
                            <section className="space-y-7">
                                <div>
                                    <SectionHeader icon={<Briefcase className="w-3.5 h-3.5" />} label="Employment Details" isDarkMode={isDarkMode} />
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="col-span-2">
                                            <SelectField label="Role / Job Title" value={role} onChange={setRole} options={roles} icon={<Briefcase className="w-3.5 h-3.5" />} isDarkMode={isDarkMode} required />
                                            {errors.role && <p className="text-[11px] text-red-500 mt-1">{errors.role}</p>}
                                        </div>
                                        <div>
                                            <SelectField label="Department" value={department} onChange={setDepartment} options={departments} isDarkMode={isDarkMode} required />
                                            {errors.department && <p className="text-[11px] text-red-500 mt-1">{errors.department}</p>}
                                        </div>
                                        <div>
                                            <SelectField label="Employment Type" value={employmentType} onChange={v => setEmploymentType(v as Employee['employmentType'])} options={[...employmentTypes]} isDarkMode={isDarkMode} required />
                                            {errors.employmentType && <p className="text-[11px] text-red-500 mt-1">{errors.employmentType}</p>}
                                        </div>
                                        <SelectField label="Status" value={status} onChange={v => setStatus(v as Employee['status'])} options={[...statuses]} isDarkMode={isDarkMode} />
                                        {/* Read-only joined date */}
                                        <div>
                                            <label className={`block text-xs font-semibold mb-1.5 ${isDarkMode ? 'text-slate-300' : 'text-gray-600'}`}>Joined Date</label>
                                            <div className="relative">
                                                <Calendar className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 ${isDarkMode ? 'text-slate-500' : 'text-gray-300'}`} />
                                                <div className={`w-full pl-9 pr-3.5 py-2.5 rounded-xl text-sm ${isDarkMode ? 'text-slate-500' : 'text-gray-400'}`} style={{ background: isDarkMode ? 'rgba(30,41,59,0.25)' : 'rgba(243,244,246,0.7)', border: isDarkMode ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(209,213,219,0.4)' }}>
                                                    {employee.joinedDate} <span className="text-xs opacity-50">(read-only)</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            <InputField label="Reporting Manager" value={reportingManager} onChange={setReportingManager} icon={<Users className="w-3.5 h-3.5" />} isDarkMode={isDarkMode} placeholder="e.g. John Doe" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <SectionHeader icon={<ShieldCheck className="w-3.5 h-3.5" />} label="Identity & Compliance" isDarkMode={isDarkMode} />
                                    <div className="grid grid-cols-2 gap-3">
                                        <InputField label="National ID / Aadhaar" value={nationalId} onChange={setNationalId} isDarkMode={isDarkMode} placeholder="XXXX XXXX XXXX" />
                                        <InputField label="Tax ID / PAN" value={taxId} onChange={setTaxId} isDarkMode={isDarkMode} placeholder="ABCDE1234F" />
                                    </div>
                                </div>
                            </section>
                        )}

                        {activeTab === 'Emergency' && (
                            <section className="space-y-7">
                                <div>
                                    <SectionHeader icon={<Phone className="w-3.5 h-3.5" />} label="Emergency Contact" isDarkMode={isDarkMode} />
                                    <div className="grid grid-cols-2 gap-3">
                                        <InputField label="Contact Name" value={emergencyName} onChange={setEmergencyName} isDarkMode={isDarkMode} placeholder="Full name" />
                                        <InputField label="Contact Phone" value={emergencyPhone} onChange={setEmergencyPhone} icon={<Phone className="w-3.5 h-3.5" />} isDarkMode={isDarkMode} placeholder="+91 98765 43210" />
                                        <div className="col-span-2">
                                            <SelectField label="Relationship" value={emergencyRel} onChange={setEmergencyRel} options={relationships} isDarkMode={isDarkMode} />
                                        </div>
                                    </div>
                                </div>

                                {/* Employee ID — bottom badge */}
                                <div className="flex items-center justify-center pt-2">
                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1.5 rounded-full" style={{ background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)', color: isDarkMode ? '#fff' : '#000' }}>
                                        🪪 Employee ID: {employee.id}
                                    </span>
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="px-7 py-4 flex items-center gap-3 shrink-0" style={{ borderTop: isDarkMode ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(209,213,219,0.35)' }}>
                        <button type="button" onClick={onClose}
                            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isDarkMode ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100/70'}`}
                            style={{ border: isDarkMode ? '1px solid rgba(255,255,255,0.09)' : '1px solid rgba(209,213,219,0.5)' }}
                        >Cancel</button>
                        <button onClick={() => handleSubmit()} disabled={isSubmitting || saved}
                            className="flex-[2] py-2.5 rounded-xl text-white text-sm font-semibold transition-all duration-300"
                            style={{
                                background: saved ? '#34c759' : '#0071e3',
                                boxShadow: saved ? '0 4px 12px rgba(52,199,89,0.3)' : '0 4px 12px rgba(0,113,227,0.3)',
                                opacity: isSubmitting ? 0.8 : 1,
                            }}
                        >
                            {saved ? '✓ Changes Saved!' : isSubmitting ? (
                                <span className="flex items-center justify-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />Saving…</span>
                            ) : 'Save Changes →'}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
