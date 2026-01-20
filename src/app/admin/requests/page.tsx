import { RequestTable } from "@/components/admin/request-table";
import { getCurrentUser } from "@/lib/auth";
import { getEmployees, getPendingRequests } from "@/lib/data";

export default async function AdminRequestsPage() {
    const user = await getCurrentUser();
    const requests = await getPendingRequests(user.id);
    const employees = await getEmployees();
    
    const requestsWithEmployee = requests.map(request => {
        const employee = employees.find(e => e.id === request.employeeId);
        return { ...request, employee };
    });

    return (
        <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Approve Requests</h2>
                    <p className="text-muted-foreground">
                        Review and act on pending time-off requests.
                    </p>
                </div>
            </div>
            <RequestTable requests={requestsWithEmployee} />
        </div>
    );
}
