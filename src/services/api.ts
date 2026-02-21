/**
 * API Service Layer — Centralized API communication.
 * All backend requests go through this module for consistent error handling
 * and easy endpoint management. Replace BASE_URL with env variable in production.
 *
 * INTEGRATION POINT: Connect to real backend by updating BASE_URL in .env
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

/**
 * Generic fetch wrapper with error handling.
 */
async function apiRequest<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const url = `${BASE_URL}${endpoint}`;
    const res = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
        ...options,
    });

    if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
    }

    return res.json();
}

/* ── Donations ─────────────────────────────── */
export const donationService = {
    /** Create a new donation (Stripe-ready mock) */
    create: (data: {
        amount: number;
        frequency: string;
        name: string;
        email: string;
        isAnonymous?: boolean;
    }) => apiRequest("/donations", { method: "POST", body: JSON.stringify(data) }),

    /** Get all donations (admin) */
    getAll: () => apiRequest("/donations"),

    /** Get donation by ID */
    getById: (id: string) => apiRequest(`/donations/${id}`),
};

/* ── Donors ────────────────────────────────── */
export const donorService = {
    /** Register a new donor */
    register: (data: { name: string; email: string; password: string }) =>
        apiRequest("/donors/register", { method: "POST", body: JSON.stringify(data) }),

    /** Login donor */
    login: (data: { email: string; password: string }) =>
        apiRequest("/donors/login", { method: "POST", body: JSON.stringify(data) }),

    /** Get donor profile */
    getProfile: (token: string) =>
        apiRequest("/donors/profile", { headers: { Authorization: `Bearer ${token}` } }),

    /** Get all donors (admin) */
    getAll: () => apiRequest("/donors"),
};

/* ── Campaigns / Projects ──────────────────── */
export const campaignService = {
    /** Get all campaigns */
    getAll: () => apiRequest("/campaigns"),

    /** Get campaign by ID */
    getById: (id: string) => apiRequest(`/campaigns/${id}`),

    /** Create campaign (admin) */
    create: (data: Record<string, unknown>) =>
        apiRequest("/campaigns", { method: "POST", body: JSON.stringify(data) }),

    /** Update campaign (admin) */
    update: (id: string, data: Record<string, unknown>) =>
        apiRequest(`/campaigns/${id}`, { method: "PUT", body: JSON.stringify(data) }),
};

/* ── Impact Reports ────────────────────────── */
export const impactReportService = {
    /** Get all impact reports */
    getAll: () => apiRequest("/impact-reports"),

    /** Get latest impact report */
    getLatest: () => apiRequest("/impact-reports/latest"),
};

/* ── Stripe ────────────────────────────────── */
export const stripeService = {
    /**
     * Create a Stripe checkout session.
     * Connects to real Stripe backend via /api/stripe/create-checkout-session
     */
    createCheckoutSession: async (data: {
        amount: number;
        currency: string;
        email: string;
        frequency: string;
        tier: string;
        paymentMethod: string;
    }) => {
        const response = await apiRequest<{
            success: boolean;
            data?: {
                id: string;
                url: string;
                amount_total: number;
            };
            error?: string;
        }>("/stripe/create-checkout-session", {
            method: "POST",
            body: JSON.stringify(data),
        });

        if (!response.success || !response.data) {
            throw new Error(response.error || "Failed to create checkout session");
        }

        return {
            sessionId: response.data.id,
            url: response.data.url,
            amount_total: response.data.amount_total,
        };
    },

    /**
     * Retrieve a checkout session by ID (for verification on thank-you page)
     */
    getCheckoutSession: async (sessionId: string) => {
        return apiRequest<{
            success: boolean;
            data?: {
                id: string;
                amount_total: number;
                currency: string;
                customer_email: string;
                metadata: Record<string, string>;
            };
            error?: string;
        }>(`/stripe/session/${sessionId}`);
    },
};
