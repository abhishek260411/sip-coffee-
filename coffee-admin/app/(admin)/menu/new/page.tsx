"use client";

import { ArrowLeft, Plus, Upload } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const categories = ["Hot Drinks", "Cold Drinks", "Pastries", "Snacks"];

export default function NewProductPage() {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");

    return (
        <div className="space-y-6 p-6 max-w-2xl">
            <Link href="/menu" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeft className="h-4 w-4" />
                Back to Menu
            </Link>

            <div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Add New Product</h1>
                <p className="text-sm text-gray-500 mt-0.5">Fill in the details below to add a new menu item</p>
            </div>

            <form className="space-y-6">
                {/* Image Upload */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                    <label className="text-sm font-semibold text-gray-900 mb-3 block">Product Image</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center hover:border-amber-400 hover:bg-amber-50/30 transition-all cursor-pointer group">
                        <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-amber-100 transition-colors">
                            <Upload className="h-6 w-6 text-gray-400 group-hover:text-amber-600 transition-colors" />
                        </div>
                        <p className="text-sm font-medium text-gray-600 mt-3">Click to upload</p>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG or WEBP (max 5MB)</p>
                    </div>
                </div>

                {/* Details */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
                    <h2 className="text-sm font-semibold text-gray-900">Product Details</h2>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Product Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Caramel Macchiato"
                            className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe the product..."
                            rows={3}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Price ($)</label>
                            <input
                                type="number"
                                step="0.01"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="0.00"
                                className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all appearance-none"
                            >
                                <option value="">Select a category</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                        <input type="checkbox" id="available" defaultChecked className="h-4 w-4 rounded border-gray-300 accent-amber-600" />
                        <label htmlFor="available" className="text-sm text-gray-700">Available for ordering</label>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                    <button
                        type="submit"
                        className="px-6 py-2.5 text-sm font-semibold rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm shadow-amber-500/20"
                    >
                        <Plus className="h-4 w-4 inline mr-1.5" />
                        Add Product
                    </button>
                    <Link
                        href="/menu"
                        className="px-6 py-2.5 text-sm font-medium rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
