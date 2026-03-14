
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';

const revenueData = [
  { month: 'Jan', revenue: 4500, users: 2400 },
  { month: 'Feb', revenue: 5200, users: 2600 },
  { month: 'Mar', revenue: 4800, users: 2800 },
  { month: 'Apr', revenue: 6100, users: 3100 },
  { month: 'May', revenue: 5900, users: 3300 },
  { month: 'Jun', revenue: 7200, users: 3800 },
];

const performanceData = [
  { name: 'Sprint 1', velocity: 85, quality: 92 },
  { name: 'Sprint 2', velocity: 92, quality: 88 },
  { name: 'Sprint 3', velocity: 88, quality: 94 },
  { name: 'Sprint 4', velocity: 95, quality: 91 },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Business Intelligence</h1>
        <p className="text-muted-foreground">Real-time performance metrics and growth indicators.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-primary/5 border-primary/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-primary/20 p-2 rounded-lg">
                <DollarSign className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Net Growth</p>
                <h3 className="text-xl font-bold">+24.5%</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-accent/5 border-accent/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-accent/20 p-2 rounded-lg">
                <Users className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Client Retention</p>
                <h3 className="text-xl font-bold">98.2%</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-secondary/5 border-secondary/10">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-secondary p-2 rounded-lg">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Market Cap</p>
                <h3 className="text-xl font-bold">$4.2B</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-muted p-2 rounded-lg">
                <Target className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Goal Progress</p>
                <h3 className="text-xl font-bold">87%</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Engagement</CardTitle>
            <CardDescription>Monthly growth trends for H1 2024</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer config={{ 
              revenue: { label: 'Revenue', color: 'hsl(var(--primary))' },
              users: { label: 'Active Users', color: 'hsl(var(--accent))' }
            }}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="month" hide />
                <YAxis hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="revenue" stroke="var(--color-revenue)" fill="var(--color-revenue)" fillOpacity={0.2} />
                <Area type="monotone" dataKey="users" stroke="var(--color-users)" fill="var(--color-users)" fillOpacity={0.1} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Productivity Velocity</CardTitle>
            <CardDescription>Average sprint completion across engineering</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer config={{ 
              velocity: { label: 'Velocity', color: 'hsl(var(--primary))' },
              quality: { label: 'Code Quality', color: 'hsl(var(--accent))' }
            }}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="velocity" fill="var(--color-velocity)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="quality" fill="var(--color-quality)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
