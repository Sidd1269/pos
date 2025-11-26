"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Id } from "@/convex/_generated/dataModel";
import { cn } from "@/lib/utils";

interface Product {
    _id: Id<"products">;
    name: string;
    price: number;
    stock: number;
    category: string;
    categoryId?: Id<"categories">;
    gstRate?: number;
}

interface BillingProductListProps {
    onAddToBill: (product: Product) => void;
}

export function BillingProductList({ onAddToBill }: BillingProductListProps) {
    const products = useQuery(api.products.get);
    const categoriesList = useQuery(api.categories.list);
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCategory, setActiveCategory] = useState<string>("all");

    if (!products || !categoriesList) {
        return <div>Loading products...</div>;
    }

    const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))];

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === "all" || product.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    const handleAddToBill = (product: any) => {
        const category = categoriesList.find(c => c._id === product.categoryId);
        const gstRate = category ? category.gstRate : 0;
        onAddToBill({ ...product, gstRate });
    };

    return (
        <div className="flex h-full flex-col space-y-4">
            <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
            />

            <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory} className="flex-1 flex flex-col">
                <TabsList className="w-full justify-start overflow-x-auto">
                    {categories.map((category) => (
                        <TabsTrigger key={category} value={category} className="capitalize">
                            {category}
                        </TabsTrigger>
                    ))}
                </TabsList>

                <div className="flex-1 overflow-y-auto pt-4">
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {filteredProducts.map((product) => (
                            <Card
                                key={product._id}
                                className={cn(
                                    "cursor-pointer transition-all hover:border-primary hover:shadow-md",
                                    product.stock <= 0 && "opacity-50 cursor-not-allowed"
                                )}
                                onClick={() => product.stock > 0 && handleAddToBill(product)}
                            >
                                <CardHeader className="p-4 pb-2">
                                    <CardTitle className="text-sm font-medium leading-tight">
                                        {product.name}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-4 pt-0">
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold">
                                            ₹{product.price.toLocaleString('en-IN')}
                                        </span>
                                        <span className={cn(
                                            "text-xs",
                                            product.stock < 10 ? "text-red-500" : "text-muted-foreground"
                                        )}>
                                            {product.stock} in stock
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    {filteredProducts.length === 0 && (
                        <div className="flex h-40 items-center justify-center text-muted-foreground">
                            No products found.
                        </div>
                    )}
                </div>
            </Tabs>
        </div>
    );
}
