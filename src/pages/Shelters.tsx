import { Navigation } from "@/components/layout/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Thermometer, Droplets, Wind, Zap, Activity, Calendar } from "lucide-react";

const shelters = [
  {
    id: "shelter-1",
    name: "Chamber A1",
    species: "Oyster Mushroom",
    stage: "Fruiting",
    temp: 22,
    humidity: 85,
    co2: 1200,
    health: 92,
    status: "optimal",
    lastEvent: "Misting cycle completed",
  },
  {
    id: "shelter-2",
    name: "Chamber B2",
    species: "Shiitake",
    stage: "Colonization",
    temp: 24,
    humidity: 78,
    co2: 1800,
    health: 78,
    status: "warning",
    lastEvent: "CO2 slightly elevated",
  },
  {
    id: "shelter-3",
    name: "Chamber C3",
    species: "Button Mushroom",
    stage: "Spawn",
    temp: 23,
    humidity: 82,
    co2: 1400,
    health: 88,
    status: "optimal",
    lastEvent: "Temperature stable",
  },
];

export default function Shelters() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Shelters</h1>
            <p className="text-muted-foreground mt-2">
              Monitor and manage all mushroom growing chambers
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Add New Shelter
          </Button>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Chambers</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="issues">Needs Attention</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {shelters.map((shelter) => (
              <Card key={shelter.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-semibold text-foreground">
                        {shelter.name}
                      </h3>
                      <Badge
                        variant={
                          shelter.status === "optimal"
                            ? "default"
                            : shelter.status === "warning"
                            ? "secondary"
                            : "destructive"
                        }
                      >
                        {shelter.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {shelter.species} • {shelter.stage} Stage
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Health Score</p>
                    <p className="text-2xl font-bold text-success">
                      {shelter.health}%
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Thermometer className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Temperature</p>
                      <p className="text-sm font-semibold text-foreground">
                        {shelter.temp}°C
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Droplets className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Humidity</p>
                      <p className="text-sm font-semibold text-foreground">
                        {shelter.humidity}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded-lg">
                      <Wind className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">CO2</p>
                      <p className="text-sm font-semibold text-foreground">
                        {shelter.co2} ppm
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Activity className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Status</p>
                      <p className="text-sm font-semibold text-foreground">Active</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {shelter.lastEvent}
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="active">
            <p className="text-muted-foreground">Active chambers only</p>
          </TabsContent>

          <TabsContent value="issues">
            <p className="text-muted-foreground">Chambers requiring attention</p>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
