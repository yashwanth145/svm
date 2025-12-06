"use client";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function OrdersPage() {
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    window.location.href = "/";
  };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />
      
      {/* This hides the black overlay completely */}
      <style jsx global>{`
        [data-sidebar="overlay"] {
          display: none !important;
        }
        .sidebar-overlay {
          display: none !important;
        }
      `}</style>

      <main className="min-h-screen bg-gray-50 text-black">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-black">Orders</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">Logout</Button>
        </header>

        <div className="p-8 text-black mr-[400]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">All Orders</h2>
            <Button>New Order</Button>
          </div>

          <div className="bg-white rounded-lg shadow text-black overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  { id: "#ORD-001", customer: "Rahul Sharma", items: "Full Cream 2L × 30", total: "₹2,700", status: "Delivered", date: "Today" },
                  { id: "#ORD-002", customer: "Priya Patel", items: "Toned Milk 1L × 15", total: "₹975", status: "Out for Delivery", date: "Today" },
                  { id: "#ORD-003", customer: "Amit Kumar", items: "Cow Milk 500ml × 60", total: "₹3,600", status: "Pending", date: "Yesterday" },
                ].map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.items}</TableCell>
                    <TableCell className="font-semibold">{order.total}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          order.status === "Delivered" ? "default" : 
                          order.status === "Out for Delivery" ? "secondary" : 
                          "outline"
                        }
                        className={order.status==='Pending'?'text-red-500 bg-black':''}
                      >
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}