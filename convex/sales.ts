import { query } from "./_generated/server";
import { v } from "convex/values";

export const getSales = query({
    args: {},
    handler: async (ctx) => {
        const bills = await ctx.db.query("bills").order("desc").take(100);
        return bills;
    },
});

export const getDailySales = query({
    args: {},
    handler: async (ctx) => {
        const bills = await ctx.db.query("bills").collect();
        const salesByDate: Record<string, number> = {};

        bills.forEach((bill) => {
            const date = new Date(bill._creationTime).toLocaleDateString("en-CA"); // YYYY-MM-DD
            salesByDate[date] = (salesByDate[date] || 0) + bill.total;
        });

        return Object.entries(salesByDate)
            .map(([date, total]) => ({ date, total }))
            .sort((a, b) => a.date.localeCompare(b.date))
            .slice(-30); // Last 30 days
    },
});

export const getTopProducts = query({
    args: {},
    handler: async (ctx) => {
        const bills = await ctx.db.query("bills").collect();
        const productSales: Record<string, number> = {};

        bills.forEach((bill) => {
            bill.items.forEach((item) => {
                productSales[item.name] = (productSales[item.name] || 0) + item.quantity;
            });
        });

        return Object.entries(productSales)
            .map(([name, quantity]) => ({ name, quantity }))
            .sort((a, b) => b.quantity - a.quantity)
            .slice(0, 5); // Top 5 products
    },
});
