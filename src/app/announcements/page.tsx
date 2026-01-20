import { getAnnouncements } from "@/lib/data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format, parseISO } from "date-fns";

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="space-y-2 mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Company Announcements</h1>
        <p className="text-muted-foreground">The latest news and updates from across the company.</p>
      </div>
      <div className="space-y-6">
        {announcements.map((announcement) => (
          <Card key={announcement.id}>
            <CardHeader>
              <CardTitle>{announcement.title}</CardTitle>
              <CardDescription>{announcement.content}</CardDescription>
            </CardHeader>
            <CardFooter className="flex items-center gap-2 text-sm text-muted-foreground">
              <Avatar className="h-6 w-6">
                <AvatarImage src={`https://picsum.photos/seed/${announcement.author}/200/200`} alt={announcement.author} data-ai-hint="person face" />
                <AvatarFallback>{announcement.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <span>{announcement.author}</span>
              <span>•</span>
              <span>{format(parseISO(announcement.date), "MMMM d, yyyy")}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
