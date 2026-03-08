export interface Employee {
    id: string;
    name: string;
    avatar: string;
    role: string;
    department: string;
    productivityScore: number;
    joinedDate: string;
    employmentType: 'Full-Time' | 'Part-Time' | 'Contract';
    phoneNumber: string;
    status: 'Effective' | 'Absent' | 'On-site' | 'Leave';
}

export interface AttendanceRecord {
    id: string;
    employeeId: string;
    employeeName: string;
    avatar: string;
    department: string;
    status: 'Arrived Late' | 'Punctual' | 'Absent';
    time: string;
    type: 'Check-in' | 'Check-out';
}

export interface DashboardStats {
    totalEmployees: number;
    activeToday: number;
    newHiresToday: number;
    openPositions: number;
    topPerformers: {
        id: string;
        name: string;
        avatar: string;
        score: number;
    }[];
    departmentBreakdown: {
        department: string;
        count: number;
    }[];
    attendanceSnapshot: {
        checkedIn: number;
        late: number;
        absent: number;
    };
    leaveRequests: {
        pending: number;
        total: number;
    };
}
