"use client";

import { db } from "@/lib/firebase";
import { cn } from "@/lib/utils";
import {
    collection,
    doc,
    onSnapshot,
    orderBy,
    query,
    Timestamp,
    updateDoc,
} from "firebase/firestore";
import {
    AlertCircle,
    ArrowUpDown,
    Bell,
    CheckCircle2,
    ChefHat,
    Clock,
    Eye,
    Loader2,
    Search,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

type OrderStatus = "PLACED" | "PREPARING" | "READY" | "COMPLETED";

interface OrderItem {
    name?: string;
    productName?: string;
    quantity?: number;
    qty?: number;
}

interface FirestoreOrder {
    id: string;
    customerName?: string;
    customer?: string;
    customerPhone?: string;
    phone?: string;
    customerEmail?: string;
    items?: OrderItem[];
    totalAmount?: number;
    total?: number;
    status?: string;
    orderStatus?: string;
    createdAt?: Timestamp | { seconds: number; nanoseconds: number } | string;
    updatedAt?: Timestamp | { seconds: number; nanoseconds: number } | string;
}

interface Order {
    id: string;
    customer: string;
    items: string;
    total: string;
    status: OrderStatus;
    time: string;
    avatar: string;
    phone: string;
    email: string;
}

const statusConfig: Record<OrderStatus, { label: string; color: string; bg: string; icon: React.ElementType }> = {
    PLACED: { label: "Placed", color: "text-blue-700", bg: "bg-blue-50 border-blue-100", icon: Clock },
    PREPARING: { label: "Preparing", color: "text-amber-700", bg: "bg-amber-50 border-amber-100", icon: ChefHat },
    READY: { label: "Ready", color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-100", icon: Bell },
    COMPLETED: { label: "Completed", color: "text-gray-600", bg: "bg-gray-50 border-gray-200", icon: CheckCircle2 },
};

const tabs: { label: string; value: OrderStatus | "ALL" }[] = [
    { label: "All Orders", value: "ALL" },
    { label: "Placed", value: "PLACED" },
    { label: "Preparing", value: "PREPARING" },
    { label: "Ready", value: "READY" },
    { label: "Completed", value: "COMPLETED" },
];

function normalizeStatus(status?: string): OrderStatus {
    if (!status) return "PLACED";
    const upper = status.toUpperCase().trim();
    if (upper === "PLACED" || upper === "PENDING" || upper === "NEW") return "PLACED";
    if (upper === "PREPARING" || upper === "IN_PROGRESS" || upper === "PROCESSING") return "PREPARING";
    if (upper === "READY" || upper === "READY_FOR_PICKUP") return "READY";
    if (upper === "COMPLETED" || upper === "DELIVERED" || upper === "DONE") return "COMPLETED";
    return "PLACED";
}

function formatTimeAgo(timestamp?: Timestamp | { seconds: number; nanoseconds: number } | string): string {
    if (!timestamp) return "—";
    let date: Date;
    if (timestamp instanceof Timestamp) {
        date = timestamp.toDate();
    } else if (typeof timestamp === "object" && "seconds" in timestamp) {
        date = new Date(timestamp.seconds * 1000);
    } else if (typeof timestamp === "string") {
        date = new Date(timestamp);
    } else {
        return "—";
    }
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMin = Math.floor(diffMs / 60000);
    if (diffMin < 1) return "Just now";
    if (diffMin < 60) return `${diffMin} min ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    return `${diffDays}d ago`;
}

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

function formatItemsSummary(items?: OrderItem[]): string {
    if (!items || items.length === 0) return "No items";
    return items
        .map((item) => {
            const qty = item.quantity || item.qty || 1;
            const name = item.name || item.productName || "Item";
            return `${qty}x ${name}`;
        })
        .join(", ");
}

function transformOrder(firestoreOrder: FirestoreOrder): Order {
    const customer = firestoreOrder.customerName || firestoreOrder.customer || "Unknown";
    const phone = firestoreOrder.customerPhone || firestoreOrder.phone || "";
    const email = firestoreOrder.customerEmail || "";
    const totalAmount = firestoreOrder.totalAmount ?? firestoreOrder.total ?? 0;
    const status = normalizeStatus(firestoreOrder.status || firestoreOrder.orderStatus);
    const time = formatTimeAgo(firestoreOrder.createdAt);
    const items = formatItemsSummary(firestoreOrder.items);
    const avatar = getInitials(customer);

    return {
        id: firestoreOrder.id,
        customer,
        items,
        total: `₹${Number(totalAmount).toFixed(2)}`,
        status,
        time,
        avatar,
        phone,
        email,
    };
}

export default function OrdersPage() {
    const [activeTab, setActiveTab] = useState<OrderStatus | "ALL">("ALL");
    const [search, setSearch] = useState("");
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

    // Real-time Firestore listener
    useEffect(() => {
        setLoading(true);
        setError(null);

        let q;
        try {
            q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
        } catch {
            // If orderBy fails (no index), fall back to unordered
            q = collection(db, "orders");
        }

        const unsubscribe = onSnapshot(
            q,
            (snapshot) => {
                const fetchedOrders: Order[] = snapshot.docs.map((docSnap) => {
                    const data = docSnap.data() as Omit<FirestoreOrder, "id">;
                    return transformOrder({ id: docSnap.id, ...data });
                });
                setOrders(fetchedOrders);
                setLoading(false);
            },
            (err) => {
                console.error("Firestore orders listener error:", err);
                setError("Failed to load orders. Please check your connection.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    // Auto-dismiss toast
    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const filteredOrders = orders.filter((order) => {
        const matchesTab = activeTab === "ALL" || order.status === activeTab;
        const matchesSearch =
            order.customer.toLowerCase().includes(search.toLowerCase()) ||
            order.id.toLowerCase().includes(search.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const getNextStatus = (current: OrderStatus): OrderStatus | null => {
        const flow: Record<OrderStatus, OrderStatus | null> = {
            PLACED: "PREPARING",
            PREPARING: "READY",
            READY: "COMPLETED",
            COMPLETED: null,
        };
        return flow[current];
    };

    const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
        setUpdatingId(orderId);
        try {
            const orderRef = doc(db, "orders", orderId);
            await updateDoc(orderRef, {
                status: newStatus,
                orderStatus: newStatus,
                updatedAt: new Date(),
            });
            setToast({ message: `Order updated to ${statusConfig[newStatus].label}`, type: "success" });
        } catch (err) {
            console.error("Failed to update order status:", err);
            setToast({ message: "Failed to update order status. Please try again.", type: "error" });
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-6 p-6">
            {/* Toast Notification */}
            {toast && (
                <div
                    className={cn(
                        "fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all animate-in slide-in-from-top-2 duration-300",
                        toast.type === "success"
                            ? "bg-emerald-600 text-white"
                            : "bg-red-600 text-white"
                    )}
                >
                    {toast.type === "success" ? (
                        <CheckCircle2 className="h-4 w-4" />
                    ) : (
                        <AlertCircle className="h-4 w-4" />
                    )}
                    {toast.message}
                </div>
            )}

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Orders</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Manage and track all customer orders</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-amber-50 rounded-xl border border-amber-100">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                        <span className="text-xs font-semibold text-amber-700">
                            {orders.filter((o) => o.status !== "COMPLETED").length} Active
                        </span>
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by customer or order ID..."
                        className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
                    />
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1 w-fit">
                {tabs.map((tab) => (
                    <button
                        key={tab.value}
                        onClick={() => setActiveTab(tab.value)}
                        className={cn(
                            "px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200",
                            activeTab === tab.value
                                ? "bg-white text-gray-900 shadow-sm"
                                : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        {tab.label}
                        {tab.value !== "ALL" && (
                            <span className="ml-1.5 text-xs opacity-60">
                                ({orders.filter((o) => o.status === tab.value).length})
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Loading State */}
            {loading && (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                    <Loader2 className="h-8 w-8 animate-spin mb-3 text-amber-500" />
                    <p className="text-sm font-medium">Loading orders...</p>
                </div>
            )}

            {/* Error State */}
            {error && !loading && (
                <div className="flex flex-col items-center justify-center py-16 text-red-500">
                    <AlertCircle className="h-10 w-10 mb-3 opacity-60" />
                    <p className="font-medium">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-3 text-sm font-medium px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Orders Table */}
            {!loading && !error && (
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">
                                        <div className="flex items-center gap-1 cursor-pointer hover:text-gray-700">
                                            Order <ArrowUpDown className="h-3 w-3" />
                                        </div>
                                    </th>
                                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">Customer</th>
                                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5 hidden md:table-cell">Items</th>
                                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">Total</th>
                                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">Status</th>
                                    <th className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5 hidden sm:table-cell">Time</th>
                                    <th className="text-right text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3.5">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map((order) => {
                                    const config = statusConfig[order.status];
                                    const nextStatus = getNextStatus(order.status);
                                    const isUpdating = updatingId === order.id;
                                    return (
                                        <tr
                                            key={order.id}
                                            className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group"
                                        >
                                            <td className="px-5 py-4">
                                                <span className="text-sm font-mono font-medium text-gray-900">{order.id.length > 10 ? order.id.slice(-8) : order.id}</span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center text-xs font-bold text-amber-700 border border-amber-100 shrink-0">
                                                        {order.avatar}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-medium text-gray-900 truncate">{order.customer}</p>
                                                        <p className="text-xs text-gray-400">{order.phone}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-5 py-4 hidden md:table-cell">
                                                <p className="text-sm text-gray-600 truncate max-w-[200px]">{order.items}</p>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className="text-sm font-semibold text-gray-900">{order.total}</span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border", config.bg, config.color)}>
                                                    <config.icon className="h-3 w-3" />
                                                    {config.label}
                                                </span>
                                            </td>
                                            <td className="px-5 py-4 hidden sm:table-cell">
                                                <span className="text-xs text-gray-500">{order.time}</span>
                                            </td>
                                            <td className="px-5 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    {nextStatus && (
                                                        <button
                                                            onClick={() => handleUpdateStatus(order.id, nextStatus)}
                                                            disabled={isUpdating}
                                                            className={cn(
                                                                "text-xs font-medium px-3 py-1.5 rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors inline-flex items-center gap-1.5",
                                                                isUpdating && "opacity-60 cursor-not-allowed"
                                                            )}
                                                        >
                                                            {isUpdating ? (
                                                                <Loader2 className="h-3 w-3 animate-spin" />
                                                            ) : null}
                                                            → {statusConfig[nextStatus].label}
                                                        </button>
                                                    )}
                                                    <Link
                                                        href={`/orders/${order.id}`}
                                                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
                                                    >
                                                        <Eye className="h-4 w-4 text-gray-400" />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {filteredOrders.length === 0 && !loading && (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                            <Search className="h-10 w-10 mb-3 opacity-40" />
                            <p className="font-medium">No orders found</p>
                            <p className="text-sm">Try adjusting your filters or search term</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
