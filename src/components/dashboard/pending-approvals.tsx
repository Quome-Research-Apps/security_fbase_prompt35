import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getEmployeeById } from "@/lib/data";
import type { TimeOffRequest } from "@/lib/types";
import { format, parseISO } from "date-fns";
import { Check, X } from "lucide-react";

async function RequestItem({ request }: { request: TimeOffRequest }) {
  const employee = await getEmployeeById(request.employeeId);
  if (!employee) return null;

  return (
    <div className="flex items-center">
      <Avatar className="h-9 w-9">
        <AvatarImage src={employee.profilePhoto} alt={employee.name} data-ai-hint="person face" />
        <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="ml-4 space-y-1">
        <p className="text-sm font-medium leading-none">{employee.name}</p>
        <p className="text-sm text-muted-foreground">
          {format(parseISO(request.startDate), "MMM d")} - {format(parseISO(request.endDate), "MMM d, yyyy")}
        </p>
      </div>
      <div className="ml-auto font-medium space-x-2">
        <Button variant="outline" size="icon" className="h-8 w-8">
            <Check className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8">
            <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function PendingApprovals({ requests }: { requests: TimeOffRequest[] }) {
    if (requests.length === 0) {
        return <p className="text-sm text-muted-foreground">No pending requests.</p>
    }
  return (
    <div className="space-y-8">
      {requests.map((request) => (
        <RequestItem key={request.id} request={request} />
      ))}
    </div>
  );
}
