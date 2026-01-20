import { EmployeeTable } from "@/components/admin/employee-table";
import { Button } from "@/components/ui/button";
import { getEmployees } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default async function AdminEmployeesPage() {
    const employees = await getEmployees();

    return (
        <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Manage Employees</h2>
                    <p className="text-muted-foreground">
                        View, add, edit, or remove employee records.
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" /> Add Employee
                    </Button>
                </div>
            </div>
            <EmployeeTable employees={employees} />
        </div>
    );
}
