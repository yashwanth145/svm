"use client";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function SubscriptionsPage() {
  const handleLogout = () => { localStorage.removeItem("isAuthenticated"); window.location.href = "/"; };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />
      <main className="min-h-screen bg-gray-50 text-black">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-gray-800">Subscriptions</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">Logout</Button>
        </header>

        <div className="p-8 ml-[300] mr-[200]">
          <h2 className="text-2xl font-semibold mb-6">Active Customer Subscriptions</h2>
          <div className="space-y-4">
            {["Rahul Sharma", "Neha Gupta", "Vikram Singh"].map((name, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-lg">{name}</h3>
                  <p className="text-gray-600">Daily 1L Full Cream + 500ml Toned</p>
                </div>
                <div className="text-right">
                  <Badge variant="default">Active</Badge>
                  <p className="text-sm text-gray-500 mt-2">Next delivery: Tomorrow 6 AM</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}