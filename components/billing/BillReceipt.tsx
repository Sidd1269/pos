"use client";

import { Id } from "@/convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

interface BillReceiptProps {
    items: {
        productId: Id<"products">;
        name: string;
        price: number;
        quantity: number;
    }[];
    subtotal: number;
    tax: number;
    total: number;
    billId?: string;
    date?: Date;
}

export function BillReceipt({
    items,
    subtotal,
    tax,
    total,
    billId,
    date = new Date(),
}: BillReceiptProps) {
    const settings = useQuery(api.settings.get);

    return (
        <>
            <style jsx global>{`
                @media print {
                    @page {
                        size: 80mm auto;
                        margin: 0;
                    }
                    body {
                        margin: 0;
                        padding: 0;
                    }
                }
            `}</style>
            <div id="printable-receipt" className="hidden print:block print:p-4">
                <div className="text-center">
                    <h1 className="text-xl font-bold">{settings?.storeName || "M D BAKERS"}</h1>
                    <p className="text-sm">{settings?.storeAddress || "new shukrawari"}</p>
                    <p className="text-sm">Tel: {settings?.storePhone || "9970616018"}</p>
                    <div className="my-2 border-b border-dashed border-black"></div>
                    <p className="text-left text-sm">
                        Date: {date.toLocaleDateString("en-IN")} {date.toLocaleTimeString("en-IN")}
                    </p>
                    {billId && <p className="text-left text-sm">Bill #: {billId}</p>}
                    <div className="my-2 border-b border-dashed border-black"></div>
                </div>

                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left">
                            <th>Item</th>
                            <th className="text-right">Qty</th>
                            <th className="text-right">Price</th>
                            <th className="text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.productId}>
                                <td className="truncate max-w-[30mm]">{item.name}</td>
                                <td className="text-right">{item.quantity}</td>
                                <td className="text-right">₹{item.price.toLocaleString("en-IN")}</td>
                                <td className="text-right">
                                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className="my-2 border-b border-dashed border-black"></div>

                <div className="space-y-1 text-right text-sm">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>₹{subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>Tax (GST):</span>
                        <span>₹{tax.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between font-bold text-base">
                        <span>Total:</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                </div>

                <div className="mt-4 text-center text-sm">
                    <p>Thank you for shopping with us!</p>
                </div>
            </div>
        </>
    );
}
