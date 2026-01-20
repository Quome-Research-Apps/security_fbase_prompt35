"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Employee } from '@/lib/types';

export function EmployeeDirectory({ employees }: { employees: Employee[] }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmployees = useMemo(() => {
    if (!searchTerm) return employees;
    return employees.filter(employee =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [employees, searchTerm]);

  const getInitials = (name: string) => {
    const names = name.split(" ");
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0][0];
  };

  return (
    <div>
      <div className="mb-6">
        <Input
          placeholder="Search by name, title, or department..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredEmployees.map(employee => (
          <Link key={employee.id} href={`/profile/${employee.id}`}>
            <Card className="hover:bg-muted/50 transition-colors">
              <CardContent className="flex flex-col items-center p-6 text-center">
                <Avatar className="w-24 h-24 mb-4">
                  <AvatarImage src={employee.profilePhoto} alt={employee.name} data-ai-hint="person face" />
                  <AvatarFallback className="text-3xl">
                    {getInitials(employee.name)}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-lg font-semibold">{employee.name}</h3>
                <p className="text-muted-foreground">{employee.title}</p>
                <p className="text-sm text-muted-foreground">{employee.department}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
