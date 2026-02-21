"use client";

import { useState, useEffect } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import { SearchIcon, BanknoteIcon, XMarkIcon, CreditCardIcon } from "@/components/ui/icons";
import { donationService } from "@/services/api";

/**
 * Admin Donations Management — Transaction table with detail panel.
 * Route: /admin/donations
 */

interface Donation {
    _id: string;
    amount: number;
    currency: string;
    frequency: string;
    tier: string;
    email: string;
    status: string;
    createdAt: string;
    stripeSessionId?: string;
    paymentMethod?: string;
}

export default function AdminDonationsPage() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [selectedTx, setSelectedTx] = useState<Donation | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        fetchDonations();
    }, []);

    const fetchDonations = async () => {
        try {
            setLoading(true);
            const response = await donationService.getAll();
            // API returns { success: true, data: [...] }
            if (response && Array.isArray(response)) {
                setDonations(response);
            } else if (response && (response as any).data) {
                setDonations((response as any).data);
            }
        } catch (err) {
            console.error("Error fetching donations:", err);
            setError("Failed to load donations. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // Calculate stats
    const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
    const avgAmount = donations.length > 0 ? totalAmount / donations.length : 0;

    // Filter donations by search query
    const filteredDonations = donations.filter(d =>
        d.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d._id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.tier.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return {
            date: date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
            time: date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
        };
    };

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <div className="w-12 h-12 mx-auto mb-4 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-gray-500">Loading donations...</p>
                    </div>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Donation Management</h1>
                <p className="text-sm text-gray-500">Overview of all incoming contributions and payment statuses.</p>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="card p-6">
                    <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Total Received</p>
                    <p className="text-3xl font-bold">${totalAmount.toFixed(2)}</p>
                    <p className="text-xs text-emerald-500 mt-1">From {donations.length} donations</p>
                </div>
                <div className="card p-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg font-bold">$</div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-semibold">Avg. Gift Size</p>
                            <p className="text-3xl font-bold">${avgAmount.toFixed(2)}</p>
                            <p className="text-xs text-gray-400 mt-1">Based on {donations.length} donations</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-6">
                {/* ── Table ─────────────────────── */}
                <div className="flex-1">
                    {/* Search */}
                    <div className="flex gap-3 mb-4">
                        <div className="flex-1 relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <SearchIcon className="w-4 h-4" />
                            </span>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by email, ID, or tier..."
                                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none text-sm"
                            />
                        </div>
                        <button className="btn btn-outline text-sm">Status ↓</button>
                    </div>

                    {/* Table */}
                    <div className="card overflow-hidden">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th className="pl-4"><input type="checkbox" className="w-4 h-4" /></th>
                                    <th>Date ↓</th>
                                    <th>Donor</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDonations.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-8 text-gray-500">
                                            {searchQuery ? "No donations match your search" : "No donations yet"}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredDonations.map((tx) => {
                                        const { date, time } = formatDate(tx.createdAt);
                                        const initials = tx.email.slice(0, 2).toUpperCase();

                                        return (
                                            <tr
                                                key={tx._id}
                                                className={`cursor-pointer ${selectedTx?._id === tx._id ? "bg-blue-50" : ""}`}
                                                onClick={() => setSelectedTx(tx)}
                                            >
                                                <td className="pl-4">
                                                    <input type="checkbox" className="w-4 h-4" checked={selectedTx?._id === tx._id} readOnly />
                                                </td>
                                                <td>
                                                    <p className="text-sm font-medium">{date}</p>
                                                    <p className="text-xs text-gray-400">{time}</p>
                                                </td>
                                                <td>
                                                    <div className="flex items-center gap-3">
                                                        <div className="avatar bg-primary text-white text-xs">
                                                            {initials}
                                                        </div>
                                                        <div>
                                                            <p className="text-sm font-medium flex items-center gap-1">
                                                                {tx.tier || "Donor"}
                                                                {tx.amount >= 100 && <BanknoteIcon className="w-3.5 h-3.5 text-blue-500" />}
                                                            </p>
                                                            <p className="text-xs text-gray-400">{tx.email}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <p className="font-semibold">${tx.amount.toFixed(2)}</p>
                                                    <p className="text-xs text-gray-400">{tx.currency?.toUpperCase() || "USD"}</p>
                                                </td>
                                                <td>
                                                    <span className={`badge ${tx.status === "completed" ? "badge-green" : "badge-gray"}`}>
                                                        {tx.status === "completed" ? "Paid" : tx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                        <div className="p-4 border-t border-gray-100 text-sm text-gray-400">
                            Showing 1 to {filteredDonations.length} of {donations.length} results
                        </div>
                    </div>
                </div>

                {/* ── Detail Panel ──────────────── */}
                {selectedTx && (
                    <div className="w-[380px] shrink-0">
                        <div className="card p-6 sticky top-8">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-lg">Transaction Details</h3>
                                <button onClick={() => setSelectedTx(null)} className="text-gray-400 hover:text-gray-600">
                                    <XMarkIcon className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <p className="text-xs text-gray-400">ID: #{selectedTx._id.slice(-8)}</p>
                                    <p className="text-3xl font-bold">${selectedTx.amount.toFixed(2)} <span className="text-sm font-normal text-gray-400">{selectedTx.currency?.toUpperCase() || "USD"}</span></p>
                                </div>
                                <span className="badge badge-green text-sm">{selectedTx.status === "completed" ? "Paid" : selectedTx.status}</span>
                            </div>

                            {/* Fee Breakdown */}
                            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 text-sm">
                                <div className="flex justify-between"><span className="text-gray-500">Gross Amount</span><span className="font-medium">${selectedTx.amount.toFixed(2)}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Processing Fee (2.9% + 30¢)</span><span className="text-red-500">-${((selectedTx.amount * 0.029) + 0.30).toFixed(2)}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Platform Fee (1%)</span><span className="text-red-500">-${(selectedTx.amount * 0.01).toFixed(2)}</span></div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-semibold">
                                    <span>Net to Organization</span>
                                    <span className="text-emerald-600">${(selectedTx.amount - (selectedTx.amount * 0.029) - 0.30 - (selectedTx.amount * 0.01)).toFixed(2)}</span>
                                </div>
                            </div>

                            {/* Donor Profile */}
                            <div className="mb-6">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Donor Profile</p>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="avatar bg-primary text-white">
                                        {selectedTx.email.slice(0, 2).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{selectedTx.email}</p>
                                        <p className="text-xs text-gray-400">{selectedTx.tier} • {selectedTx.frequency}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                                        <p className="text-xs text-gray-400">This Donation</p>
                                        <p className="font-bold">${selectedTx.amount.toFixed(2)}</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                                        <p className="text-xs text-gray-400">Frequency</p>
                                        <p className="font-bold">{selectedTx.frequency}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="mb-6">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Payment Method</p>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                    <CreditCardIcon className="w-5 h-5 text-blue-500" />
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">{selectedTx.paymentMethod || "Card"}</p>
                                        <p className="text-xs text-gray-400">Via Stripe</p>
                                    </div>
                                    <span className="badge bg-gray-200 text-gray-600 text-xs">Verified</span>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="mb-6">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Timeline</p>
                                <div className="space-y-4">
                                    <div className="flex gap-3">
                                        <div className="w-3 h-3 rounded-full bg-emerald-500 mt-1 shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium">Payment Successful</p>
                                            <p className="text-xs text-gray-400">{formatDate(selectedTx.createdAt).date} at {formatDate(selectedTx.createdAt).time}</p>
                                            {selectedTx.stripeSessionId && (
                                                <p className="text-xs text-gray-400">Session ID: {selectedTx.stripeSessionId.slice(-8)}</p>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="w-3 h-3 rounded-full bg-gray-300 mt-1 shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium">Receipt Sent</p>
                                            <p className="text-xs text-gray-400">{formatDate(selectedTx.createdAt).date} at {formatDate(selectedTx.createdAt).time}</p>
                                            <p className="text-xs text-gray-400">Sent to {selectedTx.email}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="grid grid-cols-2 gap-3">
                                <button className="btn btn-outline text-sm">Refund</button>
                                <button className="btn btn-primary text-sm">Resend Receipt</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
