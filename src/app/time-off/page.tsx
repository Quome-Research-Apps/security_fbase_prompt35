import { TimeOffTabs } from "@/components/time-off/time-off-tabs";
import { getCurrentUser } from "@/lib/auth";
import { getTimeOffBalance, getTimeOffRequestsByEmployee } from "@/lib/data";

export default async function TimeOffPage() {
    const user = await getCurrentUser();
    const balance = await getTimeOffBalance(user.id);
    const requests = await getTimeOffRequestsByEmployee(user.id);

    return (
        <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
            <div className="flex items-center justify-between space-y-2">
                <div>
                <h2 className="text-2xl font-bold tracking-tight">Time Off</h2>
                <p className="text-muted-foreground">
                    Manage your vacation, sick leave, and personal days.
                </p>
                </div>
            </div>
            <TimeOffTabs balance={balance} requests={requests} />
        </div>
    );
}
