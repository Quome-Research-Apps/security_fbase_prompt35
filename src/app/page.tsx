import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { getAnnouncements, getPendingRequests, getTimeOffBalance } from "@/lib/data";
import { AnnouncementsList } from "@/components/dashboard/announcements-list";
import { PendingApprovals } from "@/components/dashboard/pending-approvals";
import { CalendarCheck, Hourglass } from "lucide-react";
import type { TimeOffRequest } from "@/lib/types";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const balance = await getTimeOffBalance(user.id);
  const announcements = (await getAnnouncements()).slice(0, 5);

  let pendingRequests: TimeOffRequest[] = [];
  if (user.role === "manager" || user.role === "hr-admin") {
    pendingRequests = await getPendingRequests(user.id);
  }

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user.name.split(" ")[0]}!
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Vacation Days Left
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{balance.vacation}</div>
            <p className="text-xs text-muted-foreground">
              of {balance.vacation + balance.personal + balance.sick} total days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Sick Days Used
            </CardTitle>
            <Hourglass className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{balance.sickUsed}</div>
            <p className="text-xs text-muted-foreground">
              out of {balance.sick} total
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Company Announcements</CardTitle>
            <CardDescription>
              Stay up-to-date with the latest news.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <AnnouncementsList announcements={announcements} />
          </CardContent>
        </Card>
        {(user.role === "manager" || user.role === "hr-admin") && (
          <Card className="col-span-4 lg:col-span-3">
            <CardHeader>
              <CardTitle>Pending Approvals</CardTitle>
              <CardDescription>
                Time-off requests waiting for your review.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PendingApprovals requests={pendingRequests} />
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
