"use client";

import { Coffee, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setLoading(false);
        router.push("/dashboard");
    };

    return (
        <div className="flex min-h-screen">
            {/* Left Panel — Brand Showcase */}
            <div className="hidden lg:flex w-[480px] flex-col relative bg-gradient-to-br from-[#1C1208] via-[#2C1810] to-[#1A0E08] p-10 text-white overflow-hidden">
                {/* Floating ambient orbs */}
                <div className="absolute top-20 -left-20 w-72 h-72 bg-amber-600/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-20 right-0 w-56 h-56 bg-orange-500/15 rounded-full blur-[80px]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-700/10 rounded-full blur-[120px] animate-pulse" />

                {/* Brand Header */}
                <div className="relative z-10 flex items-center gap-3">
                    <div className="p-2.5 bg-amber-500/20 backdrop-blur-sm rounded-xl border border-amber-500/20">
                        <Coffee className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg tracking-tight">Coffee Admin</h2>
                        <p className="text-xs text-amber-200/50">Management Suite v1.1</p>
                    </div>
                </div>

                {/* Center Content */}
                <div className="relative z-10 flex-1 flex flex-col justify-center space-y-8">
                    <div>
                        <h1 className="text-4xl font-bold leading-tight tracking-tight">
                            Manage Your
                            <br />
                            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                                Coffee Empire
                            </span>
                        </h1>
                        <p className="text-amber-100/40 mt-4 leading-relaxed max-w-sm">
                            Real-time order tracking, menu control, customer insights, and powerful analytics — all in one place.
                        </p>
                    </div>

                    {/* Stats Preview */}
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Orders Today", value: "247", icon: "📦" },
                            { label: "Revenue", value: "₹3,482", icon: "💰" },
                            { label: "Active Users", value: "89", icon: "👥" },
                            { label: "Menu Items", value: "64", icon: "☕" },
                        ].map((stat, i) => (
                            <div
                                key={i}
                                className="p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-amber-500/30 transition-all duration-300"
                            >
                                <div className="text-lg mb-1">{stat.icon}</div>
                                <div className="text-xl font-bold text-white">{stat.value}</div>
                                <div className="text-xs text-amber-200/40">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="relative z-10 text-xs text-amber-200/30">
                    © 2026 Coffee Pickup Admin. All rights reserved.
                </div>
            </div>

            {/* Right Panel — Login Form */}
            <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-[#FDFBF7]">
                <div className="w-full max-w-[400px] space-y-8">
                    {/* Mobile Brand */}
                    <div className="lg:hidden flex items-center gap-3 mb-4">
                        <div className="p-2 bg-amber-50 rounded-xl border border-amber-100">
                            <Coffee className="w-5 h-5 text-amber-600" />
                        </div>
                        <span className="font-bold text-lg text-gray-900">Coffee Admin</span>
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Welcome back</h1>
                        <p className="text-gray-500 mt-1.5">Sign in to your admin account to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Email address</label>
                            <div className="relative group">
                                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-amber-600 transition-colors" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@coffeeshop.com"
                                    className="w-full h-12 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-medium text-gray-700">Password</label>
                                <a href="#" className="text-xs text-amber-600 hover:text-amber-700 font-medium transition-colors">
                                    Forgot password?
                                </a>
                            </div>
                            <div className="relative group">
                                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-amber-600 transition-colors" />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full h-12 pl-10 pr-12 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="remember"
                                className="h-4 w-4 rounded border-gray-300 text-amber-600 focus:ring-amber-500 accent-amber-600"
                            />
                            <label htmlFor="remember" className="text-sm text-gray-600">
                                Keep me signed in
                            </label>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white font-semibold rounded-xl shadow-lg shadow-amber-500/25 transition-all duration-200 hover:shadow-amber-500/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign in to Dashboard"
                            )}
                        </button>
                    </form>

                    <div className="text-center text-xs text-gray-400 pt-4">
                        Protected Admin Area • Secure Connection
                    </div>
                </div>
            </div>
        </div>
    );
}
