"use client";

import { Input } from "@/components/ui/input";
import { Bell, Search } from "lucide-react";

export function Header() {
    return (
        <header className="flex h-16 items-center border-b border-border bg-background px-6">
            <div className="flex-1">
                <div className="relative w-full max-w-sm">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                    <Input
                        className="pl-9 h-9 border-none bg-secondary focus-visible:ring-1 focus-visible:ring-amber-500/20 shadow-inner"
                        placeholder="Search orders, customers..."
                        type="search"
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="relative rounded-full p-2 hover:bg-secondary transition-colors text-gray-500 hover:text-amber-600">
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-black animate-pulse"></span>
                    <Bell className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-800">
                    <div className="h-9 w-9 rounded-full bg-amber-100 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" className="h-full w-full" />
                    </div>
                    <div className="hidden md:block">
                        <p className="text-sm font-medium leading-none text-gray-900 dark:text-gray-100">Jane Barista</p>
                        <p className="text-xs text-amber-600 font-medium">Store Manager</p>
                    </div>
                </div>
            </div>
        </header>
    );
}
