"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "../../src/components/app-sidebar";
import { Button } from "@/components/ui/button";
import 
  {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import { Milk, Plus, Badge } from "lucide-react";

export default function ProductsPage() {
  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    window.location.href = "/";
  };

  return (
    <SidebarProvider>
      <AppSidebar onLogout={handleLogout} />

      <main className="min-h-screen bg-gray-50">
        <header className="flex items-center justify-between p-6 border-b bg-white shadow-sm">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-3xl font-bold text-black">Products</h1>
          </div>
          <Button onClick={handleLogout} variant="destructive">Logout</Button>
        </header>

        <div className="p-8">
          {/* Only this line changed — everything else is 100% same */}
          <div className="flex justify-center items-center mb-6 gap-8">
            <h2 className="text-2xl font-semibold text-blue-500">Milk Products</h2>
            <Button className="ml-[700]"><Plus className="mr-2 h-4 w-4" /> Add Product</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              { name: "Full Cream Milk", size: "1 Liter", price: "₹75", stock: 450 },
              { name: "Toned Milk", size: "500 ml", price: "₹38", stock: 1200 },
              { name: "Cow Milk (A2)", size: "1 Liter", price: "₹95", stock: 280 },
              { name: "Buffalo Milk", size: "1 Liter", price: "₹85", stock: 0, outOfStock: true },
            ].map((product) => (
              <Card key={product.name} className={`${product.outOfStock ? 'opacity-60' : ''}`}>
                <CardHeader>
                  <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center mb-4">
                    <Milk className="h-16 w-16 text-blue-600" />
                  </div>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{product.size}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold">{product.price}</span>
                    <Badge variant={product.outOfStock ? "destructive" : "secondary"}>
                      {product.outOfStock ? "Out of Stock" : `${product.stock} in stock`}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}