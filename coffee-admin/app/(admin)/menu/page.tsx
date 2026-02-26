"use client";

import { cn } from "@/lib/utils";
import {
    Coffee,
    Eye,
    EyeOff,
    MoreHorizontal,
    Pencil,
    Plus,
    Search,
    Trash2
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    category: string;
    isAvailable: boolean;
    image: string;
}

const categories = ["All", "Hot Drinks", "Cold Drinks", "Pastries", "Snacks"];

const mockProducts: Product[] = [
    { id: "1", name: "Caramel Macchiato", description: "Espresso with vanilla syrup, steamed milk & caramel drizzle", price: 5.50, category: "Hot Drinks", isAvailable: true, image: "☕" },
    { id: "2", name: "Iced Americano", description: "Double shot espresso over ice with cold water", price: 4.00, category: "Cold Drinks", isAvailable: true, image: "🧊" },
    { id: "3", name: "Vanilla Latte", description: "Espresso with vanilla syrup and steamed milk", price: 5.25, category: "Hot Drinks", isAvailable: true, image: "☕" },
    { id: "4", name: "Cappuccino", description: "Equal parts espresso, steamed milk, and foam", price: 4.75, category: "Hot Drinks", isAvailable: false, image: "☕" },
    { id: "5", name: "Cold Brew", description: "Slow-steeped cold brew coffee, smooth & bold", price: 4.50, category: "Cold Drinks", isAvailable: true, image: "🧊" },
    { id: "6", name: "Blueberry Muffin", description: "Fresh-baked muffin with wild blueberries", price: 3.50, category: "Pastries", isAvailable: true, image: "🧁" },
    { id: "7", name: "Croissant", description: "Buttery, flaky French croissant", price: 2.75, category: "Pastries", isAvailable: true, image: "🥐" },
    { id: "8", name: "Matcha Latte", description: "Premium Japanese matcha with steamed milk", price: 5.75, category: "Hot Drinks", isAvailable: true, image: "🍵" },
    { id: "9", name: "Turkey Sandwich", description: "Smoked turkey, swiss, lettuce on sourdough", price: 8.50, category: "Snacks", isAvailable: false, image: "🥪" },
];

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [openMenu, setOpenMenu] = useState<string | null>(null);

    const filtered = mockProducts.filter((p) => {
        const matchesCat = activeCategory === "All" || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
        return matchesCat && matchesSearch;
    });

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Menu Management</h1>
                    <p className="text-sm text-gray-500 mt-0.5">{mockProducts.length} items across {categories.length - 1} categories</p>
                </div>
                <Link
                    href="/menu/new"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm shadow-amber-500/20"
                >
                    <Plus className="h-4 w-4" />
                    Add Product
                </Link>
            </div>

            {/* Search + Categories */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search products..."
                        className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 w-fit flex-wrap">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                            "px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200",
                            activeCategory === cat
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((product) => (
                    <div
                        key={product.id}
                        className={cn(
                            "bg-white rounded-2xl border overflow-hidden transition-all duration-200 hover:shadow-md group relative",
                            product.isAvailable ? "border-gray-100" : "border-gray-200 opacity-75"
                        )}
                    >
                        {/* Image placeholder + Availability Toggle */}
                        <div className="h-36 bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center text-5xl relative">
                            {product.image}
                            {!product.isAvailable && (
                                <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                                    <span className="text-xs font-semibold text-red-600 bg-red-50 px-3 py-1 rounded-full border border-red-100">
                                        Unavailable
                                    </span>
                                </div>
                            )}
                            {/* Actions menu */}
                            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="relative">
                                    <button
                                        onClick={() => setOpenMenu(openMenu === product.id ? null : product.id)}
                                        className="p-1.5 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-200 hover:bg-white transition-colors shadow-sm"
                                    >
                                        <MoreHorizontal className="h-4 w-4 text-gray-600" />
                                    </button>
                                    {openMenu === product.id && (
                                        <div className="absolute right-0 mt-1 w-36 bg-white rounded-xl border border-gray-100 shadow-lg py-1 z-10">
                                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                                <Pencil className="h-3.5 w-3.5" /> Edit
                                            </button>
                                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                                                {product.isAvailable ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                                {product.isAvailable ? "Disable" : "Enable"}
                                            </button>
                                            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50">
                                                <Trash2 className="h-3.5 w-3.5" /> Delete
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="p-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900">{product.name}</h3>
                                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{product.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                                <span className="text-lg font-bold text-amber-600">₹{product.price.toFixed(2)}</span>
                                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{product.category}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                    <Coffee className="h-10 w-10 mb-3 opacity-40" />
                    <p className="font-medium">No products found</p>
                    <p className="text-sm">Try a different search term or category</p>
                </div>
            )}
        </div>
    );
}
