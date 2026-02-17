"use client";

import Image from 'next/image';
import { cn } from '@/utils/cn';

interface DonorCardProps {
    variant?: 'standard' | 'anonymous' | 'image-bg' | 'corporate' | 'cta' | 'minimal' | 'recent';
    name?: string;
    location?: string;
    quote?: string;
    avatarUrl?: string;
    imageUrl?: string;
    impactLabel?: string;
    badge?: string;
    amount?: string;
    timeAgo?: string;
    donatedLabel?: string;
    className?: string;
}

const InitialAvatar = ({ name, size = 'sm' }: { name?: string; size?: 'sm' | 'md' }) => (
    <div className={cn(
        'avatar rounded-full flex items-center justify-center font-bold uppercase shrink-0',
        size === 'md' ? 'avatar-lg' : ''
    )}>
        {name?.charAt(0) ?? '?'}
    </div>
);

export const DonorCard = ({
    variant = 'standard',
    name,
    location,
    quote,
    avatarUrl,
    imageUrl,
    impactLabel,
    badge,
    amount,
    timeAgo,
    donatedLabel,
    className,
}: DonorCardProps) => {

    /* ── Standard: avatar + name + location + quote + label ── */
    if (variant === 'standard') {
        return (
            <div className={cn('card hover-lift p-6 flex flex-col gap-3', className)}>
                <div className="flex items-center gap-3">
                    {avatarUrl ? (
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                            <Image src={avatarUrl} alt={name ?? ''} width={40} height={40} className="object-cover w-full h-full" unoptimized />
                        </div>
                    ) : (
                        <InitialAvatar name={name} />
                    )}
                    <div>
                        <p className="font-semibold text-gray-900 text-sm leading-tight">{name}</p>
                        {location && (
                            <p className="text-xs text-amber-600 flex items-center gap-1 mt-0.5">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                                {location}
                            </p>
                        )}
                    </div>
                </div>
                {quote && (
                    <p className="text-gray-600 text-sm italic leading-relaxed">&ldquo;{quote}&rdquo;</p>
                )}
                {(donatedLabel || impactLabel) && (
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                        {donatedLabel && (
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">{donatedLabel}</span>
                        )}
                        {impactLabel && (
                            <span className="badge badge-yellow">{impactLabel}</span>
                        )}
                    </div>
                )}
            </div>
        );
    }

    /* ── Anonymous / heart card ── */
    if (variant === 'anonymous') {
        return (
            <div className={cn('card hover-lift p-6 flex flex-col items-center text-center gap-3', className)}>
                <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
                    <svg className="w-6 h-6 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                    </svg>
                </div>
                <div>
                    <p className="font-semibold text-gray-900">{name ?? 'A Kind Supporter'}</p>
                    {quote && <p className="text-gray-500 text-sm leading-relaxed mt-1">{quote}</p>}
                </div>
                {impactLabel && (
                    <p className="text-xs text-primary font-medium">{impactLabel}</p>
                )}
            </div>
        );
    }

    /* ── Image background card (The Miller Family style) ── */
    if (variant === 'image-bg') {
        return (
            <div className={cn('img-cinematic relative min-h-[220px]', className)}>
                {imageUrl ? (
                    <Image src={imageUrl} alt={name ?? ''} fill className="object-cover" unoptimized />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-700 to-blue-900" />
                )}
                <div className="overlay-cinematic absolute inset-0" />
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                    <p className="font-bold text-xl text-white leading-tight drop-shadow">{name}</p>
                    <div>
                        {quote && (
                            <p className="text-white/90 text-sm leading-relaxed mb-3">{quote}</p>
                        )}
                        {impactLabel && (
                            <div className="flex items-center gap-1.5 mb-1">
                                <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="text-white text-xs font-semibold">{impactLabel}</span>
                            </div>
                        )}
                        {location && <p className="text-white/60 text-xs">{location}</p>}
                    </div>
                </div>
            </div>
        );
    }

    /* ── Corporate: photo header + name + amount ── */
    if (variant === 'corporate') {
        return (
            <div className={cn('card overflow-hidden hover-lift', className)}>
                <div className="relative h-40 bg-gray-100">
                    {imageUrl ? (
                        <Image src={imageUrl} alt={name ?? ''} fill className="object-cover" unoptimized />
                    ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-success/20 to-primary/20" />
                    )}
                    {badge && (
                        <div className="absolute bottom-3 left-3 glass rounded-full px-3 py-1 flex items-center gap-1.5">
                            <span className="text-xs">🌱</span>
                            <span className="text-xs font-semibold text-gray-700">{badge}</span>
                        </div>
                    )}
                </div>
                <div className="p-4 flex items-center justify-between">
                    <div>
                        <p className="font-semibold text-gray-900 text-sm">{name}</p>
                        {impactLabel && <p className="text-gray-400 text-xs mt-0.5">{impactLabel}</p>}
                    </div>
                    {amount && <p className="text-amber-600 font-bold text-sm">{amount}</p>}
                </div>
            </div>
        );
    }

    /* ── CTA / Join card with dashed border ── */
    if (variant === 'cta') {
        return (
            <div className={cn(
                'rounded-[20px] border-2 border-dashed border-primary/30',
                'p-8 flex flex-col items-center justify-center text-center gap-4',
                'bg-primary-light/40',
                className
            )}>
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-primary/50 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                </div>
                <div>
                    <p className="font-bold text-gray-900 text-lg leading-tight mb-1">{name ?? 'Your Name Here'}</p>
                    {quote && <p className="text-gray-500 text-sm leading-relaxed">{quote}</p>}
                </div>
                {impactLabel && (
                    <button className="btn btn-primary">
                        {impactLabel}
                    </button>
                )}
            </div>
        );
    }

    /* ── Minimal: just avatar + name + location ── */
    if (variant === 'minimal') {
        return (
            <div className={cn('card hover-lift p-5 flex items-center gap-3', className)}>
                {avatarUrl ? (
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                        <Image src={avatarUrl} alt={name ?? ''} width={40} height={40} className="object-cover w-full h-full" unoptimized />
                    </div>
                ) : (
                    <InitialAvatar name={name} />
                )}
                <div>
                    <p className="font-semibold text-gray-900 text-sm">{name}</p>
                    {location && <p className="text-gray-400 text-xs mt-0.5">{location}</p>}
                </div>
            </div>
        );
    }

    /* ── Recent: timestamp top-right, quote below ── */
    if (variant === 'recent') {
        return (
            <div className={cn('card hover-lift p-5 flex flex-col gap-3', className)}>
                <div className="flex items-start justify-between gap-2">
                    {avatarUrl ? (
                        <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                            <Image src={avatarUrl} alt={name ?? ''} width={40} height={40} className="object-cover w-full h-full" unoptimized />
                        </div>
                    ) : (
                        <InitialAvatar name={name} />
                    )}
                    {timeAgo && <span className="text-gray-400 text-xs mt-1 shrink-0">{timeAgo}</span>}
                </div>
                <div>
                    <p className="font-bold text-gray-900 text-sm">{name}</p>
                    {location && (
                        <p className="text-xs text-amber-600 font-medium mt-0.5">{location}</p>
                    )}
                </div>
                {quote && <p className="text-gray-600 text-sm leading-relaxed">{quote}</p>}
            </div>
        );
    }

    return null;
};