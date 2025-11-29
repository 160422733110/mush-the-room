import { Navigation } from "@/components/layout/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Beaker, TrendingUp, Clock, CheckCircle } from "lucide-react";

const experiments = [
  {
    id: "exp-001",
    name: "Increased Airflow Test",
    description: "Testing 20% higher airflow during fruiting stage",
    chamber: "Chamber A1",
    status: "active",
    progress: 65,
    startDate: "2025-01-15",
    expectedEnd: "2025-02-15",
    species: "Oyster Mushroom",
    metric: "Yield improvement",
    currentResult: "+12% yield vs baseline",
  },
  {
    id: "exp-002",
    name: "Substrate Moisture Optimization",
    description: "Testing 75% moisture content vs standard 70%",
    chamber: "Chamber B2",
    status: "active",
    progress: 40,
    startDate: "2025-01-20",
    expectedEnd: "2025-02-20",
    species: "Shiitake",
    metric: "Colonization speed",
    currentResult: "2 days faster colonization",
  },
  {
    id: "exp-003",
    name: "Temperature Variance Study",
    description: "Maintaining 20°C vs 22°C during spawn stage",
    chamber: "Chamber C3",
    status: "completed",
    progress: 100,
    startDate: "2024-12-01",
    expectedEnd: "2025-01-10",
    species: "Button Mushroom",
    metric: "Contamination rate",
    currentResult: "15% lower contamination",
  },
];

export default function Experiments() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-primary text-primary-foreground">Active</Badge>;
      case "completed":
        return <Badge className="bg-success text-white">Completed</Badge>;
      case "planned":
        return <Badge variant="secondary">Planned</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Experiments</h1>
            <p className="text-muted-foreground mt-2">
              Track and analyze your growing experiments
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Create New Experiment
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Experiments</p>
                <p className="text-3xl font-bold text-foreground mt-1">2</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Beaker className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-3xl font-bold text-foreground mt-1">1</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Improvement</p>
                <p className="text-3xl font-bold text-success mt-1">+12%</p>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="all">All Experiments</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {experiments
              .filter((exp) => exp.status === "active")
              .map((experiment) => (
                <Card
                  key={experiment.id}
                  className="p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          {experiment.name}
                        </h3>
                        {getStatusBadge(experiment.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {experiment.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>📍 {experiment.chamber}</span>
                        <span>🍄 {experiment.species}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">
                          Progress
                        </span>
                        <span className="text-sm font-medium text-foreground">
                          {experiment.progress}%
                        </span>
                      </div>
                      <Progress
                        value={experiment.progress}
                        className="[&>div]:bg-primary"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Start Date
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {experiment.startDate}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Expected End
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {experiment.expectedEnd}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">
                          Current Result
                        </p>
                        <p className="text-sm font-medium text-success">
                          {experiment.currentResult}
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline">
                        View Data
                      </Button>
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        Update Notes
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {experiments
              .filter((exp) => exp.status === "completed")
              .map((experiment) => (
                <Card
                  key={experiment.id}
                  className="p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          {experiment.name}
                        </h3>
                        {getStatusBadge(experiment.status)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {experiment.description}
                      </p>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className="text-success">
                          ✓ {experiment.currentResult}
                        </Badge>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      View Report
                    </Button>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            {experiments.map((experiment) => (
              <Card
                key={experiment.id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {experiment.name}
                      </h3>
                      {getStatusBadge(experiment.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {experiment.chamber} • {experiment.species}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
