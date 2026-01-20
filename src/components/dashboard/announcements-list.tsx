import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Announcement } from "@/lib/types";
import { format, parseISO } from "date-fns";

export function AnnouncementsList({ announcements }: { announcements: Announcement[] }) {
  return (
    <div className="space-y-6">
      {announcements.map((announcement) => (
        <div key={announcement.id} className="flex items-start space-x-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={`https://picsum.photos/seed/${announcement.author}/200/200`} alt={announcement.author} data-ai-hint="person face" />
            <AvatarFallback>{announcement.author.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium leading-none">{announcement.title}</p>
            <p className="text-sm text-muted-foreground">{announcement.content}</p>
            <p className="text-xs text-muted-foreground">
              {format(parseISO(announcement.date), "MMMM d, yyyy")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
