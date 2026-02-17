import type { ReactNode } from "react";

/**
 * HeroBadge — Glassmorphic pill badge used in cinematic hero sections.
 * Renders the frosted-glass pill with icon + text used on homepage and our-story heroes.
 *
 * @param icon - SVG icon ReactNode
 * @param children - Badge text content
 * @param className - Additional classes (e.g., animation)
 */
interface HeroBadgeProps {
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
}

export default function HeroBadge({ icon, children, className = "" }: HeroBadgeProps) {
    return (
        <span
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-xs font-semibold uppercase tracking-wider text-white/90 mb-6 ${className}`}
        >
            {icon}
            {children}
        </span>
    );
}
