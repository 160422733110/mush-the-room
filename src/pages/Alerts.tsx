import { Navigation } from "@/components/layout/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, AlertCircle, Info, CheckCircle, Clock } from "lucide-react";

const alerts = [
  {
    id: 1,
    severity: "critical",
    title: "High CO2 detected in Chamber B2",
    description: "CO2 levels reached 2100 ppm, exceeding optimal range",
    chamber: "Chamber B2",
    time: "5 minutes ago",
    action: "Increase ventilation immediately",
    resolved: false,
  },
  {
    id: 2,
    severity: "warning",
    title: "Temperature drift in Chamber A1",
    description: "Temperature rose to 24°C, above optimal 22°C",
    chamber: "Chamber A1",
    time: "15 minutes ago",
    action: "Check cooling system",
    resolved: false,
  },
  {
    id: 3,
    severity: "info",
    title: "Misting cycle completed",
    description: "Automated misting cycle finished successfully",
    chamber: "Chamber C3",
    time: "30 minutes ago",
    action: "No action required",
    resolved: true,
  },
  {
    id: 4,
    severity: "warning",
    title: "Low humidity alert",
    description: "Humidity dropped to 72%, below optimal range",
    chamber: "Chamber B2",
    time: "1 hour ago",
    action: "Activate humidifier",
    resolved: true,
  },
];

export default function Alerts() {
  const getAlertIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-critical" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-warning" />;
      case "info":
        return <Info className="h-5 w-5 text-info" />;
      default:
        return <AlertCircle className="h-5 w-5" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      case "warning":
        return <Badge className="bg-warning text-warning-foreground">Warning</Badge>;
      case "info":
        return <Badge variant="secondary">Info</Badge>;
      default:
        return <Badge>{severity}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Alerts</h1>
            <p className="text-muted-foreground mt-2">
              Monitor and manage all system alerts and notifications
            </p>
          </div>
          <Button variant="outline">Mark All as Read</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Alerts</p>
                <p className="text-3xl font-bold text-foreground mt-1">2</p>
              </div>
              <div className="p-3 bg-critical/10 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-critical" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resolved Today</p>
                <p className="text-3xl font-bold text-foreground mt-1">2</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response Time</p>
                <p className="text-3xl font-bold text-foreground mt-1">8m</p>
              </div>
              <div className="p-3 bg-info/10 rounded-lg">
                <Clock className="h-6 w-6 text-info" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="all">All Alerts</TabsTrigger>
            <TabsTrigger value="resolved">Resolved</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {alerts
              .filter((alert) => !alert.resolved)
              .map((alert) => (
                <Card
                  key={alert.id}
                  className="p-6 hover:shadow-lg transition-shadow animate-fade-in"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-1">{getAlertIcon(alert.severity)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">
                          {alert.title}
                        </h3>
                        {getSeverityBadge(alert.severity)}
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {alert.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground">
                          📍 {alert.chamber}
                        </span>
                        <span className="text-muted-foreground">
                          🕐 {alert.time}
                        </span>
                      </div>
                      <div className="mt-4 p-3 bg-muted rounded-lg">
                        <p className="text-sm font-medium text-foreground">
                          Recommended Action:
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {alert.action}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                      <Button size="sm" className="bg-success hover:bg-success/90">
                        Resolve
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            {alerts.map((alert) => (
              <Card
                key={alert.id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">{getAlertIcon(alert.severity)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {alert.title}
                      </h3>
                      {getSeverityBadge(alert.severity)}
                      {alert.resolved && (
                        <Badge variant="outline" className="text-success">
                          Resolved
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {alert.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="resolved">
            <p className="text-muted-foreground">Resolved alerts will appear here</p>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
