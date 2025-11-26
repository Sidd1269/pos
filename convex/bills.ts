import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const create = mutation({
    args: {
        items: v.array(
            v.object({
                productId: v.id("products"),
                name: v.string(),
                quantity: v.number(),
                price: v.number(),
            })
        ),
        subtotal: v.number(),
        tax: v.number(),
        discount: v.number(),
        total: v.number(),
        paymentMethod: v.string(),
    },
    handler: async (ctx, args) => {
        // 1. Deduct stock for each item and capture cost price
        const itemsWithCost = await Promise.all(args.items.map(async (item) => {
            const product = await ctx.db.get(item.productId);
            if (!product) {
                throw new Error(`Product not found: ${item.name}`);
            }
            if (product.stock < item.quantity) {
                throw new Error(`Insufficient stock for: ${item.name}`);
            }
            // Deduct stock
            await ctx.db.patch(item.productId, {
                stock: product.stock - item.quantity,
            });

            return {
                ...item,
                costPrice: product.costPrice || 0, // Capture cost price at time of sale
            };
        }));

        // 2. Create the bill
        const billId = await ctx.db.insert("bills", {
            items: itemsWithCost,
            subtotal: args.subtotal,
            tax: args.tax,
            discount: args.discount,
            total: args.total,
            paymentMethod: args.paymentMethod,
        });

        return billId;
    },
});

export const list = query({
    handler: async (ctx) => {
        return await ctx.db.query("bills").order("desc").take(20);
    },
});
