import { useEffect, useState } from 'react';
import { api } from '../services/apiService';
import type { Employee } from '../types';
import { EmployeeTable } from '../components/employee/EmployeeTable';
import { AddEmployeeModal } from '../components/employee/AddEmployeeModal';
import { EditEmployeeModal } from '../components/employee/EditEmployeeModal';
import { showToast } from '../components/ui/Toast';

export function EmployeeDirectory() {
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<Employee | null>(null);
    const [isDarkMode, setIsDarkMode] = useState(false);

    useEffect(() => {
        setIsDarkMode(document.documentElement.classList.contains('dark'));
        const observer = new MutationObserver(() => {
            setIsDarkMode(document.documentElement.classList.contains('dark'));
        });
        observer.observe(document.documentElement, { attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        api.getEmployees().then(data => {
            setEmployees(data);
            setLoading(false);
        });
    }, []);

    const handleAddEmployee = (employee: Employee) => {
        setEmployees(prev => [employee, ...prev]);
        showToast('success', 'Employee Added', `${employee.name} has been onboarded successfully.`);
    };

    const handleEditEmployee = (updated: Employee) => {
        setEmployees(prev => prev.map(e => e.id === updated.id ? updated : e));
        showToast('success', 'Changes Saved', `${updated.name}'s profile has been updated.`);
    };

    const handleDeleteEmployee = (id: string) => {
        const emp = employees.find(e => e.id === id);
        setEmployees(prev => prev.filter(e => e.id !== id));
        showToast('info', 'Employee Removed', `${emp?.name || id} has been removed.`);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="flex flex-col items-center gap-3">
                    <div
                        className="w-10 h-10 rounded-xl animate-spin"
                        style={{
                            background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
                            opacity: 0.7,
                        }}
                    />
                    <span className="text-sm text-gray-400 dark:text-slate-400 font-medium">Loading employees…</span>
                </div>
            </div>
        );
    }

    return (
        <>
            <div style={{ animation: 'fadeInUp 0.5s ease-out both' }}>
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl font-bold gradient-text dark:text-white dark:!bg-none dark:!text-fill-color-initial">Employees</h1>
                    <p className="text-sm text-gray-400 dark:text-slate-400 mt-1 font-medium">Manage your team members and their details here.</p>
                </div>
                <EmployeeTable
                    employees={employees}
                    onAddClick={() => setIsAddModalOpen(true)}
                    onEditClick={(emp) => setEditTarget(emp)}
                    onDeleteClick={handleDeleteEmployee}
                />
            </div>
            <AddEmployeeModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onAdd={handleAddEmployee}
                isDarkMode={isDarkMode}
            />
            <EditEmployeeModal
                isOpen={!!editTarget}
                employee={editTarget}
                onClose={() => setEditTarget(null)}
                onSave={handleEditEmployee}
                isDarkMode={isDarkMode}
            />
        </>
    );
}
