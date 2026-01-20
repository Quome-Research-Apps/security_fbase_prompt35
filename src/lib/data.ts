import type { Announcement, Employee, EmployeeTreeNode, Role, TimeOffRequest, TimeOffBalance } from "./types";

const employees: Employee[] = [
  { id: 'emp_1', name: 'Alana Turing', title: 'CEO', department: 'Executive', email: 'alana.turing@empconnect.com', phone: '123-456-7890', location: 'New York, NY', profilePhoto: 'https://picsum.photos/seed/1/200/200', managerId: null, role: 'hr-admin' },
  { id: 'emp_2', name: 'Brian Kernighan', title: 'CTO', department: 'Engineering', email: 'brian.k@empconnect.com', phone: '123-456-7891', location: 'San Francisco, CA', profilePhoto: 'https://picsum.photos/seed/2/200/200', managerId: 'emp_1', role: 'manager' },
  { id: 'emp_3', name: 'Chloe Miller', title: 'Head of Marketing', department: 'Marketing', email: 'chloe.m@empconnect.com', phone: '123-456-7892', location: 'New York, NY', profilePhoto: 'https://picsum.photos/seed/3/200/200', managerId: 'emp_1', role: 'manager' },
  { id: 'emp_4', name: 'David Lee', title: 'Engineering Manager', department: 'Engineering', email: 'david.l@empconnect.com', phone: '123-456-7893', location: 'San Francisco, CA', profilePhoto: 'https://picsum.photos/seed/4/200/200', managerId: 'emp_2', role: 'manager' },
  { id: 'emp_5', name: 'Eva Chen', title: 'Lead Designer', department: 'Design', email: 'eva.c@empconnect.com', phone: '123-456-7894', location: 'Remote', profilePhoto: 'https://picsum.photos/seed/5/200/200', managerId: 'emp_2', role: 'manager' },
  { id: 'emp_6', name: 'Frank Wright', title: 'Senior Software Engineer', department: 'Engineering', email: 'frank.w@empconnect.com', phone: '123-456-7895', location: 'San Francisco, CA', profilePhoto: 'https://picsum.photos/seed/6/200/200', managerId: 'emp_4', role: 'employee' },
  { id: 'emp_7', name: 'Grace Hopper', title: 'Software Engineer', department: 'Engineering', email: 'grace.h@empconnect.com', phone: '123-456-7896', location: 'Remote', profilePhoto: 'https://picsum.photos/seed/7/200/200', managerId: 'emp_4', role: 'employee' },
  { id: 'emp_8', name: 'Henry Ford', title: 'Marketing Specialist', department: 'Marketing', email: 'henry.f@empconnect.com', phone: '123-456-7897', location: 'New York, NY', profilePhoto: 'https://picsum.photos/seed/8/200/200', managerId: 'emp_3', role: 'employee' },
  { id: 'emp_9', name: 'Ivy Green', title: 'UI/UX Designer', department: 'Design', email: 'ivy.g@empconnect.com', phone: '123-456-7898', location: 'Remote', profilePhoto: 'https://picsum.photos/seed/9/200/200', managerId: 'emp_5', role: 'employee' },
  { id: 'emp_10', name: 'Jack Black', title: 'Sales Development Rep', department: 'Sales', email: 'jack.b@empconnect.com', phone: '123-456-7899', location: 'Chicago, IL', profilePhoto: 'https://picsum.photos/seed/10/200/200', managerId: 'emp_3', role: 'employee' },
];

const timeOffRequests: TimeOffRequest[] = [
  { id: 'req_1', employeeId: 'emp_7', startDate: '2024-08-01', endDate: '2024-08-05', type: 'Vacation', status: 'Pending', comments: 'Family trip.' },
  { id: 'req_2', employeeId: 'emp_6', startDate: '2024-07-20', endDate: '2024-07-21', type: 'Sick Leave', status: 'Approved', comments: 'Feeling unwell.' },
  { id: 'req_3', employeeId: 'emp_8', startDate: '2024-09-10', endDate: '2024-09-15', type: 'Vacation', status: 'Pending', comments: 'Going to a wedding.' },
  { id: 'req_4', employeeId: 'emp_9', startDate: '2024-07-25', endDate: '2024-07-25', type: 'Personal', status: 'Denied', comments: 'Personal appointment.' },
  { id: 'req_5', employeeId: 'emp_4', startDate: '2024-08-12', endDate: '2024-08-19', type: 'Vacation', status: 'Approved', comments: '' },
];

const announcements: Announcement[] = [
  { id: 'ann_1', title: 'Q3 All-Hands Meeting', content: 'Join us for the Q3 all-hands meeting on August 15th at 10 AM PST. We will discuss our quarterly results and future plans.', author: 'Alana Turing', date: '2024-07-15' },
  { id: 'ann_2', title: 'New HR Portal Launch', content: 'Welcome to EmpConnect! Explore the new portal to find employee information, request time off, and stay updated with company news.', author: 'Alana Turing', date: '2024-07-14' },
  { id: 'ann_3', title: 'Summer Office Party', content: 'Get ready for our annual summer party on August 30th! More details to follow.', author: 'Chloe Miller', date: '2024-07-10' },
];

// Data access functions
export const getEmployees = async (): Promise<Employee[]> => Promise.resolve(employees);

export const getEmployeeById = async (id: string): Promise<Employee | undefined> => Promise.resolve(employees.find(e => e.id === id));

export const getAnnouncements = async (): Promise<Announcement[]> => Promise.resolve(announcements.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));

export const getDirectReports = async (managerId: string): Promise<Employee[]> => Promise.resolve(employees.filter(e => e.managerId === managerId));

export const getPendingRequests = async (managerId: string): Promise<TimeOffRequest[]> => {
    const manager = await getEmployeeById(managerId);
    if (!manager) return [];

    if (manager.role === 'hr-admin') {
        return Promise.resolve(timeOffRequests.filter(r => r.status === 'Pending'));
    }

    const reportIds = (await getDirectReports(managerId)).map(e => e.id);
    return Promise.resolve(timeOffRequests.filter(r => reportIds.includes(r.employeeId) && r.status === 'Pending'));
};

export const getTimeOffRequestsByEmployee = async (employeeId: string): Promise<TimeOffRequest[]> => {
    return Promise.resolve(timeOffRequests.filter(r => r.employeeId === employeeId).sort((a,b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()));
}

export const buildEmployeeTree = (employeeList: Employee[], managerId: string | null = null): EmployeeTreeNode[] => {
  return employeeList
    .filter(employee => employee.managerId === managerId)
    .map(employee => ({
      ...employee,
      subordinates: buildEmployeeTree(employeeList, employee.id)
    }));
};

export const getEmployeeTree = async (): Promise<EmployeeTreeNode[]> => {
    const employeeList = await getEmployees();
    const rootEmployee = employeeList.find(e => e.managerId === null);
    if (!rootEmployee) return [];
    return buildEmployeeTree(employeeList, null);
};

export const getTimeOffBalance = async(employeeId: string): Promise<TimeOffBalance> => {
    // Mock data, in a real app this would be calculated or fetched
    return Promise.resolve({
        vacation: 15,
        sick: 10,
        personal: 5,
        vacationUsed: 3,
        sickUsed: 1,
        personalUsed: 2,
    });
}
