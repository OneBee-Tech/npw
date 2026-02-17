import AdminLayout from "@/components/layout/AdminLayout";
import StatCard from "@/components/ui/StatCard";
import {
    BellIcon, InformationCircleIcon, ExclamationTriangleIcon,
    AcademicCapIcon, EllipsisVerticalIcon, SignalIcon,
} from "@/components/ui/icons";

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
                        <BellIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Alert Banner */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                        <InformationCircleIcon className="w-3.5 h-3.5" strokeWidth={2} />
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
                            <ExclamationTriangleIcon className="w-4 h-4" />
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
                                                    <AcademicCapIcon className="w-5 h-5" />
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
                                                <EllipsisVerticalIcon className="w-5 h-5" />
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
                            <SignalIcon className="w-4 h-4 text-amber-500" /> Live Donations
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
