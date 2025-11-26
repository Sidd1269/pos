"use client";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

import { useState, useEffect } from "react";

export function SalesHistory() {
    const bills = useQuery(api.sales.getSales);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return <div>Loading sales history...</div>;

    if (!bills) {
        return <div>Loading sales history...</div>;
    }

    return (
        <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
            <div className="p-6">
                <h2 className="text-lg font-semibold">Sales History</h2>
            </div>
            <div className="p-6 pt-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Bill ID</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead>Payment</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {bills.map((bill) => (
                            <TableRow key={bill._id}>
                                <TableCell>
                                    {new Date(bill._creationTime).toLocaleDateString("en-IN")}
                                </TableCell>
                                <TableCell className="font-medium">{bill._id.slice(0, 8)}...</TableCell>
                                <TableCell>{bill.items.length} items</TableCell>
                                <TableCell className="capitalize">{bill.paymentMethod}</TableCell>
                                <TableCell className="text-right">₹{bill.total.toLocaleString("en-IN")}</TableCell>
                            </TableRow>
                        ))}
                        {bills.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center text-muted-foreground">
                                    No sales found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
