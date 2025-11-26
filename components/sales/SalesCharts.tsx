"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { useState, useEffect } from "react";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export function SalesCharts() {
    const dailySales = useQuery(api.sales.getDailySales);
    const topProducts = useQuery(api.sales.getTopProducts);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div>Loading charts...</div>;

    if (!dailySales || !topProducts) {
        return <div>Loading data...</div>;
    }

    return (
        <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                <h3 className="mb-4 text-lg font-semibold">Daily Sales (Last 30 Days)</h3>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dailySales}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="date" />
                            <YAxis />
                            <Tooltip formatter={(value) => `₹${Number(value).toLocaleString("en-IN")}`} />
                            <Bar dataKey="total" fill="#8884d8" name="Sales" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                <h3 className="mb-4 text-lg font-semibold">Top 5 Products</h3>
                <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={topProducts}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                                outerRadius={80}
                                fill="#8884d8"
                                dataKey="quantity"
                            >
                                {topProducts.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
