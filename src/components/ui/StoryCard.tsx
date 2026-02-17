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
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" /></svg>
                    </div>
                )}
                {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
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
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                            {likes}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
