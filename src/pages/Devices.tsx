import { Navigation } from "@/components/layout/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Wifi,
  WifiOff,
  Battery,
  BatteryLow,
  Radio,
  Thermometer,
  Droplets,
  Wind,
} from "lucide-react";

const devices = [
  {
    id: "temp-01",
    name: "Temperature Sensor TH-01",
    type: "Temperature",
    chamber: "Chamber A1",
    status: "online",
    battery: 85,
    signal: 92,
    lastSeen: "2 minutes ago",
    icon: Thermometer,
  },
  {
    id: "hum-01",
    name: "Humidity Sensor HU-01",
    type: "Humidity",
    chamber: "Chamber A1",
    status: "online",
    battery: 72,
    signal: 88,
    lastSeen: "1 minute ago",
    icon: Droplets,
  },
  {
    id: "co2-01",
    name: "CO2 Monitor CO-01",
    type: "CO2",
    chamber: "Chamber B2",
    status: "warning",
    battery: 35,
    signal: 65,
    lastSeen: "5 minutes ago",
    icon: Wind,
  },
  {
    id: "gate-01",
    name: "Gateway Unit GW-01",
    type: "Gateway",
    chamber: "All Chambers",
    status: "online",
    battery: null,
    signal: 95,
    lastSeen: "30 seconds ago",
    icon: Radio,
  },
];

export default function Devices() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "online":
        return <Badge className="bg-success text-white">Online</Badge>;
      case "warning":
        return <Badge className="bg-warning text-warning-foreground">Warning</Badge>;
      case "offline":
        return <Badge variant="destructive">Offline</Badge>;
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
            <h1 className="text-3xl font-bold text-foreground">Devices</h1>
            <p className="text-muted-foreground mt-2">
              Manage sensors, gateways, and connected hardware
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            Pair New Device
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Devices</p>
                <p className="text-3xl font-bold text-foreground mt-1">4</p>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <Radio className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Online</p>
                <p className="text-3xl font-bold text-success mt-1">3</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <Wifi className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Warnings</p>
                <p className="text-3xl font-bold text-warning mt-1">1</p>
              </div>
              <div className="p-3 bg-warning/10 rounded-lg">
                <BatteryLow className="h-6 w-6 text-warning" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Offline</p>
                <p className="text-3xl font-bold text-muted-foreground mt-1">0</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <WifiOff className="h-6 w-6 text-muted-foreground" />
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {devices.map((device) => {
            const Icon = device.icon;
            return (
              <Card
                key={device.id}
                className="p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {device.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {device.type} • {device.chamber}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(device.status)}
                </div>

                <div className="space-y-4">
                  {device.battery !== null && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Battery className="h-4 w-4" />
                          Battery
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {device.battery}%
                        </span>
                      </div>
                      <Progress
                        value={device.battery}
                        className={
                          device.battery < 40
                            ? "[&>div]:bg-warning"
                            : "[&>div]:bg-success"
                        }
                      />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Wifi className="h-4 w-4" />
                        Signal Strength
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {device.signal}%
                      </span>
                    </div>
                    <Progress
                      value={device.signal}
                      className="[&>div]:bg-primary"
                    />
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Last seen: {device.lastSeen}
                    </span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Calibrate
                      </Button>
                      <Button size="sm" variant="outline">
                        Settings
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </main>
    </div>
  );
}
