"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export default function ReportsPage() {
    const products = useQuery(api.products.get);
    const bills = useQuery(api.sales.getSales);

    if (!products || !bills) {
        return <div>Loading reports...</div>;
    }

    // Calculate Inventory Value
    const inventoryValue = products.reduce((acc, product) => {
        return acc + product.stock * (product.costPrice || 0);
    }, 0);

    const inventoryRetailValue = products.reduce((acc, product) => {
        return acc + product.stock * product.price;
    }, 0);

    // Calculate Profit from Sales
    const totalRevenue = bills.reduce((acc, bill) => acc + bill.total, 0);

    const totalCost = bills.reduce((acc, bill) => {
        return acc + bill.items.reduce((itemAcc, item) => {
            return itemAcc + (item.costPrice || 0) * item.quantity;
        }, 0);
    }, 0);

    const totalProfit = totalRevenue - totalCost;
    const profitMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0;

    return (
        <div className="flex flex-col gap-6 p-6">
            <h1 className="text-2xl font-bold">Reports</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Inventory Cost Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{inventoryValue.toLocaleString("en-IN")}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Inventory Retail Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">₹{inventoryRetailValue.toLocaleString("en-IN")}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Profit</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">₹{totalProfit.toLocaleString("en-IN")}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Profit Margin</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{profitMargin.toFixed(1)}%</div>
                    </CardContent>
                </Card>
            </div>

            <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
                <div className="p-6">
                    <h2 className="text-lg font-semibold">Low Stock Alert</h2>
                </div>
                <div className="p-6 pt-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Product</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead>Threshold</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products
                                .filter((p) => p.stock <= (p.lowStockThreshold || 5))
                                .map((product) => (
                                    <TableRow key={product._id}>
                                        <TableCell className="font-medium">{product.name}</TableCell>
                                        <TableCell>{product.stock}</TableCell>
                                        <TableCell>{product.lowStockThreshold || 5}</TableCell>
                                        <TableCell className="text-red-500 font-semibold">Low Stock</TableCell>
                                    </TableRow>
                                ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
