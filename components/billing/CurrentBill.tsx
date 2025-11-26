"use client";

import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent } from "@/components/ui/card";

export interface BillItem {
    productId: Id<"products">;
    name: string;
    price: number;
    quantity: number;
    maxStock: number;
    gstRate?: number;
}

export function CurrentBill({
    items,
    onUpdateQuantity,
    onRemoveItem,
    onCompleteSale,
    isSubmitting
}: {
    items: BillItem[];
    onUpdateQuantity: (id: Id<"products">, qty: number) => void;
    onRemoveItem: (id: Id<"products">) => void;
    onCompleteSale: () => void;
    isSubmitting: boolean;
}) {
    const settings = useQuery(api.settings.get);

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Calculate total tax based on each item's GST rate
    const totalTax = items.reduce((sum, item) => {
        const itemTotal = item.price * item.quantity;
        const itemTax = (itemTotal * (item.gstRate || 0)) / 100;
        return sum + itemTax;
    }, 0);

    const total = subtotal + totalTax;

    if (items.length === 0) {
        return (
            <div className="flex h-full items-center justify-center text-muted-foreground">
                No items in current bill
            </div>
        );
    }

    return (
        <div className="flex h-full flex-col">
            <div className="flex-1 overflow-auto p-4">
                <div className="space-y-4">
                    {items.map((item) => (
                        <Card key={item.productId}>
                            <CardContent className="flex items-center justify-between p-4">
                                <div>
                                    <h3 className="font-medium">{item.name}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        ₹{item.price.toLocaleString("en-IN")} x {item.quantity}
                                        {item.gstRate ? ` (GST: ${item.gstRate}%)` : ""}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus className="h-4 w-4" />
                                    </Button>
                                    <span className="w-8 text-center">{item.quantity}</span>
                                    <Button
                                        variant="outline"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
                                        disabled={item.quantity >= item.maxStock}
                                    >
                                        <Plus className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => onRemoveItem(item.productId)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="border-t bg-background p-4">
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                        <span>Tax (GST)</span>
                        <span>₹{totalTax.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>₹{total.toLocaleString("en-IN")}</span>
                    </div>
                </div>
                <Button
                    className="mt-4 w-full"
                    size="lg"
                    onClick={onCompleteSale}
                    disabled={isSubmitting || items.length === 0}
                >
                    {isSubmitting ? "Processing..." : "Complete Sale"}
                </Button>
            </div>
        </div>
    );
}
