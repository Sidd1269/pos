"use client";

import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export function CategoryManager() {
    const categories = useQuery(api.categories.list);
    const createCategory = useMutation(api.categories.create);
    const removeCategory = useMutation(api.categories.remove);

    const [newCategoryName, setNewCategoryName] = useState("");
    const [newCategoryRate, setNewCategoryRate] = useState("");

    const handleAddCategory = async () => {
        if (!newCategoryName || !newCategoryRate) {
            toast.error("Please fill in all fields");
            return;
        }

        const rate = parseFloat(newCategoryRate);
        if (isNaN(rate) || rate < 0) {
            toast.error("Invalid GST Rate");
            return;
        }

        try {
            await createCategory({
                name: newCategoryName,
                gstRate: rate,
            });
            toast.success("Category added successfully");
            setNewCategoryName("");
            setNewCategoryRate("");
        } catch (error) {
            toast.error("Failed to add category");
            console.error(error);
        }
    };

    const handleRemoveCategory = async (id: any) => {
        try {
            await removeCategory({ id });
            toast.success("Category removed");
        } catch (error) {
            toast.error("Failed to remove category");
            console.error(error);
        }
    };

    if (categories === undefined) {
        return <div>Loading categories...</div>;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Category Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-3 items-end">
                    <div className="space-y-2">
                        <Label htmlFor="cat-name">Category Name</Label>
                        <Input
                            id="cat-name"
                            placeholder="e.g. Electronics"
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="cat-rate">GST Rate (%)</Label>
                        <Input
                            id="cat-rate"
                            type="number"
                            placeholder="e.g. 18"
                            value={newCategoryRate}
                            onChange={(e) => setNewCategoryRate(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleAddCategory}>
                        <Plus className="mr-2 h-4 w-4" /> Add Category
                    </Button>
                </div>

                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>GST Rate (%)</TableHead>
                                <TableHead className="w-[100px]">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                                        No categories found. Add one above.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                categories.map((category) => (
                                    <TableRow key={category._id}>
                                        <TableCell>{category.name}</TableCell>
                                        <TableCell>{category.gstRate}%</TableCell>
                                        <TableCell>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleRemoveCategory(category._id)}
                                            >
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
