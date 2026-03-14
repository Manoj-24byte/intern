
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, Users, TrendingUp, DollarSign, Globe, Calendar, Clock, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function DashboardPage() {
  // Mock company details
  const companyInfo = {
    name: "Aether Global Tech",
    industry: "Enterprise Solutions",
    founded: "January 2018",
    status: "Active",
    employees: 1420,
    valuation: "$2.4B",
    growth: "+14.2%",
    region: "Global Operations"
  };

  const stats = [
    { label: "Total Revenue", value: "$4.2M", change: "+12.5%", positive: true, icon: DollarSign },
    { label: "Active Clients", value: "2,840", change: "+4.1%", positive: true, icon: Globe },
    { label: "Project Velocity", value: "94.2%", change: "-2.3%", positive: false, icon: TrendingUp },
    { label: "Employee Count", value: "1,420", change: "+24", positive: true, icon: Users },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Company Overview</h1>
        <p className="text-muted-foreground">Snapshot of your organization&apos;s current health and performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className={`flex items-center text-xs font-medium ${stat.positive ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {stat.change}
                  {stat.positive ? <ArrowUpRight className="w-3 h-3 ml-1" /> : <ArrowDownRight className="w-3 h-3 ml-1" />}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 md:grid-cols-7">
        <Card className="md:col-span-4 border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-card">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="font-headline">Corporate Identity</CardTitle>
                <CardDescription>Primary organizational information</CardDescription>
              </div>
              <Badge variant="outline" className="bg-accent/10 text-accent-foreground border-accent/20 px-3 py-1 font-semibold">
                Verified Enterprise
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Official Name</p>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-primary" />
                  <p className="text-lg font-medium">{companyInfo.name}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Industry Sector</p>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" />
                  <p className="text-lg font-medium">{companyInfo.industry}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Founded</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <p className="text-lg font-medium">{companyInfo.founded}</p>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Operational Region</p>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" />
                  <p className="text-lg font-medium">{companyInfo.region}</p>
                </div>
              </div>
            </div>
            
            <div className="pt-6 border-t border-border/40">
              <h4 className="text-sm font-semibold mb-3">Key Stakeholders Activity</h4>
              <div className="space-y-4">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 text-sm">
                    <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center font-bold text-xs">
                      JD
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Quarterly Review finalized by Management</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-3 border-none shadow-sm h-fit">
          <CardHeader>
            <CardTitle className="font-headline">Recent Milestones</CardTitle>
            <CardDescription>Key achievements this month</CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="relative pl-6 border-l-2 border-primary/20 space-y-8">
              <div className="relative">
                <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-primary border-2 border-background"></div>
                <p className="text-sm font-bold">Series C Funding Completed</p>
                <p className="text-xs text-muted-foreground mt-1">Secured $450M in additional growth capital for expansion.</p>
                <p className="text-[10px] text-primary font-bold mt-2 uppercase tracking-tighter">Oct 12, 2024</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-accent border-2 border-background"></div>
                <p className="text-sm font-bold">EMEA Operations Expansion</p>
                <p className="text-xs text-muted-foreground mt-1">New regional headquarters opened in Berlin, Germany.</p>
                <p className="text-[10px] text-accent font-bold mt-2 uppercase tracking-tighter">Sep 28, 2024</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-secondary-foreground border-2 border-background"></div>
                <p className="text-sm font-bold">ISO 27001 Certification</p>
                <p className="text-xs text-muted-foreground mt-1">Achieved global standards for information security.</p>
                <p className="text-[10px] text-muted-foreground font-bold mt-2 uppercase tracking-tighter">Aug 15, 2024</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
