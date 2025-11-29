import { Navigation } from "@/components/layout/Navigation";
import { KPICard } from "@/components/ui/kpi-card";
import { StatCard } from "@/components/ui/stat-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Thermometer,
  Droplets,
  Wind,
  Activity,
  Gauge,
  AlertTriangle,
  TrendingUp,
  Home,
  Bell,
  CheckCircle,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  const alerts = [
    {
      id: 1,
      severity: "warning",
      title: "CO2 Levels Elevated",
      message: "Shelter A: CO2 at 1,100 ppm (optimal: 800-1000 ppm)",
      time: "5 minutes ago",
    },
    {
      id: 2,
      severity: "info",
      title: "Misting Cycle Complete",
      message: "Shelter B: Humidity restored to 85%",
      time: "15 minutes ago",
    },
  ];

  const recentEvents = [
    {
      type: "success",
      title: "Temperature Adjusted",
      shelter: "Shelter A",
      time: "10 min ago",
    },
    {
      type: "warning",
      title: "Airflow Alert",
      shelter: "Shelter B",
      time: "25 min ago",
    },
    {
      type: "info",
      title: "Substrate Check",
      shelter: "Shelter C",
      time: "1 hour ago",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground">
            Real-time monitoring across all your mushroom growing chambers
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <KPICard
            title="Temperature"
            value={24.5}
            unit="°C"
            trend="stable"
            trendValue="±0.2°C"
            optimal="22-26°C"
            status="normal"
            icon={<Thermometer className="h-5 w-5" />}
          />
          <KPICard
            title="Humidity"
            value={87}
            unit="%"
            trend="up"
            trendValue="+2%"
            optimal="80-90%"
            status="normal"
            icon={<Droplets className="h-5 w-5" />}
          />
          <KPICard
            title="CO2 Level"
            value={1050}
            unit="ppm"
            trend="up"
            trendValue="+150 ppm"
            optimal="800-1000"
            status="warning"
            icon={<Wind className="h-5 w-5" />}
          />
          <KPICard
            title="Airflow"
            value={3.2}
            unit="m/s"
            trend="stable"
            trendValue="±0.1"
            optimal="2.5-4.0"
            status="normal"
            icon={<Activity className="h-5 w-5" />}
          />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            title="Active Shelters"
            value="3"
            description="All systems operational"
            icon={<Home className="h-6 w-6" />}
            trend={{ value: "+1 this week", isPositive: true }}
          />
          <StatCard
            title="Risk Score"
            value="Low"
            description="Environment stable"
            icon={<Gauge className="h-6 w-6" />}
          />
          <StatCard
            title="Yield Forecast"
            value="95%"
            description="Based on current conditions"
            icon={<TrendingUp className="h-6 w-6" />}
            trend={{ value: "+5% vs last batch", isPositive: true }}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Alerts */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Active Alerts
                </h2>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </div>

              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg border border-border hover:border-primary/50 transition-all alert-slide"
                  >
                    <div
                      className={`p-2 rounded-lg flex-shrink-0 ${
                        alert.severity === "warning"
                          ? "bg-warning/10 text-warning"
                          : "bg-info/10 text-info"
                      }`}
                    >
                      {alert.severity === "warning" ? (
                        <AlertTriangle className="h-5 w-5" />
                      ) : (
                        <CheckCircle className="h-5 w-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground mb-1">
                        {alert.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {alert.message}
                      </p>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {alert.time}
                        </span>
                      </div>
                    </div>
                    <Button size="sm" variant="ghost">
                      View
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Events */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-6">Recent Events</h2>
            <div className="space-y-4">
              {recentEvents.map((event, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                >
                  <div
                    className={`p-2 rounded-lg flex-shrink-0 ${
                      event.type === "success"
                        ? "bg-success/10 text-success"
                        : event.type === "warning"
                        ? "bg-warning/10 text-warning"
                        : "bg-info/10 text-info"
                    }`}
                  >
                    {event.type === "success" ? (
                      <CheckCircle className="h-4 w-4" />
                    ) : event.type === "warning" ? (
                      <AlertTriangle className="h-4 w-4" />
                    ) : (
                      <Activity className="h-4 w-4" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-foreground">
                      {event.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {event.shelter}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {event.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Shelter Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {["Shelter A", "Shelter B", "Shelter C"].map((shelter, index) => (
            <Card
              key={index}
              className="p-6 hover:border-primary/50 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">{shelter}</h3>
                <Badge
                  variant="secondary"
                  className="bg-success/10 text-success hover:bg-success/20"
                >
                  Active
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Stage</span>
                  <span className="font-medium">Fruiting</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Temp</span>
                  <span className="font-medium">24.5°C</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Humidity</span>
                  <span className="font-medium">87%</span>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View Details
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
