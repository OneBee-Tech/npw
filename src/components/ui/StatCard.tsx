import type { ReactNode } from "react";

/**
 * StatCard — Displays a key metric with value and label.
 * Features gradient accent border at top, subtle background mesh, and hover lift.
 *
 * @param icon - Optional SVG icon or ReactNode
 * @param value - The stat number/string
 * @param label - Description label
 * @param trend - Optional trend string (e.g., "+12%")
 */
interface StatCardProps {
    icon?: ReactNode;
    value: string;
    label: string;
    trend?: string;
    /** Accent color key — reserved for variant styling */
    color?: string;
    /** Whether the trend is positive — reserved for variant styling */
    trendPositive?: boolean;
}

export default function StatCard({ icon, value, label, trend }: StatCardProps) {
    return (
        <div className="card p-6 hover-lift group relative overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary via-primary/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-start justify-between mb-3">
                {icon && (
                    <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200/50 flex items-center justify-center text-gray-600 group-hover:text-primary group-hover:scale-110 transition-all duration-300">
                        {icon}
                    </span>
                )}
                {trend && (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        {trend}
                    </span>
                )}
            </div>

            <p className="stat-number text-2xl md:text-[1.75rem] mb-1 group-hover:text-primary transition-colors duration-300">
                {value}
            </p>
            <p className="text-sm text-gray-500">{label}</p>
        </div>
    );
}
