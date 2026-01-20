import { EmployeeDirectory } from "@/components/directory/employee-directory";
import { getEmployees } from "@/lib/data";

export default async function DirectoryPage() {
  const employees = await getEmployees();

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Employee Directory</h2>
          <p className="text-muted-foreground">
            Find and connect with your colleagues.
          </p>
        </div>
      </div>
      <EmployeeDirectory employees={employees} />
    </div>
  );
}
