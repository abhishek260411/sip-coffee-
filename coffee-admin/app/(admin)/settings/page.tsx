"use client";

import { cn } from "@/lib/utils";
import {
    Clock,
    Pencil,
    Plus,
    Receipt,
    Save,
    Shield,
    Store,
    Trash2,
    Users
} from "lucide-react";
import { useState } from "react";

const tabs = [
    { label: "General", icon: Store },
    { label: "Operations", icon: Clock },
    { label: "Tax & Billing", icon: Receipt },
    { label: "Team", icon: Users },
];

const teamMembers = [
    { name: "Jane Barista", email: "jane@coffee.com", role: "SUPER_ADMIN", avatar: "JB" },
    { name: "Mark Stevens", email: "mark@coffee.com", role: "MANAGER", avatar: "MS" },
    { name: "Sarah Collins", email: "sarah@coffee.com", role: "STAFF", avatar: "SC" },
    { name: "Tom Rivera", email: "tom@coffee.com", role: "STAFF", avatar: "TR" },
];

const roleColors: Record<string, string> = {
    SUPER_ADMIN: "bg-purple-50 text-purple-700 border-purple-100",
    MANAGER: "bg-blue-50 text-blue-700 border-blue-100",
    STAFF: "bg-gray-100 text-gray-600 border-gray-200",
};

const roleLabels: Record<string, string> = {
    SUPER_ADMIN: "Super Admin",
    MANAGER: "Manager",
    STAFF: "Staff",
};

export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("General");
    const [storeOpen, setStoreOpen] = useState(true);
    const [pickupTime, setPickupTime] = useState("15");
    const [taxRate, setTaxRate] = useState("8.0");
    const [storeName, setStoreName] = useState("Sip & Savor Coffee");
    const [storeAddress, setStoreAddress] = useState("123 Coffee Lane, Portland, OR 97201");

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Settings</h1>
                <p className="text-sm text-gray-500 mt-0.5">Manage your store configuration and team</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                {/* Sidebar Tabs */}
                <div className="lg:w-56 shrink-0">
                    <div className="bg-white rounded-2xl border border-gray-100 p-2 space-y-1 lg:sticky lg:top-6">
                        {tabs.map((tab) => (
                            <button
                                key={tab.label}
                                onClick={() => setActiveTab(tab.label)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200",
                                    activeTab === tab.label
                                        ? "bg-amber-50 text-amber-700 border border-amber-100"
                                        : "text-gray-600 hover:bg-gray-50 border border-transparent"
                                )}
                            >
                                <tab.icon className={cn("h-4 w-4", activeTab === tab.label ? "text-amber-600" : "text-gray-400")} />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6">
                    {activeTab === "General" && (
                        <>
                            {/* Store Status */}
                            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className={cn("p-3 rounded-xl", storeOpen ? "bg-emerald-50" : "bg-red-50")}>
                                            <Store className={cn("h-5 w-5", storeOpen ? "text-emerald-600" : "text-red-500")} />
                                        </div>
                                        <div>
                                            <h2 className="text-sm font-semibold text-gray-900">Store Status</h2>
                                            <p className="text-xs text-gray-500 mt-0.5">
                                                {storeOpen ? "Your store is currently open and accepting orders" : "Your store is closed. No new orders will be accepted."}
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setStoreOpen(!storeOpen)}
                                        className={cn(
                                            "relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none",
                                            storeOpen ? "bg-emerald-500" : "bg-gray-300"
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition-transform duration-200",
                                                storeOpen ? "translate-x-5" : "translate-x-0"
                                            )}
                                        />
                                    </button>
                                </div>
                            </div>

                            {/* Store Info */}
                            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
                                <h2 className="text-sm font-semibold text-gray-900">Store Information</h2>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Store Name</label>
                                        <input
                                            type="text"
                                            value={storeName}
                                            onChange={(e) => setStoreName(e.target.value)}
                                            className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Address</label>
                                        <input
                                            type="text"
                                            value={storeAddress}
                                            onChange={(e) => setStoreAddress(e.target.value)}
                                            className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                        />
                                    </div>
                                </div>
                                <button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm">
                                    <Save className="h-4 w-4" />
                                    Save Changes
                                </button>
                            </div>
                        </>
                    )}

                    {activeTab === "Operations" && (
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6">
                            <h2 className="text-sm font-semibold text-gray-900">Pickup Time Configuration</h2>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Default Pickup Time (minutes)</label>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            value={pickupTime}
                                            onChange={(e) => setPickupTime(e.target.value)}
                                            className="w-32 h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                        />
                                        <span className="text-sm text-gray-500">minutes</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3 pt-2">
                                    {["10", "15", "20"].map((time) => (
                                        <button
                                            key={time}
                                            onClick={() => setPickupTime(time)}
                                            className={cn(
                                                "py-3 text-sm font-medium rounded-xl border transition-all",
                                                pickupTime === time
                                                    ? "bg-amber-50 border-amber-200 text-amber-700"
                                                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                                            )}
                                        >
                                            {time} min
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100 space-y-4">
                                <h3 className="text-sm font-semibold text-gray-900">Operating Hours</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Opens at</label>
                                        <input
                                            type="time"
                                            defaultValue="07:00"
                                            className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">Closes at</label>
                                        <input
                                            type="time"
                                            defaultValue="22:00"
                                            className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm">
                                <Save className="h-4 w-4" />
                                Save Changes
                            </button>
                        </div>
                    )}

                    {activeTab === "Tax & Billing" && (
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-6">
                            <h2 className="text-sm font-semibold text-gray-900">Tax Settings</h2>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Tax Rate (%)</label>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            step="0.1"
                                            value={taxRate}
                                            onChange={(e) => setTaxRate(e.target.value)}
                                            className="w-32 h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                        />
                                        <span className="text-sm text-gray-500">%</span>
                                    </div>
                                    <p className="text-xs text-gray-500">This rate will be applied to all orders automatically.</p>
                                </div>

                                <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
                                    <div className="flex items-start gap-3">
                                        <Receipt className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium text-amber-800">Tax Calculation Example</p>
                                            <p className="text-xs text-amber-600 mt-1">Order subtotal: $10.00 → Tax ({taxRate}%): ${(10 * parseFloat(taxRate || "0") / 100).toFixed(2)} → Total: ${(10 + 10 * parseFloat(taxRate || "0") / 100).toFixed(2)}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm">
                                <Save className="h-4 w-4" />
                                Save Changes
                            </button>
                        </div>
                    )}

                    {activeTab === "Team" && (
                        <div className="space-y-6">
                            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                                <div className="flex items-center justify-between mb-5">
                                    <div>
                                        <h2 className="text-sm font-semibold text-gray-900">Team Members</h2>
                                        <p className="text-xs text-gray-500 mt-0.5">{teamMembers.length} members with admin access</p>
                                    </div>
                                    <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm">
                                        <Plus className="h-4 w-4" />
                                        Add Member
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {teamMembers.map((member, i) => (
                                        <div
                                            key={i}
                                            className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center text-xs font-bold text-amber-700 border border-amber-100">
                                                    {member.avatar}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-gray-900">{member.name}</p>
                                                    <p className="text-xs text-gray-500">{member.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full border", roleColors[member.role])}>
                                                    {roleLabels[member.role]}
                                                </span>
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1.5 rounded-lg hover:bg-white transition-colors">
                                                        <Pencil className="h-3.5 w-3.5 text-gray-400" />
                                                    </button>
                                                    <button className="p-1.5 rounded-lg hover:bg-white transition-colors">
                                                        <Trash2 className="h-3.5 w-3.5 text-red-400" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Role Permissions Info */}
                            <div className="bg-white rounded-2xl border border-gray-100 p-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <Shield className="h-4 w-4 text-gray-500" />
                                    <h2 className="text-sm font-semibold text-gray-900">Role Permissions</h2>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { role: "Super Admin", desc: "Full access to all features, settings, and team management", color: "bg-purple-50 border-purple-100" },
                                        { role: "Manager", desc: "Access to orders, menu, customers, and analytics", color: "bg-blue-50 border-blue-100" },
                                        { role: "Staff", desc: "Access to orders only — view and update order status", color: "bg-gray-50 border-gray-200" },
                                    ].map((perm, i) => (
                                        <div key={i} className={cn("p-4 rounded-xl border", perm.color)}>
                                            <p className="text-sm font-medium text-gray-900">{perm.role}</p>
                                            <p className="text-xs text-gray-500 mt-0.5">{perm.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
