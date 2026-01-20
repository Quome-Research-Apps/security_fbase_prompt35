"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Employee, TimeOffRequest } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { format, parseISO } from "date-fns";
import { Check, X } from "lucide-react";

type RequestWithEmployee = TimeOffRequest & {
    employee?: Employee;
}

const getInitials = (name: string) => {
    const names = name.split(" ");
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0][0];
};

export function RequestTable({ requests }: { requests: RequestWithEmployee[] }) {
    if (requests.length === 0) {
        return <p className="text-sm text-muted-foreground">No pending requests to review.</p>
    }

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>Dates</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Comments</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {requests.map(request => (
                        <TableRow key={request.id}>
                            <TableCell className="font-medium">
                                {request.employee ? (
                                    <div className="flex items-center gap-3">
                                        <Avatar className="w-8 h-8">
                                            <AvatarImage src={request.employee.profilePhoto} alt={request.employee.name} data-ai-hint="person face" />
                                            <AvatarFallback>{getInitials(request.employee.name)}</AvatarFallback>
                                        </Avatar>
                                        <span>{request.employee.name}</span>
                                    </div>
                                ) : 'Unknown'}
                            </TableCell>
                            <TableCell>
                                {format(parseISO(request.startDate), "MMM d")} - {format(parseISO(request.endDate), "MMM d, yyyy")}
                            </TableCell>
                            <TableCell>{request.type}</TableCell>
                            <TableCell className="text-muted-foreground">{request.comments || 'N/A'}</TableCell>
                            <TableCell className="text-right">
                                <div className="space-x-2">
                                <Button variant="outline" size="sm">
                                    <Check className="mr-2 h-4 w-4 text-green-500" /> Approve
                                </Button>
                                <Button variant="outline" size="sm">
                                    <X className="mr-2 h-4 w-4 text-red-500" /> Deny
                                </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}
