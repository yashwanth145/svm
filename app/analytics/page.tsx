"use client";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, DollarSign, Package } from "lucide-react";

export default function AnalyticsPage() {
  const handleLogout = () => { localStorage.removeItem("isAuthenticated"); window.location.href = "/"; };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />
      <main className="min-h-screen bg-gray-50">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-gray-800">Analytics</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">Logout</Button>
        </header>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mr-[500]">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between ml-[10]">
                <CardTitle className="text-lg">Revenue This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">₹4,85,200</p>
                <p className="text-sm text-green-600">+18% vs last month</p>
              </CardContent>
            </Card>
            {/* Add more cards */}
          </div>

          <Card className="p-8">
            <h3 className="text-xl font-semibold mb-4">Sales Trend (Last 30 Days)</h3>
            <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="h-24 w-24 text-purple-600 opacity-30" />
              <span className="ml-4 text-2xl font-light text-gray-600">Chart goes here</span>
            </div>
          </Card>
        </div>
      </main>
    </SidebarProvider>
  );
}