"use client";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const handleLogout = () => { localStorage.removeItem("isAuthenticated"); window.location.href = "/"; };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />
      <main className="min-h-screen bg-gray-50 text-black">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">Logout</Button>
        </header>

        <div className="p-8 max-w-2xl ml-[300] mr-[450]">
          <h2 className="text-2xl font-semibold mb-6">Business Settings</h2>
          <div className="space-y-6 bg-white p-8 rounded-lg shadow">
            <div>
              <Label>Business Name</Label>
              <Input defaultValue="PureDrop Milk Delivery" className="mt-2" />
            </div>
            <div>
              <Label>Delivery Start Time</Label>
              <Input type="time" defaultValue="05:00" className="mt-2 w-48" />
            </div>
            <div>
              <Label>Contact Number</Label>
              <Input defaultValue="+91 98765 43210" className="mt-2" />
            </div>
            <Button className="w-full mt-6">Save Changes</Button>
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}