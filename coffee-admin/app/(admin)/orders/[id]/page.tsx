"use client";

import { db } from "@/lib/firebase";
import { cn } from "@/lib/utils";
import { doc, onSnapshot, Timestamp, updateDoc } from "firebase/firestore";
import {
    AlertCircle,
    ArrowLeft,
    Bell,
    CheckCircle2,
    ChefHat,
    Clock,
    Coffee,
    Loader2,
    MapPin,
    Phone,
    XCircle,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type OrderStatus = "PLACED" | "PREPARING" | "READY" | "COMPLETED";

interface OrderItem {
    name?: string;
    productName?: string;
    quantity?: number;
    qty?: number;
    price?: number;
    customization?: string | null;
    notes?: string | null;
}

interface OrderData {
    id: string;
    customer: {
        name: string;
        email: string;
        phone: string;
        avatar: string;
    };
    status: OrderStatus;
    placedAt: string;
    items: { name: string; qty: number; price: number; customization: string | null }[];
    subtotal: number;
    tax: number;
    total: number;
    pickupTime: string;
}

const statusSteps = [
    { key: "PLACED" as const, label: "Order Placed", icon: Clock },
    { key: "PREPARING" as const, label: "Preparing", icon: ChefHat },
    { key: "READY" as const, label: "Ready for Pickup", icon: Bell },
    { key: "COMPLETED" as const, label: "Completed", icon: CheckCircle2 },
];

const statusConfig: Record<OrderStatus, { label: string; color: string; bg: string; borderColor: string }> = {
    PLACED: { label: "Placed", color: "text-blue-700", bg: "bg-blue-50", borderColor: "border-blue-100" },
    PREPARING: { label: "Preparing", color: "text-amber-700", bg: "bg-amber-50", borderColor: "border-amber-100" },
    READY: { label: "Ready", color: "text-emerald-700", bg: "bg-emerald-50", borderColor: "border-emerald-100" },
    COMPLETED: { label: "Completed", color: "text-gray-600", bg: "bg-gray-50", borderColor: "border-gray-200" },
};

function normalizeStatus(status?: string): OrderStatus {
    if (!status) return "PLACED";
    const upper = status.toUpperCase().trim();
    if (upper === "PLACED" || upper === "PENDING" || upper === "NEW") return "PLACED";
    if (upper === "PREPARING" || upper === "IN_PROGRESS" || upper === "PROCESSING") return "PREPARING";
    if (upper === "READY" || upper === "READY_FOR_PICKUP") return "READY";
    if (upper === "COMPLETED" || upper === "DELIVERED" || upper === "DONE") return "COMPLETED";
    return "PLACED";
}

function formatTimestamp(timestamp?: Timestamp | { seconds: number; nanoseconds: number } | string): string {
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
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
}

function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

function getNextStatus(current: OrderStatus): OrderStatus | null {
    const flow: Record<OrderStatus, OrderStatus | null> = {
        PLACED: "PREPARING",
        PREPARING: "READY",
        READY: "COMPLETED",
        COMPLETED: null,
    };
    return flow[current];
}

function getPreviousStatus(current: OrderStatus): OrderStatus | null {
    const flow: Record<OrderStatus, OrderStatus | null> = {
        PLACED: null,
        PREPARING: "PLACED",
        READY: "PREPARING",
        COMPLETED: "READY",
    };
    return flow[current];
}

export default function OrderDetailPage() {
    const params = useParams();
    const orderId = params?.id as string;

    const [order, setOrder] = useState<OrderData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [updating, setUpdating] = useState(false);
    const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
    const [stepTimes, setStepTimes] = useState<Record<string, string>>({});

    // Real-time Firestore listener for this order
    useEffect(() => {
        if (!orderId) return;

        setLoading(true);
        setError(null);

        const orderRef = doc(db, "orders", orderId);
        const unsubscribe = onSnapshot(
            orderRef,
            (docSnap) => {
                if (!docSnap.exists()) {
                    setError("Order not found");
                    setLoading(false);
                    return;
                }

                const data = docSnap.data();
                const customerName = data.customerName || data.customer || "Unknown";
                const items = (data.items || []).map((item: OrderItem) => ({
                    name: item.name || item.productName || "Item",
                    qty: item.quantity || item.qty || 1,
                    price: item.price || 0,
                    customization: item.customization || item.notes || null,
                }));

                const subtotal = items.reduce(
                    (sum: number, item: { qty: number; price: number }) => sum + item.qty * item.price,
                    0
                );
                const tax = subtotal * 0.08; // 8% tax
                const totalAmount = data.totalAmount ?? data.total ?? subtotal + tax;

                const orderData: OrderData = {
                    id: docSnap.id,
                    customer: {
                        name: customerName,
                        email: data.customerEmail || data.email || "",
                        phone: data.customerPhone || data.phone || "",
                        avatar: getInitials(customerName),
                    },
                    status: normalizeStatus(data.status || data.orderStatus),
                    placedAt: formatTimestamp(data.createdAt),
                    items,
                    subtotal,
                    tax,
                    total: Number(totalAmount),
                    pickupTime: data.pickupTime || data.estimatedTime || "15 minutes",
                };

                // Build step times from order data
                const times: Record<string, string> = {};
                if (data.createdAt) times["PLACED"] = formatTimestamp(data.createdAt);
                if (data.preparingAt) times["PREPARING"] = formatTimestamp(data.preparingAt);
                if (data.readyAt) times["READY"] = formatTimestamp(data.readyAt);
                if (data.completedAt) times["COMPLETED"] = formatTimestamp(data.completedAt);
                setStepTimes(times);

                setOrder(orderData);
                setLoading(false);
            },
            (err) => {
                console.error("Firestore order listener error:", err);
                setError("Failed to load order details.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [orderId]);

    // Auto-dismiss toast
    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const handleUpdateStatus = async (newStatus: OrderStatus) => {
        if (!orderId || updating) return;
        setUpdating(true);

        try {
            const orderRef = doc(db, "orders", orderId);
            const updateData: Record<string, unknown> = {
                status: newStatus,
                orderStatus: newStatus,
                updatedAt: new Date(),
            };

            // Track timestamps for each status transition
            const timestampField: Record<OrderStatus, string> = {
                PLACED: "createdAt",
                PREPARING: "preparingAt",
                READY: "readyAt",
                COMPLETED: "completedAt",
            };
            updateData[timestampField[newStatus]] = new Date();

            await updateDoc(orderRef, updateData);
            setToast({
                message: `Order status updated to ${statusConfig[newStatus].label}`,
                type: "success",
            });
        } catch (err) {
            console.error("Failed to update order status:", err);
            setToast({ message: "Failed to update status. Please try again.", type: "error" });
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <Loader2 className="h-8 w-8 animate-spin mb-3 text-amber-500" />
                <p className="text-sm font-medium">Loading order details...</p>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                <AlertCircle className="h-10 w-10 mb-3 text-red-400" />
                <p className="font-medium text-red-500">{error || "Order not found"}</p>
                <Link
                    href="/orders"
                    className="mt-4 text-sm font-medium px-4 py-2 rounded-xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                >
                    ← Back to Orders
                </Link>
            </div>
        );
    }

    const currentIndex = statusSteps.findIndex((s) => s.key === order.status);
    const nextStatus = getNextStatus(order.status);
    const previousStatus = getPreviousStatus(order.status);
    const config = statusConfig[order.status];

    return (
        <div className="space-y-6 p-6 max-w-4xl">
            {/* Toast Notification */}
            {toast && (
                <div
                    className={cn(
                        "fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all",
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

            {/* Back */}
            <Link href="/orders" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeft className="h-4 w-4" />
                Back to Orders
            </Link>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold text-gray-900 font-mono">
                            #{order.id.length > 10 ? order.id.slice(-8) : order.id}
                        </h1>
                        <span className={cn(
                            "text-xs font-medium px-2.5 py-1 rounded-full border",
                            config.bg, config.borderColor, config.color
                        )}>
                            {config.label}
                        </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{order.placedAt}</p>
                </div>
                <div className="flex gap-2">
                    {/* Revert Button */}
                    {previousStatus && (
                        <button
                            onClick={() => handleUpdateStatus(previousStatus)}
                            disabled={updating}
                            className={cn(
                                "px-4 py-2 text-sm font-medium rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors shadow-sm inline-flex items-center gap-2",
                                updating && "opacity-60 cursor-not-allowed"
                            )}
                        >
                            {updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                            Revert to {statusConfig[previousStatus].label}
                        </button>
                    )}

                    {/* Advance Button */}
                    {nextStatus && (
                        <button
                            onClick={() => handleUpdateStatus(nextStatus)}
                            disabled={updating}
                            className={cn(
                                "px-4 py-2 text-sm font-medium rounded-xl bg-amber-600 text-white hover:bg-amber-700 transition-colors shadow-sm inline-flex items-center gap-2",
                                updating && "opacity-60 cursor-not-allowed"
                            )}
                        >
                            {updating ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                            Mark as {statusConfig[nextStatus].label}
                        </button>
                    )}

                    {order.status === "COMPLETED" && (
                        <span className="px-4 py-2 text-sm font-medium rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 inline-flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4" />
                            Order Complete
                        </span>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Details */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Status Timeline */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <h2 className="text-sm font-semibold text-gray-900 mb-6">Order Progress</h2>
                        <div className="flex items-center justify-between relative">
                            <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-100" />
                            <div
                                className="absolute top-4 left-0 h-0.5 bg-amber-500 transition-all duration-500"
                                style={{ width: `${(currentIndex / (statusSteps.length - 1)) * 100}%` }}
                            />
                            {statusSteps.map((step, i) => (
                                <div key={step.key} className="relative flex flex-col items-center z-10">
                                    <div className={cn(
                                        "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                                        i <= currentIndex
                                            ? "bg-amber-500 border-amber-500 text-white"
                                            : "bg-white border-gray-200 text-gray-400"
                                    )}>
                                        <step.icon className="h-4 w-4" />
                                    </div>
                                    <span className={cn("text-xs mt-2 font-medium", i <= currentIndex ? "text-gray-900" : "text-gray-400")}>
                                        {step.label}
                                    </span>
                                    {stepTimes[step.key] && (
                                        <span className="text-xs text-gray-400 mt-0.5">
                                            {stepTimes[step.key]}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Status Actions */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <h2 className="text-sm font-semibold text-gray-900 mb-4">Quick Actions</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {statusSteps.map((step) => {
                                const isActive = step.key === order.status;
                                const isPast = statusSteps.findIndex((s) => s.key === step.key) < currentIndex;
                                const stepConfig = statusConfig[step.key];
                                return (
                                    <button
                                        key={step.key}
                                        onClick={() => {
                                            if (!isActive) handleUpdateStatus(step.key);
                                        }}
                                        disabled={isActive || updating}
                                        className={cn(
                                            "flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all",
                                            isActive
                                                ? "border-amber-500 bg-amber-50 shadow-sm"
                                                : isPast
                                                    ? "border-gray-100 bg-gray-50 hover:border-gray-200 cursor-pointer"
                                                    : "border-gray-100 bg-white hover:border-amber-200 hover:bg-amber-50/30 cursor-pointer",
                                            (isActive || updating) && "cursor-not-allowed"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-10 h-10 rounded-full flex items-center justify-center",
                                            isActive
                                                ? "bg-amber-500 text-white"
                                                : isPast
                                                    ? "bg-gray-200 text-gray-500"
                                                    : "bg-gray-100 text-gray-400"
                                        )}>
                                            <step.icon className="h-5 w-5" />
                                        </div>
                                        <span className={cn(
                                            "text-xs font-medium",
                                            isActive ? "text-amber-700" : stepConfig.color
                                        )}>
                                            {step.label}
                                        </span>
                                        {isActive && (
                                            <span className="text-[10px] font-semibold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">
                                                CURRENT
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Items */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <h2 className="text-sm font-semibold text-gray-900 mb-4">Order Items</h2>
                        <div className="space-y-3">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center border border-amber-100">
                                            <Coffee className="h-5 w-5 text-amber-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">{item.qty}x {item.name}</p>
                                            {item.customization && (
                                                <p className="text-xs text-gray-500">Note: {item.customization}</p>
                                            )}
                                        </div>
                                    </div>
                                    <span className="text-sm font-semibold text-gray-900">
                                        ₹{(item.qty * item.price).toFixed(2)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Totals */}
                        <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Subtotal</span>
                                <span>₹{order.subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500">
                                <span>Tax</span>
                                <span>₹{order.tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-100">
                                <span>Total</span>
                                <span>₹{order.total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Customer Info */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <h2 className="text-sm font-semibold text-gray-900 mb-4">Customer</h2>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center text-sm font-bold text-amber-700 border border-amber-100">
                                {order.customer.avatar}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-900">{order.customer.name}</p>
                                {order.customer.email && (
                                    <p className="text-xs text-gray-500">{order.customer.email}</p>
                                )}
                            </div>
                        </div>
                        <div className="space-y-2">
                            {order.customer.phone && (
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Phone className="h-4 w-4 text-gray-400" />
                                    {order.customer.phone}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Pickup Info */}
                    <div className="bg-white rounded-2xl border border-gray-100 p-6">
                        <h2 className="text-sm font-semibold text-gray-900 mb-4">Pickup Details</h2>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Clock className="h-4 w-4 text-gray-400" />
                                Est. {order.pickupTime}
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="h-4 w-4 text-gray-400" />
                                In-store Pickup
                            </div>
                        </div>
                    </div>

                    {/* Status Card */}
                    <div className={cn("rounded-2xl border p-6", config.bg, config.borderColor)}>
                        <h2 className={cn("text-sm font-semibold mb-2", config.color)}>Current Status</h2>
                        <p className={cn("text-2xl font-bold", config.color)}>{config.label}</p>
                        {nextStatus && (
                            <button
                                onClick={() => handleUpdateStatus(nextStatus)}
                                disabled={updating}
                                className={cn(
                                    "mt-4 w-full py-2.5 rounded-xl bg-amber-600 text-white text-sm font-medium hover:bg-amber-700 transition-colors inline-flex items-center justify-center gap-2",
                                    updating && "opacity-60 cursor-not-allowed"
                                )}
                            >
                                {updating ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                ) : (
                                    <CheckCircle2 className="h-4 w-4" />
                                )}
                                Advance to {statusConfig[nextStatus].label}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
