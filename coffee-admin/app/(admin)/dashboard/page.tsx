"use client";

import { cn } from "@/lib/utils";
import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    Banknote,
    Clock,
    Coffee,
    ShoppingBag,
    TrendingUp,
    Users
} from "lucide-react";

const stats = [
    {
        title: "Total Revenue",
        value: "₹45,231",
        change: "+20.1%",
        trend: "up",
        icon: Banknote,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        iconColor: "text-emerald-500",
    },
    {
        title: "Active Orders",
        value: "24",
        change: "+12",
        trend: "up",
        icon: ShoppingBag,
        color: "text-amber-600",
        bg: "bg-amber-50",
        iconColor: "text-amber-500",
    },
    {
        title: "Menu Items",
        value: "128",
        change: "+3",
        trend: "up",
        icon: Coffee,
        color: "text-orange-600",
        bg: "bg-orange-50",
        iconColor: "text-orange-500",
    },
    {
        title: "Customers",
        value: "573",
        change: "+201",
        trend: "up",
        icon: Users,
        color: "text-blue-600",
        bg: "bg-blue-50",
        iconColor: "text-blue-500",
    },
];

const recentOrders = [
    { id: "#ORD-2301", customer: "Alice Johnson", items: "2x Latte, 1x Muffin", amount: "₹12.50", status: "Completed", time: "2 min ago", avatar: "AJ" },
    { id: "#ORD-2302", customer: "Bob Smith", items: "1x Cappuccino", amount: "₹8.00", status: "Preparing", time: "5 min ago", avatar: "BS" },
    { id: "#ORD-2303", customer: "Charlie Brown", items: "3x Espresso, 2x Croissant", amount: "₹15.75", status: "Ready", time: "10 min ago", avatar: "CB" },
    { id: "#ORD-2304", customer: "David Wilson", items: "1x Americano", amount: "₹6.50", status: "Placed", time: "15 min ago", avatar: "DW" },
    { id: "#ORD-2305", customer: "Eva Green", items: "2x Mocha, 1x Cookie", amount: "₹22.00", status: "Completed", time: "30 min ago", avatar: "EG" },
];

const popularItems = [
    { name: "Caramel Macchiato", sales: 1234, trend: "+12%", percentage: 95 },
    { name: "Iced Americano", sales: 890, trend: "+5%", percentage: 72 },
    { name: "Vanilla Latte", sales: 756, trend: "-2%", percentage: 61 },
    { name: "Cappuccino", sales: 654, trend: "+8%", percentage: 53 },
    { name: "Cold Brew", sales: 512, trend: "+15%", percentage: 41 },
];

const statusColors: Record<string, string> = {
    Completed: "bg-emerald-100 text-emerald-700",
    Preparing: "bg-amber-100 text-amber-700",
    Ready: "bg-sky-100 text-sky-700",
    Placed: "bg-gray-100 text-gray-600",
};

export default function DashboardPage() {
    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Welcome back! Here&apos;s what&apos;s happening today.</p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Store Open
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 font-medium">
                        Last updated: Just now
                    </span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.title}
                        className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md hover:border-gray-200 transition-all duration-200 group"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn("p-2.5 rounded-xl", stat.bg)}>
                                <stat.icon className={cn("h-5 w-5", stat.iconColor)} />
                            </div>
                            <div className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                                {stat.trend === "up" ? (
                                    <ArrowUpRight className="h-3 w-3" />
                                ) : (
                                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                                )}
                                {stat.change}
                            </div>
                        </div>
                        <div className={cn("text-2xl font-bold", stat.color)}>{stat.value}</div>
                        <p className="text-xs text-gray-500 mt-1">{stat.title}</p>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Orders — 2 columns */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between p-5 pb-0">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">Recent Orders</h2>
                            <p className="text-xs text-gray-500 mt-0.5">265 orders this month</p>
                        </div>
                        <button className="text-xs text-amber-600 font-medium hover:text-amber-700 transition-colors">
                            View All →
                        </button>
                    </div>
                    <div className="p-5 space-y-2">
                        {recentOrders.map((order) => (
                            <div
                                key={order.id}
                                className="flex items-center justify-between p-3.5 rounded-xl hover:bg-gray-50 transition-colors group cursor-pointer"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center text-xs font-bold text-amber-700 border border-amber-100">
                                        {order.avatar}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium text-gray-900">{order.customer}</p>
                                            <span className="text-xs text-gray-400">{order.id}</span>
                                        </div>
                                        <p className="text-xs text-gray-500">{order.items}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-gray-900">{order.amount}</span>
                                    <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full", statusColors[order.status])}>
                                        {order.status}
                                    </span>
                                    <span className="text-xs text-gray-400 hidden sm:block w-16 text-right">{order.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Popular Items — 1 column */}
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="flex items-center justify-between p-5 pb-0">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">Popular Items</h2>
                            <p className="text-xs text-gray-500 mt-0.5">Top sellers this week</p>
                        </div>
                        <TrendingUp className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="p-5 space-y-4">
                        {popularItems.map((item, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2.5">
                                        <span className="text-xs text-gray-400 font-mono w-4">#{i + 1}</span>
                                        <span className="text-sm font-medium text-gray-900">{item.name}</span>
                                    </div>
                                    <span className={cn(
                                        "text-xs font-medium",
                                        item.trend.startsWith("+") ? "text-emerald-600" : "text-red-500"
                                    )}>
                                        {item.trend}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full transition-all duration-1000"
                                            style={{ width: `${item.percentage}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-gray-500 w-12 text-right">{item.sales.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick Actions / Activity */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    { title: "Avg. Order Time", value: "4.2 min", icon: Clock, color: "text-violet-600", bg: "bg-violet-50" },
                    { title: "Customer Satisfaction", value: "4.8/5.0", icon: Activity, color: "text-rose-600", bg: "bg-rose-50" },
                    { title: "Peak Hour Today", value: "9:00 AM", icon: TrendingUp, color: "text-sky-600", bg: "bg-sky-50" },
                ].map((item, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-4 hover:shadow-md transition-all duration-200">
                        <div className={cn("p-3 rounded-xl", item.bg)}>
                            <item.icon className={cn("h-5 w-5", item.color)} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">{item.title}</p>
                            <p className={cn("text-lg font-bold", item.color)}>{item.value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
