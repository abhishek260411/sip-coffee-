"use client";

import { cn } from "@/lib/utils";
import {
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    Mail,
    Phone,
    Search,
    ShoppingBag,
    Star
} from "lucide-react";
import { useState } from "react";

interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    totalOrders: number;
    totalSpent: string;
    loyaltyPoints: number;
    lastOrder: string;
    avatar: string;
    status: "Active" | "Inactive";
}

const mockCustomers: Customer[] = [
    { id: "1", name: "Alice Johnson", email: "alice@email.com", phone: "+1 555-0101", totalOrders: 47, totalSpent: "₹623.50", loyaltyPoints: 940, lastOrder: "Today", avatar: "AJ", status: "Active" },
    { id: "2", name: "Bob Smith", email: "bob@email.com", phone: "+1 555-0102", totalOrders: 32, totalSpent: "₹412.00", loyaltyPoints: 640, lastOrder: "Yesterday", avatar: "BS", status: "Active" },
    { id: "3", name: "Charlie Brown", email: "charlie@email.com", phone: "+1 555-0103", totalOrders: 28, totalSpent: "₹367.25", loyaltyPoints: 560, lastOrder: "2 days ago", avatar: "CB", status: "Active" },
    { id: "4", name: "Diana Ross", email: "diana@email.com", phone: "+1 555-0104", totalOrders: 15, totalSpent: "₹195.50", loyaltyPoints: 310, lastOrder: "1 week ago", avatar: "DR", status: "Active" },
    { id: "5", name: "Edward King", email: "edward@email.com", phone: "+1 555-0105", totalOrders: 8, totalSpent: "₹104.00", loyaltyPoints: 160, lastOrder: "2 weeks ago", avatar: "EK", status: "Inactive" },
    { id: "6", name: "Fiona Apple", email: "fiona@email.com", phone: "+1 555-0106", totalOrders: 52, totalSpent: "₹756.25", loyaltyPoints: 1120, lastOrder: "Today", avatar: "FA", status: "Active" },
    { id: "7", name: "George Lucas", email: "george@email.com", phone: "+1 555-0107", totalOrders: 3, totalSpent: "₹39.75", loyaltyPoints: 60, lastOrder: "1 month ago", avatar: "GL", status: "Inactive" },
    { id: "8", name: "Hannah Lee", email: "hannah@email.com", phone: "+1 555-0108", totalOrders: 41, totalSpent: "₹534.00", loyaltyPoints: 820, lastOrder: "3 days ago", avatar: "HL", status: "Active" },
];

export default function CustomersPage() {
    const [search, setSearch] = useState("");

    const filtered = mockCustomers.filter(
        (c) =>
            c.name.toLowerCase().includes(search.toLowerCase()) ||
            c.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Customers</h1>
                    <p className="text-sm text-gray-500 mt-0.5">{mockCustomers.length} registered customers</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 rounded-xl border border-emerald-100">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span className="text-xs font-semibold text-emerald-700">
                            {mockCustomers.filter((c) => c.status === "Active").length} Active
                        </span>
                    </div>
                </div>
            </div>

            {/* Search */}
            <div className="relative max-w-sm">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name or email..."
                    className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                />
            </div>

            {/* Customers Table */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">Customer</th>
                                <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5 hidden md:table-cell">Contact</th>
                                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">
                                    <div className="flex items-center justify-center gap-1 cursor-pointer hover:text-gray-700">
                                        Orders <ArrowUpDown className="h-3 w-3" />
                                    </div>
                                </th>
                                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">
                                    <div className="flex items-center justify-center gap-1 cursor-pointer hover:text-gray-700">
                                        Spent <ArrowUpDown className="h-3 w-3" />
                                    </div>
                                </th>
                                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5 hidden lg:table-cell">Loyalty</th>
                                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5 hidden sm:table-cell">Last Order</th>
                                <th className="text-center text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((customer) => (
                                <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group cursor-pointer">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center text-xs font-bold text-amber-700 border border-amber-100 shrink-0">
                                                {customer.avatar}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{customer.name}</p>
                                                <p className="text-xs text-gray-400 md:hidden">{customer.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 hidden md:table-cell">
                                        <div>
                                            <div className="flex items-center gap-1.5 text-sm text-gray-600">
                                                <Mail className="h-3.5 w-3.5 text-gray-400" />
                                                {customer.email}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-0.5">
                                                <Phone className="h-3 w-3" />
                                                {customer.phone}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-center">
                                        <div className="flex items-center justify-center gap-1">
                                            <ShoppingBag className="h-3.5 w-3.5 text-gray-400" />
                                            <span className="text-sm font-medium text-gray-900">{customer.totalOrders}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-center">
                                        <span className="text-sm font-semibold text-gray-900">{customer.totalSpent}</span>
                                    </td>
                                    <td className="px-5 py-4 text-center hidden lg:table-cell">
                                        <div className="flex items-center justify-center gap-1">
                                            <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                                            <span className="text-sm font-medium text-gray-700">{customer.loyaltyPoints}</span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-center hidden sm:table-cell">
                                        <span className="text-xs text-gray-500">{customer.lastOrder}</span>
                                    </td>
                                    <td className="px-5 py-4 text-center">
                                        <span className={cn(
                                            "inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full",
                                            customer.status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-gray-100 text-gray-500"
                                        )}>
                                            {customer.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-5 py-3.5 border-t border-gray-100">
                    <p className="text-xs text-gray-500">Showing {filtered.length} of {mockCustomers.length} customers</p>
                    <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button className="h-8 w-8 rounded-lg bg-amber-600 text-white text-xs font-medium">1</button>
                        <button className="h-8 w-8 rounded-lg hover:bg-gray-100 text-gray-600 text-xs font-medium transition-colors">2</button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
