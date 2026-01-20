export type Role = "employee" | "manager" | "hr-admin";

export type Employee = {
  id: string;
  name: string;
  title: string;
  department: "Engineering" | "Marketing" | "Sales" | "HR" | "Design" | "Executive";
  email: string;
  phone: string;
  location: string;
  profilePhoto: string;
  managerId: string | null;
  role: Role;
};

export type TimeOffRequest = {
  id: string;
  employeeId: string;
  startDate: string;
  endDate: string;
  type: "Vacation" | "Sick Leave" | "Personal";
  status: "Pending" | "Approved" | "Denied";
  comments: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
};

export type EmployeeTreeNode = Employee & {
  subordinates: EmployeeTreeNode[];
};

export type TimeOffBalance = {
  vacation: number;
  sick: number;
  personal: number;
  vacationUsed: number;
  sickUsed: number;
  personalUsed: number;
};
