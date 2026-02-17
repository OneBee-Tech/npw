"use client";

import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";

/**
 * Project Management Editor — CMS for creating/editing campaigns.
 * Route: /admin/projects
 *
 * Features: Project details form, media upload zone, impact tracking,
 * sidebar with categories, visibility settings, and status summary.
 *
 * DYNAMIC CONTENT: Replace mock data with campaignService API calls.
 */

const categories = ["Education", "Clean Water", "Nutrition", "Infrastructure"];

export default function AdminProjectsPage() {
    const [projectName, setProjectName] = useState("Northern Vietnam School Renovation");
    const [location, setLocation] = useState("Lao Cai, Vietnam");
    const [description, setDescription] = useState(
        "The current facilities are over 40 years old and have suffered significant structural damage from recent monsoon seasons. Our goal is to rebuild 3 classrooms and install a new sanitation block for the 150 students attending the village school."
    );
    const [selectedCategories, setSelectedCategories] = useState<string[]>(["Education", "Infrastructure"]);
    const [goalAmount, setGoalAmount] = useState("15000");
    const [childrenImpacted, setChildrenImpacted] = useState("150");
    const [expectedCompletion, setExpectedCompletion] = useState("2024-12-01");
    const [progress, setProgress] = useState(65);
    const [impactMap, setImpactMap] = useState(true);
    const [monthlyReport, setMonthlyReport] = useState(false);
    const [autoSaved, setAutoSaved] = useState(true);

    const toggleCategory = (cat: string) => {
        setSelectedCategories((prev) =>
            prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
        );
    };

    const handleSaveDraft = () => {
        setAutoSaved(true);
        // INTEGRATION POINT: campaignService.update() call
        alert("Draft saved!");
    };

    const handlePublish = () => {
        // INTEGRATION POINT: campaignService.update() with status: 'published'
        alert("Project published!");
    };

    return (
        <AdminLayout>
            {/* Breadcrumb */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="hover:text-primary cursor-pointer">Dashboard</span>
                    <span>/</span>
                    <span className="hover:text-primary cursor-pointer">Projects</span>
                    <span>/</span>
                    <span>Edit Project</span>
                    <span className="font-semibold text-gray-900 ml-2">Project Editor</span>
                </div>
                <div className="flex gap-3">
                    <button onClick={handleSaveDraft} className="btn btn-outline text-sm">Save Draft</button>
                    <button onClick={handlePublish} className="btn btn-primary text-sm inline-flex items-center gap-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" /></svg> Save & Publish</button>
                </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_320px] gap-6">
                {/* ── Left Column: Form ──────────── */}
                <div className="space-y-6">
                    {/* Project Details */}
                    <div className="card p-6">
                        <h3 className="font-semibold text-lg mb-6 flex items-center gap-2"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg> Project Details</h3>

                        <div className="space-y-5">
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Project Name</label>
                                <input
                                    type="text"
                                    value={projectName}
                                    onChange={(e) => { setProjectName(e.target.value); setAutoSaved(false); }}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Location</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg></span>
                                    <input
                                        type="text"
                                        value={location}
                                        onChange={(e) => { setLocation(e.target.value); setAutoSaved(false); }}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Story & Description</label>
                                {/* Simple rich text toolbar */}
                                <div className="flex gap-2 mb-2 border border-gray-200 border-b-0 rounded-t-xl px-3 py-2 bg-gray-50">
                                    <button className="font-bold text-sm px-2 py-1 rounded hover:bg-gray-200">B</button>
                                    <button className="italic text-sm px-2 py-1 rounded hover:bg-gray-200">I</button>
                                    <button className="text-sm px-2 py-1 rounded hover:bg-gray-200"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg></button>
                                    <button className="text-sm px-2 py-1 rounded hover:bg-gray-200"><svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" /></svg></button>
                                </div>
                                <textarea
                                    value={description}
                                    onChange={(e) => { setDescription(e.target.value); setAutoSaved(false); }}
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-b-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm resize-y"
                                />
                                <p className="text-xs text-gray-400 mt-1">Provide a compelling narrative to engage donors.</p>
                            </div>
                        </div>
                    </div>

                    {/* Media Assets */}
                    <div className="card p-6">
                        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg> Media Assets</h3>

                        {/* Upload Zone */}
                        <div className="border-2 border-dashed border-blue-200 rounded-xl p-10 text-center bg-blue-50/30 mb-4 cursor-pointer hover:bg-blue-50 transition-colors">
                            <svg className="w-8 h-8 text-primary mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" /></svg>
                            <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
                            <p className="text-xs text-gray-400">SVG, PNG, JPG or MP4 (max. 10MB)</p>
                        </div>

                        {/* Uploaded thumbnails */}
                        <div className="flex gap-3">
                            {[1, 2].map((i) => (
                                <div key={i} className="w-24 h-24 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center overflow-hidden text-amber-400">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" /></svg>
                                </div>
                            ))}
                            <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 text-2xl cursor-pointer hover:bg-gray-50">
                                +
                            </div>
                        </div>
                    </div>

                    {/* Impact Tracking */}
                    <div className="card p-6">
                        <h3 className="font-semibold text-lg mb-6 flex items-center gap-2"><svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" /></svg> Impact Tracking</h3>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Goal Amount ($)</label>
                                <input
                                    type="number"
                                    value={goalAmount}
                                    onChange={(e) => setGoalAmount(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none text-sm"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Children Impacted</label>
                                <input
                                    type="number"
                                    value={childrenImpacted}
                                    onChange={(e) => setChildrenImpacted(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none text-sm"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Expected Completion</label>
                                <input
                                    type="date"
                                    value={expectedCompletion}
                                    onChange={(e) => setExpectedCompletion(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary outline-none text-sm"
                                />
                            </div>
                        </div>

                        {/* Progress Slider */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-sm font-medium text-gray-700">Project Completion Status</label>
                                <span className="badge badge-blue text-sm">{progress}%</span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={100}
                                value={progress}
                                onChange={(e) => setProgress(Number(e.target.value))}
                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                            <div className="flex justify-between text-xs text-gray-400 mt-1">
                                <span>Planning</span>
                                <span>In Progress</span>
                                <span>Completed</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Right Column: Sidebar ────── */}
                <div className="space-y-6">
                    {/* Auto-save */}
                    {autoSaved && (
                        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                            <div>
                                <p className="text-sm font-semibold text-emerald-700">Auto-saved</p>
                                <p className="text-xs text-emerald-600">Your changes were saved locally at 10:42 AM.</p>
                            </div>
                        </div>
                    )}

                    {/* Categories */}
                    <div className="card p-5">
                        <p className="text-xs font-bold text-gray-400 uppercase mb-3">Categories</p>
                        <div className="space-y-2">
                            {categories.map((cat) => (
                                <label
                                    key={cat}
                                    className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-colors ${selectedCategories.includes(cat)
                                        ? "bg-blue-50 border border-blue-200"
                                        : "border border-gray-100 hover:bg-gray-50"
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(cat)}
                                        onChange={() => toggleCategory(cat)}
                                        className="w-4 h-4 accent-primary"
                                    />
                                    <span className="text-sm font-medium">{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Visibility */}
                    <div className="card p-5">
                        <p className="text-xs font-bold text-gray-400 uppercase mb-3">Visibility Settings</p>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">Impact Map</p>
                                    <p className="text-xs text-gray-400">Show on public donor map</p>
                                </div>
                                <button
                                    onClick={() => setImpactMap(!impactMap)}
                                    className={`w-11 h-6 rounded-full relative transition-colors ${impactMap ? "bg-primary" : "bg-gray-300"}`}
                                >
                                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${impactMap ? "left-[22px]" : "left-0.5"}`} />
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">Monthly Report</p>
                                    <p className="text-xs text-gray-400">Include in automated digest</p>
                                </div>
                                <button
                                    onClick={() => setMonthlyReport(!monthlyReport)}
                                    className={`w-11 h-6 rounded-full relative transition-colors ${monthlyReport ? "bg-primary" : "bg-gray-300"}`}
                                >
                                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${monthlyReport ? "left-[22px]" : "left-0.5"}`} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Field Coordinator */}
                    <div className="card p-5">
                        <p className="text-xs font-bold text-gray-400 uppercase mb-3">Field Coordinator</p>
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                            <div className="avatar bg-amber-300 text-white">SN</div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">Sarah Nguyen (Local Lead)</p>
                            </div>
                            <span className="text-gray-400">↓</span>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-xs text-blue-500">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>
                            <span>Sarah has 2 other active projects in this region.</span>
                        </div>
                    </div>

                    {/* Status Summary */}
                    <div className="rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 p-5 text-white">
                        <h4 className="font-semibold mb-1">Status Summary</h4>
                        <p className="text-xs text-gray-400 mb-4">Last updated 2 hours ago</p>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-400">Completion</span>
                                <span className="font-bold text-emerald-400">{progress}%</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Total Funds</span>
                                <span className="font-bold">$12,450</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-400">Donors</span>
                                <span className="font-bold">42</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
