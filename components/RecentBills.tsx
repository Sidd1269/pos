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

export function RecentBills() {
    const bills = useQuery(api.bills.list);

    if (!bills) {
        return <div>Loading recent bills...</div>;
    }

    return (
        <div className="rounded-lg border bg-white shadow-sm dark:bg-gray-800">
            <div className="p-6">
                <h2 className="text-lg font-semibold">Recent Bills</h2>
            </div>
            <div className="p-6 pt-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Bill ID</TableHead>
                            <TableHead>Items</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {bills.map((bill) => (
                            <TableRow key={bill._id}>
                                <TableCell className="font-medium">{bill._id.slice(0, 8)}...</TableCell>
                                <TableCell>{bill.items.length} items</TableCell>
                                <TableCell>${bill.total.toFixed(2)}</TableCell>
                                <TableCell>
                                    {new Date(bill._creationTime).toLocaleDateString()}
                                </TableCell>
                            </TableRow>
                        ))}
                        {bills.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center text-muted-foreground">
                                    No bills found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
