"use client";

import { useState } from "react";
import { BillingProductList } from "@/components/billing/BillingProductList";
import { CurrentBill, BillItem } from "@/components/billing/CurrentBill";
import { BillReceipt } from "@/components/billing/BillReceipt";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

export default function BillingPage() {
    const [billItems, setBillItems] = useState<BillItem[]>([]);
    const createBill = useMutation(api.bills.create);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [lastBillId, setLastBillId] = useState<string | undefined>();

    const handleAddToBill = (product: {
        _id: Id<"products">;
        name: string;
        price: number;
        stock: number;
        gstRate?: number;
    }) => {
        setBillItems((prev) => {
            const existing = prev.find((item) => item.productId === product._id);
            if (existing) {
                if (existing.quantity >= product.stock) {
                    toast.error("Cannot add more than available stock");
                    return prev;
                }
                return prev.map((item) =>
                    item.productId === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [
                ...prev,
                {
                    productId: product._id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    maxStock: product.stock,
                    gstRate: product.gstRate,
                },
            ];
        });
    };

    const handleUpdateQuantity = (productId: Id<"products">, quantity: number) => {
        setBillItems((prev) =>
            prev.map((item) => {
                if (item.productId === productId) {
                    if (quantity > item.maxStock) {
                        toast.error("Quantity exceeds available stock");
                        return { ...item, quantity: item.maxStock };
                    }
                    return { ...item, quantity: Math.max(1, quantity) };
                }
                return item;
            })
        );
    };

    const handleRemoveItem = (productId: Id<"products">) => {
        setBillItems((prev) => prev.filter((item) => item.productId !== productId));
    };

    const handleCompleteSale = async () => {
        setIsSubmitting(true);
        try {
            const subtotal = billItems.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );
            const tax = subtotal * 0.1;
            const total = subtotal + tax;

            const billId = await createBill({
                items: billItems.map((item) => ({
                    productId: item.productId,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price,
                })),
                subtotal,
                tax,
                discount: 0,
                total,
                paymentMethod: "cash", // Default for now
            });

            setLastBillId(billId);
            toast.success("Sale completed successfully!");

            // Trigger print
            setTimeout(() => {
                window.print();
            }, 500);

            setBillItems([]);
        } catch (error) {
            console.error(error);
            toast.error("Failed to complete sale");
        } finally {
            setIsSubmitting(false);
        }
    };

    const subtotal = billItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    return (
        <>
            <div className="flex h-[calc(100vh-6rem)] gap-6 print:hidden">
                <div className="w-2/3 overflow-auto rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                    <h2 className="mb-4 text-xl font-semibold">Products</h2>
                    <BillingProductList onAddToBill={handleAddToBill} />
                </div>
                <div className="w-1/3 rounded-lg border bg-white p-6 shadow-sm dark:bg-gray-800">
                    <h2 className="mb-4 text-xl font-semibold">Current Bill</h2>
                    <CurrentBill
                        items={billItems}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemoveItem={handleRemoveItem}
                        onCompleteSale={handleCompleteSale}
                        isSubmitting={isSubmitting}
                    />
                </div>
            </div>

            <BillReceipt
                items={billItems.length > 0 ? billItems : []}
                subtotal={subtotal}
                tax={tax}
                total={total}
                date={new Date()}
                billId={lastBillId}
            />
        </>
    );
}
