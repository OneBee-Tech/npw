/**
 * StoryCard — Displays an impact story with image, category, title, excerpt.
 * Used on donor dashboard "Stories from the Field" section.
 *
 * @param image - Story image URL or placeholder
 * @param category - Tag label (e.g., "Education", "Resources")
 * @param title - Story headline
 * @param excerpt - Short description
 * @param linkText - CTA text (e.g., "Watch Video", "Read Full Story")
 * @param likes - Number of likes/hearts
 * @param isVideo - Whether this is a video story
 */

import { CameraIcon, PlayIcon, HeartIcon } from "@/components/ui/icons";

interface StoryCardProps {
    image?: string;
    category: string;
    title: string;
    excerpt: string;
    linkText?: string;
    likes?: number;
    isVideo?: boolean;
    date?: string;
}

export default function StoryCard({
    image,
    category,
    title,
    excerpt,
    linkText = "Read More",
    likes,
    isVideo = false,
    date,
}: StoryCardProps) {
    return (
        <div className="card overflow-hidden hover-lift">
            {/* Image */}
            <div className="relative h-48 bg-gray-200 overflow-hidden">
                {image ? (
                    <img src={image} alt={title} loading="lazy" className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-emerald-400">
                        <CameraIcon className="w-10 h-10" />
                    </div>
                )}
                {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                            <PlayIcon className="w-6 h-6 text-primary ml-0.5" />
                        </div>
                    </div>
                )}
                {isVideo && (
                    <span className="absolute top-3 left-3 badge bg-gray-900/70 text-white text-xs">Video Update</span>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                    <span className="badge badge-blue text-xs">{category}</span>
                    {date && <span className="text-xs text-gray-400">{date}</span>}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2 text-sm">{title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed mb-3">{excerpt}</p>
                <div className="flex items-center justify-between">
                    <button className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
                        {linkText}
                    </button>
                    {likes !== undefined && (
                        <span className="text-sm text-gray-400 flex items-center gap-1">
                            <HeartIcon className="w-4 h-4" />
                            {likes}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
