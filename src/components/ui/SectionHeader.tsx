import { cn } from "@/utils/cn";
/**
 * SectionHeader — Consistent section heading used across all pages.
 * Features optional colored tag and animated underline accent.
 *
 * @param tag - Small uppercase label (e.g., "THE REALITY")
 * @param title - Main heading text
 * @param subtitle - Optional secondary text
 * @param center - Whether to center-align (default: true)
 * @param light - Whether to use light text colors (for dark backgrounds)
 */
interface SectionHeaderProps {
    tag?: string;
    title: string;
    subtitle?: string;
    center?: boolean;
    light?: boolean;
    className?: string;
}

export const SectionHeader = ({ tag, title, subtitle, center = true, light = false, className }: SectionHeaderProps) => {
    return (
        <div className={cn(`mb-12 ${center ? "text-center max-w-2xl mx-auto" : ""}`, className)}>
            {tag && (
                <span className="tag tag-blue mb-4">{tag}</span>
            )}

            <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${light ? "text-white" : "text-gray-900"}`}>
                {title}
            </h2>

            {/* Decorative accent line */}
            {center && (
                <div className="flex justify-center mb-4">
                    <div className="w-12 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
                </div>
            )}

            {subtitle && (
                <p className={`text-[15px] leading-relaxed ${light ? "text-white/60" : "text-gray-500"}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
};

export default SectionHeader;
