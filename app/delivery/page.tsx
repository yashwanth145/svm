"use client";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";

export default function DeliveryPage() {
  const handleLogout = () => { localStorage.removeItem("isAuthenticated"); window.location.href = "/"; };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />
      <main className="min-h-screen bg-gray-50">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-gray-800">Delivery Routes</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">Logout</Button>
        </header>

        <div className="p-8 mr-[100]">
          <h2 className="text-black text-2xl font-semibold mb-6">Today Routes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["Route A – Sector 21", "Route B – Vasundhara", "Route C – Indirapuram"].map((route) => (
              <div key={route} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-blue-600">
                <h3 className="font-bold text-xl text-black">{route}</h3>
                <p className="text-gray-600 mt-2">42 deliveries • 2h 30m estimated</p>
                <Button className="mt-4 w-full" variant="outline">View Map & List</Button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}