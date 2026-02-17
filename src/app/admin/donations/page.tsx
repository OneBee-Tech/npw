"use client";

import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";

/**
 * Admin Donations Management — Transaction table with detail panel.
 * Route: /admin/donations
 *
 * DYNAMIC CONTENT: Replace mockTransactions with donationService.getAll()
 */

const mockTransactions = [
    { id: "ORD-7739-XYZ", date: "Oct 24, 2023", time: "10:42 AM", name: "Jane Doe", email: "jane.doe@example.com", amount: "$50.00", status: "Paid" },
    { id: "ORD-7738-ABC", date: "Oct 23, 2023", time: "04:15 PM", name: "Michael Smith", email: "m.smith@company.net", amount: "$250.00", status: "Paid" },
    { id: "ORD-7737-DEF", date: "Oct 23, 2023", time: "02:30 PM", name: "Robert King", email: "rking88@gmail.com", amount: "$15.00", status: "Paid" },
    { id: "ORD-7736-GHI", date: "Oct 22, 2023", time: "11:05 AM", name: "Sarah Lee", email: "sarah.lee@techcorp.io", amount: "$1,000.00", status: "Paid" },
    { id: "ORD-7735-JKL", date: "Oct 21, 2023", time: "09:12 AM", name: "George T.", email: "g.thompson@protonmail.com", amount: "$75.00", status: "Paid" },
];

export default function AdminDonationsPage() {
    const [selectedTx, setSelectedTx] = useState<typeof mockTransactions[0] | null>(null);

    return (
        <AdminLayout>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold">Donation Management</h1>
                <p className="text-sm text-gray-500">Overview of all incoming contributions and payment statuses.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="card p-6">
                    <p className="text-xs text-gray-400 uppercase font-semibold mb-1">Total Received (30D)</p>
                    <p className="text-3xl font-bold">$45,230.50</p>
                    <p className="text-xs text-emerald-500 mt-1">↗ +12.5% vs last period</p>
                </div>
                <div className="card p-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg">$</div>
                        <div>
                            <p className="text-xs text-gray-400 uppercase font-semibold">Avg. Gift Size</p>
                            <p className="text-3xl font-bold">$125.00</p>
                            <p className="text-xs text-gray-400 mt-1">Based on 362 donations</p>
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
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg></span>
                            <input
                                type="text"
                                placeholder="Search by name, email, or ID..."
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
                                {mockTransactions.map((tx) => (
                                    <tr
                                        key={tx.id}
                                        className={`cursor-pointer ${selectedTx?.id === tx.id ? "bg-blue-50" : ""}`}
                                        onClick={() => setSelectedTx(tx)}
                                    >
                                        <td className="pl-4">
                                            <input type="checkbox" className="w-4 h-4" checked={selectedTx?.id === tx.id} readOnly />
                                        </td>
                                        <td>
                                            <p className="text-sm font-medium">{tx.date}</p>
                                            <p className="text-xs text-gray-400">{tx.time}</p>
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar bg-primary text-white text-xs">
                                                    {tx.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium flex items-center gap-1">
                                                        {tx.name}
                                                        {tx.amount === "$1,000.00" && <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" /></svg>}
                                                    </p>
                                                    <p className="text-xs text-gray-400">{tx.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <p className="font-semibold">{tx.amount}</p>
                                            <p className="text-xs text-gray-400">USD</p>
                                        </td>
                                        <td>
                                            <span className="badge badge-green">{tx.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="p-4 border-t border-gray-100 text-sm text-gray-400">
                            Showing 1 to 5 of 1,248 results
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
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <p className="text-xs text-gray-400">ID: #{selectedTx.id}</p>
                                    <p className="text-3xl font-bold">{selectedTx.amount} <span className="text-sm font-normal text-gray-400">USD</span></p>
                                </div>
                                <span className="badge badge-green text-sm">{selectedTx.status}</span>
                            </div>

                            {/* Fee Breakdown */}
                            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2 text-sm">
                                <div className="flex justify-between"><span className="text-gray-500">Gross Amount</span><span className="font-medium">{selectedTx.amount}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Processing Fee (2.9% + 30¢)</span><span className="text-red-500">-$1.75</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Platform Fee (1%)</span><span className="text-red-500">-$0.50</span></div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-semibold">
                                    <span>Net to Organization</span>
                                    <span className="text-emerald-600">$47.75</span>
                                </div>
                            </div>

                            {/* Donor Profile */}
                            <div className="mb-6">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Donor Profile</p>
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="avatar bg-primary text-white">
                                        {selectedTx.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{selectedTx.name}</p>
                                        <p className="text-xs text-gray-400">San Francisco, CA • joined Oct 2021</p>
                                    </div>
                                    <button className="text-primary text-xs font-semibold">View Profile</button>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                                        <p className="text-xs text-gray-400">Lifetime Giving</p>
                                        <p className="font-bold">$1,250</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                                        <p className="text-xs text-gray-400">Total Gifts</p>
                                        <p className="font-bold">25</p>
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="mb-6">
                                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Payment Method</p>
                                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" /></svg>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium">Visa ending in 4242</p>
                                        <p className="text-xs text-gray-400">Expires 12/25</p>
                                    </div>
                                    <span className="badge bg-gray-200 text-gray-600 text-xs">Primary</span>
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
                                            <p className="text-xs text-gray-400">{selectedTx.date} at {selectedTx.time}</p>
                                            <p className="text-xs text-gray-400">Stripe Charge ID: ch_3Nkk...</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="w-3 h-3 rounded-full bg-gray-300 mt-1 shrink-0" />
                                        <div>
                                            <p className="text-sm font-medium">Receipt Sent</p>
                                            <p className="text-xs text-gray-400">{selectedTx.date} at {selectedTx.time}</p>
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
