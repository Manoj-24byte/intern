
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, MapPin, Globe, Briefcase, Info } from 'lucide-react';

export default function OrganizationPage() {
  const departments = [
    { name: "Engineering", lead: "Sarah Chen", count: 420, status: "Expanding" },
    { name: "Product", lead: "Michael Ross", count: 85, status: "Stable" },
    { name: "Sales", lead: "Jessica Pearson", count: 310, status: "High Growth" },
    { name: "Marketing", lead: "Louis Litt", count: 120, status: "Optimizing" },
  ];

  const locations = [
    { city: "San Francisco", type: "HQ", address: "123 Market St" },
    { city: "Berlin", type: "Regional", address: "Unter den Linden 42" },
    { city: "Tokyo", type: "Satellite", address: "Shibuya Crossing Tower" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Organization Structure</h1>
        <p className="text-muted-foreground">Detailed breakdown of departments and global presence.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              <CardTitle>Departments</CardTitle>
            </div>
            <CardDescription>Main operational units of Aether Global Tech</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departments.map((dept) => (
                <div key={dept.name} className="flex items-center justify-between p-3 rounded-lg border bg-card/50">
                  <div>
                    <p className="font-semibold">{dept.name}</p>
                    <p className="text-sm text-muted-foreground">Lead: {dept.lead}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{dept.count} Employees</p>
                    <Badge variant="secondary" className="mt-1 text-[10px]">{dept.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <CardTitle>Global Offices</CardTitle>
            </div>
            <CardDescription>Our international physical presence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {locations.map((loc) => (
                <div key={loc.city} className="flex items-center gap-4 p-3 rounded-lg border bg-card/50">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Globe className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{loc.city}</p>
                    <p className="text-sm text-muted-foreground">{loc.address}</p>
                  </div>
                  <Badge variant="outline">{loc.type}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" />
            <CardTitle>Entity Governance</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Aether Global Tech operates as a centralized enterprise entity. Governance is managed through our San Francisco headquarters with regional autonomy for EMEA and APAC operations. All subsidiary branches follow the global ISO 27001 standards as verified in the last quarterly audit.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
