import type { ReactNode } from "react";

/**
 * CinematicHero — Reusable full-viewport cinematic hero section.
 * Preserves documentary photography tone: layered background image with brightness/contrast filter,
 * cinematic gradient overlay, noise texture, vignette effect, and warm accent glow.
 *
 * @param backgroundImage - Unsplash or custom image URL
 * @param minHeight - Tailwind min-height class (default: "min-h-screen")
 * @param align - Flex alignment: "center" or "end" (default: "center")
 * @param brightness - CSS brightness value (default: 0.4)
 * @param children - Hero content (badges, headings, CTAs)
 * @param className - Additional classes for the content wrapper
 * @param showGlow - Whether to show the warm accent glow orb (default: false)
 * @param showScrollIndicator - Whether to show the scroll-down indicator (default: false)
 */
interface CinematicHeroProps {
    backgroundImage: string;
    minHeight?: string;
    align?: "center" | "end";
    brightness?: number;
    children: ReactNode;
    className?: string;
    showGlow?: boolean;
    showScrollIndicator?: boolean;
}

export default function CinematicHero({
    backgroundImage,
    minHeight = "min-h-screen",
    align = "center",
    brightness = 0.4,
    children,
    className = "",
    showGlow = false,
    showScrollIndicator = false,
}: CinematicHeroProps) {
    const alignClass = align === "center"
        ? "items-center justify-center"
        : "items-end";

    return (
        <section className={`relative ${minHeight} flex ${alignClass} vignette`}>
            {/*
              Dedicated clip wrapper — this non-flex block container is the one that
              does the clipping. Applying overflow-hidden directly on the flex <section>
              is unreliable in Safari/Chrome when children use CSS transform, because
              flex formatting contexts don't always establish a new clip boundary for
              transformed descendants. A plain block wrapper with overflow-hidden is
              the spec-correct way to clip scaled children.
            */}
            <div className="absolute inset-0 overflow-hidden">
                {/* Background image — scale-105 is safe here because the parent clips it */}
                <div
                    className="absolute inset-0 bg-cover bg-center scale-105"
                    style={{
                        backgroundImage: `url('${backgroundImage}')`,
                        filter: `brightness(${brightness}) contrast(1.15) saturate(1.1)`,
                    }}
                />
            </div>
            {/* Cinematic gradient overlay */}
            <div className="absolute inset-0 overlay-cinematic" />
            {/* Subtle noise texture */}
            <div className="absolute inset-0 noise-overlay" />
            {/* Optional warm accent glow */}
            {showGlow && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-3xl" />
            )}

            <div className={`relative z-10 container-main py-24 ${className}`}>
                {children}
            </div>

            {/* Optional scroll indicator */}
            {showScrollIndicator && (
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
                    <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
                    <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
                        <div className="w-1.5 h-2.5 rounded-full bg-white/50 animate-bounce" />
                    </div>
                </div>
            )}
        </section>
    );
}