import React from 'react';
import { initialLeads } from './LeadsList';
import { Users, UserCheck, TrendingUp, Clock, Filter } from 'lucide-react';
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip,
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import './Dashboard.css';

// Analytics Data Processing
const sourceData = initialLeads.reduce((acc: any, lead) => {
    acc[lead.source] = (acc[lead.source] || 0) + 1;
    return acc;
}, {});

const pieData = Object.keys(sourceData).map(key => ({
    name: key,
    value: sourceData[key]
}));

const PIE_COLORS = ['#6366f1', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

// Mock Sales Rep Performance Data
const barData = [
    { name: 'Sarah J.', converted: 12, pending: 8 },
    { name: 'Mike T.', converted: 19, pending: 5 },
    { name: 'Elena R.', converted: 8, pending: 15 },
    { name: 'David L.', converted: 14, pending: 10 },
];

const Dashboard = () => {
    const totalLeads = initialLeads.length;
    const contactedLeads = initialLeads.filter(l => l.status !== 'New').length;
    const closedLeads = initialLeads.filter(l => l.status === 'Closed').length;
    const conversionRate = totalLeads ? Math.round((closedLeads / totalLeads) * 100) : 0;

    return (
        <div className="dashboard-container">
            <div className="page-header mb-4">
                <div>
                    <h1 className="page-title">Analytics Dashboard</h1>
                    <p className="page-subtitle">High-level overview of lead gen and sales performance.</p>
                </div>
                <div className="header-actions">
                    <button className="btn btn-outline">
                        <Filter size={16} /> Filter: Last 30 Days
                    </button>
                </div>
            </div>

            {/* KPI Cards Row */}
            <div className="kpi-grid">
                <div className="kpi-card glass-panel">
                    <div className="kpi-icon-wrapper info-glow">
                        <Users size={24} className="text-info" />
                    </div>
                    <div className="kpi-content">
                        <div className="kpi-value">{totalLeads}</div>
                        <div className="kpi-label">Total Leads</div>
                    </div>
                    <div className="kpi-trend positive">
                        <TrendingUp size={14} /> <span>+12%</span>
                    </div>
                </div>

                <div className="kpi-card glass-panel">
                    <div className="kpi-icon-wrapper warning-glow">
                        <Clock size={24} className="text-warning" />
                    </div>
                    <div className="kpi-content">
                        <div className="kpi-value">{totalLeads - contactedLeads}</div>
                        <div className="kpi-label">Pending Contact</div>
                    </div>
                    <div className="kpi-trend negative">
                        <TrendingUp size={14} className="rotate-180" /> <span>-4%</span>
                    </div>
                </div>

                <div className="kpi-card glass-panel">
                    <div className="kpi-icon-wrapper success-glow">
                        <UserCheck size={24} className="text-success" />
                    </div>
                    <div className="kpi-content">
                        <div className="kpi-value">{closedLeads}</div>
                        <div className="kpi-label">Closed Won</div>
                    </div>
                    <div className="kpi-trend positive">
                        <TrendingUp size={14} /> <span>+8%</span>
                    </div>
                </div>

                <div className="kpi-card glass-panel">
                    <div className="kpi-icon-wrapper primary-glow">
                        <TrendingUp size={24} className="text-primary" />
                    </div>
                    <div className="kpi-content">
                        <div className="kpi-value">{conversionRate}%</div>
                        <div className="kpi-label">Conversion Rate</div>
                    </div>
                    <div className="kpi-trend positive">
                        <TrendingUp size={14} /> <span>+2.4%</span>
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className="charts-grid">
                <div className="chart-card glass-panel">
                    <h3 className="chart-title">Leads by Source</h3>
                    <div className="chart-wrapper pie-chart-wrapper">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                    ))}
                                </Pie>
                                <RechartsTooltip
                                    contentStyle={{ backgroundColor: 'rgba(26, 29, 45, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-card glass-panel">
                    <h3 className="chart-title">Sales Rep Performance</h3>
                    <div className="chart-wrapper bar-chart-wrapper">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={barData}
                                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
                            >
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <RechartsTooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'rgba(26, 29, 45, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                                <Legend iconType="circle" />
                                <Bar dataKey="converted" name="Converted Leads" stackId="a" fill="#10b981" radius={[0, 0, 4, 4]} />
                                <Bar dataKey="pending" name="In Pipeline" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
