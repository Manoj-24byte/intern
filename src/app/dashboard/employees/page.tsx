
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, UserPlus, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const employees = [
    { id: 1, name: "Alice Thompson", role: "Senior Developer", dept: "Engineering", status: "Active", email: "alice.t@aether.com" },
    { id: 2, name: "Bob Jenkins", role: "Product Manager", dept: "Product", status: "Remote", email: "bob.j@aether.com" },
    { id: 3, name: "Charlie Davis", role: "UX Designer", dept: "Product", status: "On Leave", email: "charlie.d@aether.com" },
    { id: 4, name: "Diana Prince", role: "Marketing Lead", dept: "Marketing", status: "Active", email: "diana.p@aether.com" },
    { id: 5, name: "Edward Norton", role: "DevOps Engineer", dept: "Engineering", status: "Active", email: "edward.n@aether.com" },
    { id: 6, name: "Fiona Apple", role: "Sales Executive", dept: "Sales", status: "Remote", email: "fiona.a@aether.com" },
  ];

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">Employee Directory</h1>
          <p className="text-muted-foreground">Manage and view all staff members across the organization.</p>
        </div>
        <Button className="w-fit">
          <UserPlus className="w-4 h-4 mr-2" />
          Add Employee
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or role..." 
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((emp) => (
                <TableRow key={emp.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://picsum.photos/seed/${emp.id}/40/40`} />
                        <AvatarFallback>{emp.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{emp.name}</p>
                        <p className="text-xs text-muted-foreground">{emp.role}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{emp.dept}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={emp.status === 'Active' ? 'default' : emp.status === 'Remote' ? 'secondary' : 'outline'}
                      className="text-[10px]"
                    >
                      {emp.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{emp.email}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">Edit</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredEmployees.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              No employees found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
