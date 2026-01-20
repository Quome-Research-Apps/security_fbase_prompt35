import { getEmployees } from '@/lib/data';
import type { Employee } from '@/lib/types';

// In a real app, this would get the current user from a session, cookies, or token.
export const getCurrentUser = async (): Promise<Employee> => {
  // For this demo, we'll return a specific user.
  // We return a manager by default so they can see approval workflows and other manager-specific UI.
  // To test other roles, you can change the returned user ID.
  // 'emp_1' is an hr-admin.
  // 'emp_4' is a manager.
  // 'emp_6' is an employee.
  const employees = await getEmployees();
  const user = employees.find(e => e.id === 'emp_4');
  
  if (!user) {
    // Fallback to the first employee if the specific one isn't found
    return employees[0];
  }
  return user;
};
