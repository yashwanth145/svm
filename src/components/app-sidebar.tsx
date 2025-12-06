"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";

import {
  Package,
  ShoppingCart,
  Truck,
  Users,
  BarChart3,
  Settings,
  Home,
  Milk,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  { title: "Dashboard", icon: Home, url: "/dashboard" },
  { title: "Orders", icon: ShoppingCart, url: "/orders" },
  { title: "Products", icon: Package, url: "/products" },
  { title: "Inventory", icon: Milk, url: "/inventory" },
  { title: "Subscriptions", icon: Users, url: "/subscriptions" },
  { title: "Delivery Routes", icon: Truck, url: "/delivery" },
  { title: "Analytics", icon: BarChart3, url: "/analytics" },
  { title: "Settings", icon: Settings, url: "/settings" },
];

export function AppSidebar({ onLogout }: { onLogout: () => void }) {
  return (
    <>
      {/* This global style completely removes the dark overlay */}
      <style jsx global>{`
        [data-sidebar="overlay"],
        .sidebar-overlay {
          display: none !important;
        }
      `}</style>

      <Sidebar collapsible="icon">
        <SidebarContent
          className="bg-white border-r border-gray-200">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-green-700">Milk & Millets</h2>
            <p className="text-sm text-gray-600">Admin Panel</p>
          </div>

          {/* Menu Items */}
          <SidebarGroup>
            <SidebarGroupLabel>Menu</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url} className="text-gray-700 hover:text-green-700">
                        <item.icon className="h-5 w-5" />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Optional: Add Logout in Sidebar Footer */}
          <SidebarFooter className="p-4 border-t border-gray-200 mt-auto">
            <Button
              onClick={onLogout}
              variant="ghost"
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="mr-2 h-5 w-5" />
              <span>Logout</span>
            </Button>
          </SidebarFooter>
        </SidebarContent>
      </Sidebar>
    </>
  );
}