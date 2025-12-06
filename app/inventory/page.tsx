"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { AlertCircle, Milk } from "lucide-react";

export default function InventoryPage() {
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    window.location.href = "/";
  };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />
      <main className="min-h-screen bg-gray-50 text-black">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-gray-800">Inventory</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">
            Logout
          </Button>
        </header>

        <div className="p-8 ml-[200] mr-[200]">
          <h2 className="text-2xl font-semibold mb-8">Current Stock Levels</h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { product: "Full Cream Milk (1L)", current: 450, max: 1000, low: false },
              { product: "Toned Milk (500ml)", current: 180, max: 1500, low: true },
              { product: "Cow Milk A2 (1L)", current: 80, max: 500, low: true },
            ].map((item) => (
              <div key={item.product} className="bg-white p-6 rounded-lg shadow">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">{item.product}</h3>
                  {item.low && <AlertCircle className="h-5 w-5 text-red-500" />}
                </div>

                <div className="flex items-center gap-3">
                  <Milk className="h-8 w-8 text-blue-600" />
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span>{item.current} units</span>
                      <span className="text-gray-500">{item.max} max</span>
                    </div>

                    <Progress
                      value={(item.current / item.max) * 100}
                      className={item.low ? "bg-red-200" : ""}
                    />
                  </div>
                </div>

                {item.low && (
                  <p className="text-sm text-red-600 mt-3">Low stock – Reorder soon!</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}
