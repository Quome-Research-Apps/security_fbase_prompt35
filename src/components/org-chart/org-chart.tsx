"use client";
import React from 'react';
import type { EmployeeTreeNode } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

const getInitials = (name: string) => {
    const names = name.split(" ");
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return names[0][0];
  };

const OrgChartNode = ({ node }: { node: EmployeeTreeNode }) => {
  return (
    <li className="flex flex-col items-center">
      <Link href={`/profile/${node.id}`}>
        <Card className="p-3 min-w-[180px] text-center hover:bg-muted/50 transition-colors shadow-md">
            <div className="flex flex-col items-center">
                <Avatar className="w-16 h-16 mb-2">
                    <AvatarImage src={node.profilePhoto} alt={node.name} data-ai-hint="person face" />
                    <AvatarFallback className="text-xl">{getInitials(node.name)}</AvatarFallback>
                </Avatar>
                <p className="font-semibold text-sm">{node.name}</p>
                <p className="text-xs text-muted-foreground">{node.title}</p>
            </div>
        </Card>
      </Link>
      {node.subordinates && node.subordinates.length > 0 && (
        <ul className="flex gap-8 pt-12 relative">
            <div className="absolute top-0 left-1/2 w-px h-12 bg-border -translate-x-1/2"></div>
          {node.subordinates.map(subordinate => (
            <OrgChartNode key={subordinate.id} node={subordinate} />
          ))}
          <div className="absolute top-6 left-0 right-0 h-px bg-border"></div>
        </ul>
      )}
    </li>
  );
};


export const OrgChart = ({ nodes }: { nodes: EmployeeTreeNode[] }) => {
  return (
    <div className="flex justify-center">
        <ul className="flex">
            {nodes.map(node => (
                <OrgChartNode key={node.id} node={node} />
            ))}
        </ul>
    </div>
  );
};
