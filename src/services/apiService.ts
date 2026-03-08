import mockEmployees from '../data/mockEmployees.json';
import mockAttendance from '../data/mockAttendance.json';
import mockStats from '../data/mockStats.json';
import type { Employee, AttendanceRecord, DashboardStats } from '../types';

export const api = {
    getEmployees: async (): Promise<Employee[]> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(mockEmployees as Employee[]), 400); // simulate network delay
        });
    },
    getAttendance: async (): Promise<AttendanceRecord[]> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(mockAttendance as AttendanceRecord[]), 300);
        });
    },
    getDashboardStats: async (): Promise<DashboardStats> => {
        return new Promise((resolve) => {
            setTimeout(() => resolve(mockStats as unknown as DashboardStats), 250);
        });
    }
};
