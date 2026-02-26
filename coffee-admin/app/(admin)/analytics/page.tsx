"use client";

import { cn } from "@/lib/utils";
import {
    ArrowDownRight,
    ArrowUpRight,
    BarChart3,
    Clock,
    Coffee,
    TrendingUp,
    Users
} from "lucide-react";
import { useState } from "react";

const revenueData = [
    { day: "Mon", value: 3200 },
    { day: "Tue", value: 4100 },
    { day: "Wed", value: 3800 },
    { day: "Thu", value: 5200 },
    { day: "Fri", value: 4800 },
    { day: "Sat", value: 6100 },
    { day: "Sun", value: 5500 },
];

const ordersPerDay = [
    { day: "Mon", orders: 42 },
    { day: "Tue", orders: 56 },
    { day: "Wed", orders: 48 },
    { day: "Thu", orders: 67 },
    { day: "Fri", orders: 62 },
    { day: "Sat", orders: 78 },
    { day: "Sun", orders: 71 },
];

const popularProducts = [
    { name: "Caramel Macchiato", orders: 342, revenue: "₹1,881", percentage: 100 },
    { name: "Iced Americano", orders: 287, revenue: "₹1,148", percentage: 84 },
    { name: "Vanilla Latte", orders: 245, revenue: "₹1,286", percentage: 72 },
    { name: "Cold Brew", orders: 198, revenue: "₹891", percentage: 58 },
    { name: "Cappuccino", orders: 176, revenue: "₹836", percentage: 51 },
    { name: "Matcha Latte", orders: 134, revenue: "₹771", percentage: 39 },
];

const peakHours = [
    { hour: "7 AM", customers: 12 },
    { hour: "8 AM", customers: 34 },
    { hour: "9 AM", customers: 52 },
    { hour: "10 AM", customers: 45 },
    { hour: "11 AM", customers: 38 },
    { hour: "12 PM", customers: 48 },
    { hour: "1 PM", customers: 42 },
    { hour: "2 PM", customers: 30 },
    { hour: "3 PM", customers: 35 },
    { hour: "4 PM", customers: 28 },
    { hour: "5 PM", customers: 38 },
    { hour: "6 PM", customers: 25 },
];

const maxRevenue = Math.max(...revenueData.map((d) => d.value));
const maxOrders = Math.max(...ordersPerDay.map((d) => d.orders));
const maxCustomers = Math.max(...peakHours.map((h) => h.customers));

const dateRanges = ["Today", "This Week", "This Month", "This Year"];

export default function AnalyticsPage() {
    const [dateRange, setDateRange] = useState("This Week");

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Analytics</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Track your store performance and trends</p>
                </div>
                <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
                    {dateRanges.map((range) => (
                        <button
                            key={range}
                            onClick={() => setDateRange(range)}
                            className={cn(
                                "px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200",
                                dateRange === range
                                    ? "bg-white text-gray-900 shadow-sm"
                                    : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Revenue", value: "₹32,700", change: "+12.5%", up: true, icon: TrendingUp, color: "emerald" },
                    { label: "Total Orders", value: "424", change: "+8.2%", up: true, icon: BarChart3, color: "amber" },
                    { label: "Avg. Order Value", value: "₹77.12", change: "+3.1%", up: true, icon: Coffee, color: "orange" },
                    { label: "New Customers", value: "89", change: "-2.4%", up: false, icon: Users, color: "blue" },
                ].map((card, i) => (
                    <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all duration-200">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn("p-2.5 rounded-xl", `bg-${card.color}-50`)}>
                                <card.icon className={cn("h-5 w-5", `text-${card.color}-500`)} />
                            </div>
                            <span className={cn("flex items-center gap-0.5 text-xs font-medium", card.up ? "text-emerald-600" : "text-red-500")}>
                                {card.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                                {card.change}
                            </span>
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{card.label}</p>
                    </div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">Weekly Revenue</h2>
                            <p className="text-xs text-gray-500 mt-0.5">Revenue breakdown by day</p>
                        </div>
                        <TrendingUp className="h-4 w-4 text-emerald-500" />
                    </div>
                    <div className="flex items-end justify-between gap-2 h-48 px-2">
                        {revenueData.map((d, i) => (
                            <div key={i} className="flex flex-col items-center flex-1 gap-2">
                                <span className="text-xs font-medium text-gray-600">₹{(d.value / 1000).toFixed(1)}k</span>
                                <div
                                    className="w-full bg-gradient-to-t from-amber-500 to-orange-400 rounded-lg hover:from-amber-600 hover:to-orange-500 transition-all duration-300 cursor-pointer min-h-[8px]"
                                    style={{ height: `${(d.value / maxRevenue) * 150}px` }}
                                />
                                <span className="text-xs text-gray-400">{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Orders Per Day */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">Orders Per Day</h2>
                            <p className="text-xs text-gray-500 mt-0.5">Daily order volume</p>
                        </div>
                        <BarChart3 className="h-4 w-4 text-amber-500" />
                    </div>
                    <div className="flex items-end justify-between gap-2 h-48 px-2">
                        {ordersPerDay.map((d, i) => (
                            <div key={i} className="flex flex-col items-center flex-1 gap-2">
                                <span className="text-xs font-medium text-gray-600">{d.orders}</span>
                                <div
                                    className="w-full bg-gradient-to-t from-sky-500 to-blue-400 rounded-lg hover:from-sky-600 hover:to-blue-500 transition-all duration-300 cursor-pointer min-h-[8px]"
                                    style={{ height: `${(d.orders / maxOrders) * 150}px` }}
                                />
                                <span className="text-xs text-gray-400">{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Popular Products */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">Popular Products</h2>
                            <p className="text-xs text-gray-500 mt-0.5">Most ordered items this week</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        {popularProducts.map((product, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-gray-400 font-mono w-5">#{i + 1}</span>
                                        <span className="text-sm font-medium text-gray-900">{product.name}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-gray-500">{product.orders} orders</span>
                                        <span className="text-xs font-semibold text-gray-900 w-16 text-right">{product.revenue}</span>
                                    </div>
                                </div>
                                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden ml-8">
                                    <div
                                        className="h-full bg-gradient-to-r from-amber-500 to-orange-400 rounded-full transition-all duration-700"
                                        style={{ width: `${product.percentage}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Peak Hours */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">Peak Hours</h2>
                            <p className="text-xs text-gray-500 mt-0.5">Customer traffic throughout the day</p>
                        </div>
                        <Clock className="h-4 w-4 text-gray-400" />
                    </div>
                    <div className="flex items-end justify-between gap-1.5 h-44">
                        {peakHours.map((h, i) => (
                            <div key={i} className="flex flex-col items-center flex-1 gap-1.5">
                                <div
                                    className={cn(
                                        "w-full rounded-md transition-all duration-300 cursor-pointer min-h-[4px]",
                                        h.customers === maxCustomers
                                            ? "bg-gradient-to-t from-rose-500 to-pink-400"
                                            : h.customers > 40
                                                ? "bg-gradient-to-t from-amber-500 to-orange-400"
                                                : "bg-gradient-to-t from-gray-300 to-gray-200"
                                    )}
                                    style={{ height: `${(h.customers / maxCustomers) * 130}px` }}
                                    title={`${h.hour}: ${h.customers} customers`}
                                />
                                <span className="text-[10px] text-gray-400 whitespace-nowrap">{h.hour}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
