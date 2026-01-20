"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format, parseISO } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { TimeOffBalance, TimeOffRequest } from "@/lib/types";

const timeOffFormSchema = z.object({
  type: z.enum(["Vacation", "Sick Leave", "Personal"], { required_error: "Please select a request type." }),
  dateRange: z.object({
    from: z.date({ required_error: "A start date is required." }),
    to: z.date({ required_error: "An end date is required." }),
  }),
  comments: z.string().optional(),
}).refine(data => data.dateRange.from <= data.dateRange.to, {
  message: "End date must be on or after the start date.",
  path: ["dateRange"],
});


export function TimeOffTabs({ balance, requests }: { balance: TimeOffBalance, requests: TimeOffRequest[] }) {
  const form = useForm<z.infer<typeof timeOffFormSchema>>({
    resolver: zodResolver(timeOffFormSchema),
  });

  function onSubmit(data: z.infer<typeof timeOffFormSchema>) {
    console.log(data);
    // Here you would call a server action to submit the request
  }
  
  const getBadgeVariant = (status: TimeOffRequest['status']) => {
    switch (status) {
      case 'Approved': return 'default';
      case 'Pending': return 'secondary';
      case 'Denied': return 'destructive';
      default: return 'outline';
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Vacation</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{balance.vacation} <span className="text-sm font-normal text-muted-foreground">days left</span></p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Sick Leave</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{balance.sick} <span className="text-sm font-normal text-muted-foreground">days left</span></p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Personal</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{balance.personal} <span className="text-sm font-normal text-muted-foreground">days left</span></p>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-3">
        <Tabs defaultValue="submit" className="w-full">
          <TabsList>
            <TabsTrigger value="submit">New Request</TabsTrigger>
            <TabsTrigger value="history">My History</TabsTrigger>
          </TabsList>
          <TabsContent value="submit">
            <Card>
              <CardHeader>
                <CardTitle>Submit a Time Off Request</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="type"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select request type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Vacation">Vacation</SelectItem>
                              <SelectItem value="Sick Leave">Sick Leave</SelectItem>
                              <SelectItem value="Personal">Personal</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="dateRange"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date Range</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn("pl-3 text-left font-normal", !field.value?.from && "text-muted-foreground")}
                                >
                                  {field.value?.from ? (
                                    field.value.to ? (
                                      <>
                                        {format(field.value.from, "LLL dd, y")} -{" "}
                                        {format(field.value.to, "LLL dd, y")}
                                      </>
                                    ) : (
                                      format(field.value.from, "LLL dd, y")
                                    )
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="range"
                                selected={{ from: field.value?.from, to: field.value?.to }}
                                onSelect={(range) => field.onChange(range)}
                                numberOfMonths={2}
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                     <FormField
                        control={form.control}
                        name="comments"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Comments</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Add any additional comments (optional)" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    <Button type="submit" variant="default">Submit Request</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="history">
             <Card>
                <CardHeader>
                    <CardTitle>Request History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Type</TableHead>
                                <TableHead>Start Date</TableHead>
                                <TableHead>End Date</TableHead>
                                <TableHead className="text-right">Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {requests.map(request => (
                                <TableRow key={request.id}>
                                    <TableCell>{request.type}</TableCell>
                                    <TableCell>{format(parseISO(request.startDate), "MMM d, yyyy")}</TableCell>
                                    <TableCell>{format(parseISO(request.endDate), "MMM d, yyyy")}</TableCell>
                                    <TableCell className="text-right">
                                        <Badge variant={getBadgeVariant(request.status)}>{request.status}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
