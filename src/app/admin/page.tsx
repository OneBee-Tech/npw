import AdminLayout from "@/components/layout/AdminLayout";
import StatCard from "@/components/ui/StatCard";

/**
 * Admin Dashboard Overview — Campaign analytics, live donations, active projects.
 * Route: /admin
 *
 * AUTHENTICATION: This page should be protected for admin users only.
 * Replace mock data with campaignService and donationService API calls.
 */

// Mock data
const liveDonations = [
    { name: "John Smith", type: "One-time", time: "2m ago", amount: "+$50", color: "bg-emerald-500" },
    { name: "Anonymous", type: "Monthly", time: "12m ago", amount: "+$25", color: "bg-gray-400", badge: "PRIVATE" },
    { name: "Sarah M.", type: "Monthly", time: "45m ago", amount: "+$100", color: "bg-amber-500" },
    { name: "David Kim", type: "One-time", time: "1h ago", amount: "+$250", color: "bg-purple-500" },
    { name: "Michael T.", type: "Monthly", time: "2h ago", amount: "+$15", color: "bg-blue-500" },
];

const activeProjects = [
    { name: "West Kenya School Wing", category: "Education · Infrastructure", status: "On Track", statusColor: "badge-green", progress: 75 },
    { name: "Clean Water Initiative", category: "Health · Community", status: "Needs Funding", statusColor: "badge-yellow", progress: 40 },
    { name: "Ban Khoang Library", category: "Education · Resources", status: "Planning", statusColor: "badge-blue", progress: 15 },
];

export default function AdminDashboardPage() {
    return (
        <AdminLayout>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Campaign Overview</h1>
                    <p className="text-sm text-gray-500">Welcome back, here&apos;s what&apos;s happening with &quot;One Dollar. One Child.&quot; today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="badge badge-green text-sm">● Processor Status: Healthy</span>
                    <button className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-500">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" /></svg>
                    </button>
                </div>
            </div>

            {/* Alert Banner */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" /></svg>
                    </span>
                    <div>
                        <p className="text-sm font-semibold text-gray-900">New Impact Story Pending Approval</p>
                        <p className="text-xs text-gray-500">A new story from the &quot;West Kenya&quot; region has been drafted by field agents. Review before publishing.</p>
                    </div>
                </div>
                <button className="text-primary text-sm font-semibold hover:underline">Review Now</button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                <StatCard value="$124,500" label="Total Funds Raised (MTD)" trend="↗ 12%" trendPositive color="blue" />
                <StatCard value="842" label="Active Monthly Sponsors" trend="↑ 45" trendPositive color="green" />
                <StatCard value="94%" label="Retention Rate" trend="— 0%" color="blue" />
                <div className="card p-6 hover-lift">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm text-gray-500">Pending Project Funding</p>
                        <span className="text-amber-500">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" /></svg>
                        </span>
                    </div>
                    <p className="stat-number">$12,000</p>
                    <p className="text-xs text-gray-400 mt-1">Needed for next allocation cycle</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-[1fr_340px] gap-6">
                {/* ── Left Column ───────────────── */}
                <div className="space-y-6">
                    {/* Chart Placeholder */}
                    <div className="card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold">Community Impact</h3>
                            <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> Funds Deployed</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Students Enrolled</span>
                            </div>
                        </div>
                        {/* Chart placeholder — replace with Chart.js or Recharts */}
                        <div className="h-[250px] bg-gradient-to-t from-gray-50 to-white rounded-xl flex items-end justify-between px-6 pb-4">
                            {["May", "Jun", "Jul", "Aug", "Sep", "Oct"].map((month, i) => (
                                <div key={month} className="text-center flex flex-col items-center gap-2">
                                    <div className="flex gap-1 items-end">
                                        <div
                                            className="w-4 bg-primary/20 rounded-t"
                                            style={{ height: `${[60, 80, 70, 90, 85, 100][i] * 1.8}px` }}
                                        />
                                        <div
                                            className="w-4 bg-emerald-200 rounded-t"
                                            style={{ height: `${[40, 50, 55, 65, 70, 80][i] * 1.8}px` }}
                                        />
                                    </div>
                                    <span className="text-xs text-gray-400">{month}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Active Projects */}
                    <div className="card p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold">Active Projects</h3>
                            <button className="text-primary text-sm font-semibold hover:underline">View All</button>
                        </div>
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Project Name</th>
                                    <th>Status</th>
                                    <th>Funding Progress</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeProjects.map((project, i) => (
                                    <tr key={i}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center text-emerald-600">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" /></svg>
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{project.name}</p>
                                                    <p className="text-xs text-gray-400">{project.category}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td><span className={`badge ${project.statusColor} text-xs`}>{project.status}</span></td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <div className="progress-bar w-24">
                                                    <div className="progress-bar-fill" style={{ width: `${project.progress}%` }} />
                                                </div>
                                                <span className="text-xs text-gray-500">{project.progress}%</span>
                                            </div>
                                        </td>
                                        <td>
                                            <button className="text-gray-400 hover:text-gray-600">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── Right Column ──────────────── */}
                <div className="space-y-6">
                    {/* Live Donations */}
                    <div className="card p-6">
                        <h3 className="font-semibold mb-4 flex items-center gap-2">
                            <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9.348 14.652a3.75 3.75 0 0 1 0-5.304m5.304 0a3.75 3.75 0 0 1 0 5.304m-7.425 2.121a6.75 6.75 0 0 1 0-9.546m9.546 0a6.75 6.75 0 0 1 0 9.546M5.106 18.894c-3.808-3.807-3.808-9.98 0-13.788m13.788 0c3.808 3.807 3.808 9.98 0 13.788M12 12h.008v.008H12V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" /></svg> Live Donations
                        </h3>
                        <div className="space-y-4">
                            {liveDonations.map((donation, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className={`avatar text-white text-xs ${donation.color}`}>
                                        {donation.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium">{donation.name}</p>
                                            {donation.badge && (
                                                <span className="badge bg-gray-200 text-gray-600 text-[10px]">{donation.badge}</span>
                                            )}
                                        </div>
                                        <p className="text-xs text-gray-400">{donation.type} • {donation.time}</p>
                                    </div>
                                    <span className="font-bold text-sm text-gray-900">{donation.amount}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Top Supporters */}
                    <div className="card p-6">
                        <h3 className="font-semibold mb-4">TOP SUPPORTERS</h3>
                        <div className="flex items-center gap-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-200 to-blue-300 border-2 border-white -ml-1 first:ml-0" />
                            ))}
                            <div className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white -ml-1 flex items-center justify-center text-xs text-gray-500 font-semibold">
                                +12
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
