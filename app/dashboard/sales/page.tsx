"use client";

import { SalesCharts } from "@/components/sales/SalesCharts";
import { SalesHistory } from "@/components/sales/SalesHistory";

export default function SalesPage() {
    return (
        <div className="flex flex-col gap-6 p-6">
            <h1 className="text-2xl font-bold">Sales Dashboard</h1>
            <SalesCharts />
            <SalesHistory />
        </div>
    );
}
