import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const get = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("products").collect();
    },
});

export const getLowStock = query({
    args: {},
    handler: async (ctx) => {
        const products = await ctx.db.query("products").collect();
        return products.filter((p) => p.stock <= (p.lowStockThreshold || 5));
    },
});

export const create = mutation({
    args: {
        name: v.string(),
        description: v.optional(v.string()),
        price: v.number(),
        stock: v.number(),
        category: v.string(),
        barcode: v.optional(v.string()),
        lowStockThreshold: v.optional(v.number()),
        costPrice: v.optional(v.number()),
        categoryId: v.optional(v.id("categories")),
    },
    handler: async (ctx, args) => {
        await ctx.db.insert("products", args);
    },
});

export const update = mutation({
    args: {
        id: v.id("products"),
        name: v.string(),
        description: v.optional(v.string()),
        price: v.number(),
        stock: v.number(),
        category: v.string(),
        barcode: v.optional(v.string()),
        lowStockThreshold: v.optional(v.number()),
        costPrice: v.optional(v.number()),
        categoryId: v.optional(v.id("categories")),
    },
    handler: async (ctx, args) => {
        const { id, ...rest } = args;
        await ctx.db.patch(id, rest);
    },
});

export const remove = mutation({
    args: { id: v.id("products") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    },
});


