import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal, FileDown, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './LeadsList.css';

// Mock Data
export const initialLeads = [
    { id: 'LD-1001', name: 'Sarah Connor', phone: '(555) 123-4567', carModel: 'Tesla Model 3', source: 'Website', status: 'New', date: 'Oct 24, 2023' },
    { id: 'LD-1002', name: 'John Smith', phone: '(555) 987-6543', carModel: 'Honda Civic', source: 'Facebook', status: 'Contacted', date: 'Oct 23, 2023' },
    { id: 'LD-1003', name: 'Emily Chen', phone: '(555) 456-7890', carModel: 'Toyota RAV4', source: 'Walk-in', status: 'Test Drive Scheduled', date: 'Oct 22, 2023' },
    { id: 'LD-1004', name: 'Michael Brown', phone: '(555) 234-5678', carModel: 'Ford F-150', source: 'Referral', status: 'Negotiation', date: 'Oct 21, 2023' },
    { id: 'LD-1005', name: 'Jessica Davis', phone: '(555) 876-5432', carModel: 'BMW 3 Series', source: 'Website', status: 'Closed', date: 'Oct 20, 2023' },
    { id: 'LD-1006', name: 'David Wilson', phone: '(555) 345-6789', carModel: 'Audi Q5', source: 'Google Ads', status: 'New', date: 'Oct 24, 2023' },
];

const getStatusClass = (status: string) => {
    switch (status) {
        case 'New': return 'status-new';
        case 'Contacted': return 'status-contacted';
        case 'Test Drive Scheduled': return 'status-testdrive';
        case 'Negotiation': return 'status-negotiation';
        case 'Closed': return 'status-closed';
        default: return '';
    }
};

const LeadsList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const navigate = useNavigate();

    const filteredLeads = initialLeads.filter(lead => {
        const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.carModel.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="leads-list-container">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Lead Listing</h1>
                    <p className="page-subtitle">Manage and track your potential car buyers.</p>
                </div>
                <div className="header-actions">
                    <button className="btn btn-outline">
                        <FileDown size={16} /> Export
                    </button>
                    <button className="btn btn-primary">
                        <Plus size={16} /> Add New Lead
                    </button>
                </div>
            </div>

            <div className="glass-panel table-container">
                <div className="table-controls">
                    <div className="search-box">
                        <Search size={18} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name or car model..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="filter-box">
                        <Filter size={18} className="filter-icon" />
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                            <option value="All">All Statuses</option>
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Test Drive Scheduled">Test Drive</option>
                            <option value="Negotiation">Negotiation</option>
                            <option value="Closed">Closed</option>
                        </select>
                    </div>
                </div>

                <div className="table-wrapper">
                    <table className="leads-table">
                        <thead>
                            <tr>
                                <th>Lead ID</th>
                                <th>Customer Name</th>
                                <th>Phone</th>
                                <th>Car Interest</th>
                                <th>Source</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLeads.map((lead) => (
                                <tr key={lead.id} onClick={() => navigate(`/leads/${lead.id}`)} className="table-row">
                                    <td className="font-mono text-muted">{lead.id}</td>
                                    <td className="font-medium">{lead.name}</td>
                                    <td>{lead.phone}</td>
                                    <td>{lead.carModel}</td>
                                    <td>{lead.source}</td>
                                    <td>
                                        <span className={`status-pill ${getStatusClass(lead.status)}`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="text-muted">{lead.date}</td>
                                    <td>
                                        <button className="btn-icon" onClick={(e) => { e.stopPropagation(); /* handle action */ }}>
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredLeads.length === 0 && (
                        <div className="empty-state">
                            <p>No leads found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LeadsList;
