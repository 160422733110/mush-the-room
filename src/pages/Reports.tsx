import { Navigation } from "@/components/layout/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { useState } from "react";
import { Download, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";

export default function Reports() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports</h1>
            <p className="text-muted-foreground mt-2">
              Historical data and analytics for your mushroom farm
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Yield</p>
                <p className="text-3xl font-bold text-foreground mt-1">847kg</p>
                <div className="flex items-center gap-1 mt-2 text-success">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">+18%</span>
                </div>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <BarChart3 className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Contamination Rate</p>
                <p className="text-3xl font-bold text-foreground mt-1">2.3%</p>
                <div className="flex items-center gap-1 mt-2 text-success">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm font-medium">-12%</span>
                </div>
              </div>
              <div className="p-3 bg-primary/10 rounded-lg">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Cycle Time</p>
                <p className="text-3xl font-bold text-foreground mt-1">28d</p>
                <div className="flex items-center gap-1 mt-2 text-success">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm font-medium">-2 days</span>
                </div>
              </div>
              <div className="p-3 bg-accent/10 rounded-lg">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Revenue</p>
                <p className="text-3xl font-bold text-foreground mt-1">₹84k</p>
                <div className="flex items-center gap-1 mt-2 text-success">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">+22%</span>
                </div>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <BarChart3 className="h-6 w-6 text-success" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="environment">Environment</TabsTrigger>
            <TabsTrigger value="yield">Yield Analysis</TabsTrigger>
            <TabsTrigger value="financial">Financial</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 md:col-span-2">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Yield Trend (Last 6 Months)
                </h3>
                <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Chart placeholder</p>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Select Date Range
                </h3>
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border"
                />
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Chamber Performance Comparison
              </h3>
              <div className="space-y-4">
                {["Chamber A1", "Chamber B2", "Chamber C3"].map((chamber) => (
                  <div key={chamber} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {chamber}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        287kg / 300kg
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: "95%" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="environment">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Environmental Stability Score
              </h3>
              <div className="h-80 bg-muted/30 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">
                  Temperature, Humidity, CO2 trends over time
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="yield">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Yield vs Environment Correlation
              </h3>
              <div className="h-80 bg-muted/30 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">
                  Correlation analysis between environment parameters and yield
                </p>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="financial">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Revenue & Cost Analysis
              </h3>
              <div className="h-80 bg-muted/30 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">
                  Revenue trends and operational cost breakdown
                </p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
