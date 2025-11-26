"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryManager } from "@/components/settings/CategoryManager";

const formSchema = z.object({
    storeName: z.string().min(2, "Store name is required"),
    storeAddress: z.string().min(2, "Address is required"),
    storePhone: z.string().min(2, "Phone is required"),
    taxRate: z.coerce.number().min(0, "Tax rate must be positive"),
    currency: z.string().min(1, "Currency is required"),
});

type SettingsFormValues = z.infer<typeof formSchema>;

export default function SettingsPage() {
    const settings = useQuery(api.settings.get);
    const updateSettings = useMutation(api.settings.update);

    const form = useForm<SettingsFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            storeName: "",
            storeAddress: "",
            storePhone: "",
            taxRate: 10,
            currency: "₹",
        },
    });

    useEffect(() => {
        if (settings) {
            form.reset({
                storeName: settings.storeName,
                storeAddress: settings.storeAddress,
                storePhone: settings.storePhone,
                taxRate: settings.taxRate,
                currency: settings.currency,
            });
        }
    }, [settings, form]);

    async function onSubmit(values: SettingsFormValues) {
        try {
            await updateSettings(values);
            toast.success("Settings updated successfully");
        } catch (error) {
            toast.error("Failed to update settings");
            console.error(error);
        }
    }

    if (settings === undefined) {
        return <div>Loading settings...</div>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Store Configuration</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="storeName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Store Name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="My Store" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="storeAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Store Address</FormLabel>
                                        <FormControl>
                                            <Input placeholder="123 Main St" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="storePhone"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Phone Number</FormLabel>
                                        <FormControl>
                                            <Input placeholder="+91 98765 43210" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="taxRate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Tax Rate (%)</FormLabel>
                                            <FormControl>
                                                <Input type="number" step="0.1" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="currency"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Currency Symbol</FormLabel>
                                            <FormControl>
                                                <Input placeholder="₹" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <Button type="submit">Save Settings</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>

            <CategoryManager />
        </div>
    );
}
