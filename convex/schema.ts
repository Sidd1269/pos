import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    products: defineTable({
        name: v.string(),
        description: v.optional(v.string()),
        price: v.number(),
        costPrice: v.optional(v.number()),
        stock: v.number(),
        category: v.string(),
        barcode: v.optional(v.string()),
        lowStockThreshold: v.optional(v.number()),
        categoryId: v.optional(v.id("categories")),
    })
        .index("by_category", ["category"])
        .index("by_name", ["name"]),
    bills: defineTable({
        items: v.array(
            v.object({
                productId: v.id("products"),
                name: v.string(),
                quantity: v.number(),
                price: v.number(),
                costPrice: v.optional(v.number()),
            })
        ),
        subtotal: v.number(),
        tax: v.number(),
        discount: v.number(),
        total: v.number(),
        paymentMethod: v.string(),
    }),
    settings: defineTable({
        storeName: v.string(),
        storeAddress: v.string(),
        storePhone: v.string(),
        taxRate: v.number(),
        currency: v.string(),
    }),
    categories: defineTable({
        name: v.string(),
        gstRate: v.number(),
    }),
});
