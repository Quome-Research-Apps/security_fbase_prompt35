import Image from "next/image";
import { notFound } from "next/navigation";
import { getEmployeeById } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Mail, Phone, MapPin, User, Briefcase } from "lucide-react";
import Link from "next/link";

export default async function ProfilePage({ params }: { params: { id: string } }) {
  const employee = await getEmployeeById(params.id);

  if (!employee) {
    notFound();
  }

  const manager = employee.managerId ? await getEmployeeById(employee.managerId) : null;
  
  const getInitials = (name: string) => {
    const names = name.split(" ");
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0][0];
  };

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Card className="overflow-hidden">
        <div className="bg-muted h-32 md:h-48" />
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center md:items-end -mt-20 md:-mt-24">
            <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-background">
              <AvatarImage src={employee.profilePhoto} alt={employee.name} data-ai-hint="person face" />
              <AvatarFallback className="text-5xl">{getInitials(employee.name)}</AvatarFallback>
            </Avatar>
            <div className="mt-4 md:ml-6 text-center md:text-left">
              <h1 className="text-3xl font-bold">{employee.name}</h1>
              <p className="text-lg text-muted-foreground">{employee.title}</p>
            </div>
          </div>
          
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <a href={`mailto:${employee.email}`} className="text-sm hover:underline">{employee.email}</a>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">{employee.phone}</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">{employee.location}</span>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Role & Department</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Briefcase className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm">{employee.department}</span>
                </div>
                {manager && (
                  <div className="flex items-center gap-4">
                    <User className="w-5 h-5 text-muted-foreground" />
                    <div className="text-sm">
                      Reports to <Link href={`/profile/${manager.id}`} className="font-medium text-primary hover:underline">{manager.name}</Link>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
