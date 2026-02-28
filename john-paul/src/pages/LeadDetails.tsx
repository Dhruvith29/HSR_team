import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { initialLeads } from './LeadsList';
import { ArrowLeft, Phone, Mail, Car, Calendar, MapPin, Plus, FileText, CheckCircle2 } from 'lucide-react';
import './LeadDetails.css';

const LeadDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const lead = initialLeads.find(l => l.id === id) || initialLeads[0];
    const [noteContent, setNoteContent] = useState('');

    // Mock timeline data
    const timeline = [
        { id: 1, type: 'status_change', content: `Status marked as ${lead.status}`, date: lead.date, time: '14:30 PM' },
        { id: 2, type: 'call', content: 'Outbound call made. Left a voicemail.', date: 'Oct 22, 2023', time: '10:15 AM' },
        { id: 3, type: 'creation', content: `Lead created from ${lead.source}`, date: 'Oct 20, 2023', time: '09:00 AM' }
    ];

    return (
        <div className="lead-details-container">
            <div className="page-header">
                <div className="flex-align-center gap-4">
                    <button className="btn-icon large" onClick={() => navigate('/leads')}>
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="page-title">{lead.name}</h1>
                        <p className="page-subtitle font-mono">{lead.id} • {lead.source}</p>
                    </div>
                </div>
                <div className="header-actions">
                    <select className="status-select" defaultValue={lead.status}>
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Test Drive Scheduled">Test Drive Scheduled</option>
                        <option value="Negotiation">Negotiation</option>
                        <option value="Closed">Closed</option>
                    </select>
                    <button className="btn btn-primary">Save Changes</button>
                </div>
            </div>

            <div className="details-grid">
                {/* Left Column - Profile Info */}
                <div className="profile-column flex-col gap-4">
                    <div className="glass-panel profile-card">
                        <div className="profile-avatar">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <h2 className="profile-name">{lead.name}</h2>

                        <div className="info-list">
                            <div className="info-item">
                                <Phone size={16} className="text-muted" />
                                <span>{lead.phone}</span>
                            </div>
                            <div className="info-item">
                                <Mail size={16} className="text-muted" />
                                <span>{lead.name.split(' ')[0].toLowerCase()}@example.com</span>
                            </div>
                            <div className="info-item">
                                <MapPin size={16} className="text-muted" />
                                <span>123 Main St, New York, NY</span>
                            </div>
                        </div>

                        <div className="profile-actions">
                            <button className="btn btn-primary full-width">
                                <Phone size={16} /> Call Customer
                            </button>
                            <button className="btn btn-outline full-width">
                                <Mail size={16} /> Send Email
                            </button>
                        </div>
                    </div>

                    <div className="glass-panel info-card">
                        <h3>Vehicle Interest</h3>
                        <div className="vehicle-info mt-3">
                            <div className="flex-align-center gap-3">
                                <div className="icon-wrapper">
                                    <Car size={20} className="text-primary" />
                                </div>
                                <div>
                                    <div className="font-medium">{lead.carModel}</div>
                                    <div className="text-muted text-sm">Financing requested</div>
                                </div>
                            </div>
                            <div className="flex-align-center gap-3 mt-4">
                                <div className="icon-wrapper">
                                    <Calendar size={20} className="text-primary" />
                                </div>
                                <div>
                                    <div className="font-medium">Estimated Purchase Time</div>
                                    <div className="text-muted text-sm">Within 30 days</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Activity & Notes */}
                <div className="activity-column flex-col gap-4">
                    <div className="glass-panel note-composer">
                        <h3>Add Note</h3>
                        <textarea
                            placeholder="Type your notes here about the recent interaction..."
                            className="mt-2"
                            rows={3}
                            value={noteContent}
                            onChange={(e) => setNoteContent(e.target.value)}
                        />
                        <div className="composer-actions mt-3">
                            <button className="btn btn-outline btn-sm">
                                <FileText size={14} /> Attach File
                            </button>
                            <button className="btn btn-primary btn-sm ml-auto">
                                <Plus size={14} /> Add Note
                            </button>
                        </div>
                    </div>

                    <div className="glass-panel timeline-container">
                        <h3>Activity Timeline</h3>
                        <div className="timeline mt-4">
                            {timeline.map((item, idx) => (
                                <div key={item.id} className="timeline-item">
                                    <div className="timeline-connector">
                                        <div className={`timeline-icon ${item.type}`}>
                                            {item.type === 'call' ? <Phone size={14} /> :
                                                item.type === 'creation' ? <Plus size={14} /> :
                                                    <CheckCircle2 size={14} />}
                                        </div>
                                        {idx < timeline.length - 1 && <div className="timeline-line"></div>}
                                    </div>
                                    <div className="timeline-content">
                                        <div className="timeline-header flex-align-center justify-between">
                                            <span className="font-medium">{item.type.replace('_', ' ').toUpperCase()}</span>
                                            <span className="text-muted text-sm">{item.date} at {item.time}</span>
                                        </div>
                                        <p className="timeline-body mt-1 text-secondary">{item.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LeadDetails;
