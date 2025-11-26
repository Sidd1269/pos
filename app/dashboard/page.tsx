import {
    DollarSign,
    Package,
    ShoppingCart,
    TrendingUp,
} from "lucide-react";
import { RecentBills } from "@/components/RecentBills";
import { SummaryCard } from "@/components/SummaryCard";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <SummaryCard
                    title="Total Revenue"
                    value="$45,231.89"
                    icon={DollarSign}
                    trend="up"
                    trendValue="+20.1%"
                    description="from last month"
                />
                <SummaryCard
                    title="Sales"
                    value="+2350"
                    icon={ShoppingCart}
                    trend="up"
                    trendValue="+180.1%"
                    description="from last month"
                />
                <SummaryCard
                    title="Low Stock Items"
                    value="12"
                    icon={Package}
                    trend="down"
                    trendValue="-4"
                    description="since yesterday"
                />
                <SummaryCard
                    title="Active Now"
                    value="+573"
                    icon={TrendingUp}
                    trend="up"
                    trendValue="+201"
                    description="since last hour"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4">
                    {/* Placeholder for Chart */}
                    <div className="rounded-xl border bg-card text-card-foreground shadow">
                        <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
                            <h3 className="tracking-tight text-sm font-medium">Overview</h3>
                        </div>
                        <div className="p-6 pt-0 pl-2">
                            <div className="h-[350px] w-full flex items-center justify-center text-muted-foreground">
                                Chart Placeholder
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-span-3">
                    <RecentBills />
                </div>
            </div>
        </div>
    );
}
