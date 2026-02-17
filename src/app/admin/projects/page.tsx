"use client";

import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import {
    CloudArrowUpIcon, PencilSquareIcon, MapPinIcon, Bars3Icon,
    LinkIcon, PhotoIcon, CloudUploadIcon, CameraIcon, ChartUpIcon,
    CircleCheckIcon, InformationCircleIcon,
} from "@/components/ui/icons";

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
                    <button onClick={handlePublish} className="btn btn-primary text-sm inline-flex items-center gap-1.5">
                        <CloudArrowUpIcon className="w-4 h-4" /> Save & Publish
                    </button>
                </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_320px] gap-6">
                {/* ── Left Column: Form ──────────── */}
                <div className="space-y-6">
                    {/* Project Details */}
                    <div className="card p-6">
                        <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                            <PencilSquareIcon className="w-5 h-5 text-gray-400" /> Project Details
                        </h3>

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
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <MapPinIcon className="w-4 h-4" />
                                    </span>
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
                                    <button className="text-sm px-2 py-1 rounded hover:bg-gray-200">
                                        <Bars3Icon className="w-4 h-4" />
                                    </button>
                                    <button className="text-sm px-2 py-1 rounded hover:bg-gray-200">
                                        <LinkIcon className="w-4 h-4" />
                                    </button>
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
                        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                            <PhotoIcon className="w-5 h-5 text-gray-400" /> Media Assets
                        </h3>

                        {/* Upload Zone */}
                        <div className="border-2 border-dashed border-blue-200 rounded-xl p-10 text-center bg-blue-50/30 mb-4 cursor-pointer hover:bg-blue-50 transition-colors text-primary flex flex-col items-center">
                            <CloudUploadIcon className="w-8 h-8 mb-2" />
                            <p className="text-sm font-medium text-gray-700">Click to upload or drag and drop</p>
                            <p className="text-xs text-gray-400">SVG, PNG, JPG or MP4 (max. 10MB)</p>
                        </div>

                        {/* Uploaded thumbnails */}
                        <div className="flex gap-3">
                            {[1, 2].map((i) => (
                                <div key={i} className="w-24 h-24 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center overflow-hidden text-amber-400">
                                    <CameraIcon className="w-8 h-8" />
                                </div>
                            ))}
                            <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 text-2xl cursor-pointer hover:bg-gray-50">
                                +
                            </div>
                        </div>
                    </div>

                    {/* Impact Tracking */}
                    <div className="card p-6">
                        <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
                            <ChartUpIcon className="w-5 h-5 text-gray-400" /> Impact Tracking
                        </h3>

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
                            <CircleCheckIcon className="w-5 h-5 text-emerald-500" strokeWidth={2} />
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
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl relative">
                            <div className="avatar bg-amber-300 text-white">SN</div>
                            <div className="flex-1">
                                <p className="text-sm font-medium">Sarah Nguyen (Local Lead)</p>
                            </div>
                            <span className="text-gray-400">
                                <InformationCircleIcon className="w-4 h-4" />
                            </span>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5 text-xs text-blue-500">
                            <InformationCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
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
