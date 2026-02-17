"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    BarChartIcon, BanknoteIcon, BuildingIcon, UsersIcon, ClipboardIcon, CogIcon, AcademicCapIcon,
} from "@/components/ui/icons";

/**
 * AdminLayout — Sidebar + content area for admin dashboard pages.
 * Shows navigation sidebar with icons matching the Campaign Admin Dashboard mockup.
 */

import type { ReactNode } from "react";

const adminNavItems: { label: string; href: string; icon: ReactNode }[] = [
    { label: "Dashboard", href: "/admin", icon: <BarChartIcon className="w-5 h-5" /> },
    { label: "Donations", href: "/admin/donations", icon: <BanknoteIcon className="w-5 h-5" /> },
    { label: "Community Projects", href: "/admin/projects", icon: <BuildingIcon className="w-5 h-5" /> },
    { label: "Donors", href: "/admin/donors", icon: <UsersIcon className="w-5 h-5" /> },
    { label: "Impact Reports", href: "/admin/reports", icon: <ClipboardIcon className="w-5 h-5" /> },
    { label: "Settings", href: "/admin/settings", icon: <CogIcon className="w-5 h-5" /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <aside className="admin-sidebar flex flex-col justify-between py-6">
                {/* Logo */}
                <div>
                    <Link href="/admin" className="flex items-center gap-2 px-6 mb-8 no-underline">
                        <span className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                            <AcademicCapIcon className="w-4 h-4" />
                        </span>
                        <span className="font-bold text-gray-900">OneFuture.</span>
                    </Link>

                    {/* Nav Items */}
                    <nav className="px-4 space-y-1">
                        {adminNavItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`admin-nav-item no-underline ${pathname === item.href ? "active" : ""}`}
                            >
                                <span className="text-gray-500">{item.icon}</span>
                                <span className="text-sm">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* User */}
                <div className="px-6 flex items-center gap-3">
                    <div className="avatar bg-primary text-white">ER</div>
                    <div>
                        <p className="text-sm font-medium text-gray-900">Elena R.</p>
                        <p className="text-xs text-gray-400">Admin</p>
                    </div>
                    <button className="ml-auto text-gray-400 hover:text-gray-600">→</button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                {children}
            </main>
        </div>
    );
}
