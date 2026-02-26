"use client";

import { cn } from "@/lib/utils";
import {
    BarChart3,
    ChevronRight,
    Coffee,
    LayoutDashboard,
    LogOut,
    Settings,
    ShoppingBag,
    Users
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Orders", href: "/orders", icon: ShoppingBag },
    { name: "Menu", href: "/menu", icon: Coffee },
    { name: "Customers", href: "/customers", icon: Users },
    { name: "Analytics", href: "/analytics", icon: BarChart3 },
    { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-full w-64 flex-col bg-[#1C1917] text-white border-r border-[#2C1810]">
            {/* Brand */}
            <div className="flex h-16 items-center px-6 border-b border-[#2C1810]">
                <Coffee className="h-6 w-6 text-amber-500 mr-2" />
                <span className="text-lg font-bold tracking-tight">Coffee Admin</span>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
                <div className="text-xs font-medium text-gray-500 px-3 py-2 uppercase tracking-wider">
                    Menu
                </div>
                {navigation.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 relative overflow-hidden",
                                isActive
                                    ? "bg-amber-600/10 text-amber-500 shadow-[inset_4px_0_0_0_rgb(245,158,11)]"
                                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                                    isActive ? "text-amber-500" : "text-gray-500 group-hover:text-white"
                                )}
                                aria-hidden="true"
                            />
                            {item.name}
                            {isActive && (
                                <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
                            )}
                        </Link>
                    );
                })}
            </div>

            {/* User / Footer */}
            <div className="border-t border-[#2C1810] p-4">
                <button className="flex w-full items-center px-2 py-2 text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white rounded-lg transition-colors">
                    <LogOut className="mr-3 h-5 w-5 text-gray-500" />
                    Sign Out
                </button>
            </div>
        </div>
    );
}
