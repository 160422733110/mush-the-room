import { Navigation } from "@/components/layout/Navigation";

export default function Alerts() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground">Alerts</h1>
        <p className="text-muted-foreground mt-2">
          Monitor and manage all system alerts and notifications
        </p>
      </main>
    </div>
  );
}
