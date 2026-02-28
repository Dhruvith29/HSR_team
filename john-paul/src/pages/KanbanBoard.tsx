import React, { useState } from 'react';
import { initialLeads } from './LeadsList';
import { MoreHorizontal, Calendar, Car } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './KanbanBoard.css';

const STAGES = ['New', 'Contacted', 'Test Drive Scheduled', 'Negotiation', 'Closed'];

const KanbanBoard = () => {
    const [leads, setLeads] = useState(initialLeads);
    const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleDragStart = (e: React.DragEvent, id: string) => {
        setDraggedLeadId(id);
        e.dataTransfer.effectAllowed = 'move';
        // Small delay to prevent the dragged ghost image from looking removed
        setTimeout(() => {
            const el = document.getElementById(`kanban-card-${id}`);
            if (el) el.classList.add('dragging');
        }, 0);
    };

    const handleDragEnd = (e: React.DragEvent, id: string) => {
        setDraggedLeadId(null);
        const el = document.getElementById(`kanban-card-${id}`);
        if (el) el.classList.remove('dragging');
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e: React.DragEvent, targetStage: string) => {
        e.preventDefault();
        if (!draggedLeadId) return;

        setLeads(prevLeads =>
            prevLeads.map(lead =>
                lead.id === draggedLeadId ? { ...lead, status: targetStage } : lead
            )
        );
        setDraggedLeadId(null);
    };

    const getStageCount = (stage: string) => leads.filter(l => l.status === stage).length;

    return (
        <div className="kanban-container">
            <div className="page-header mb-4">
                <div>
                    <h1 className="page-title">Lead Management</h1>
                    <p className="page-subtitle">Drag and drop leads to update their pipeline stage.</p>
                </div>
            </div>

            <div className="board-scroll">
                <div className="board-columns">
                    {STAGES.map((stage) => (
                        <div
                            key={stage}
                            className="kanban-column glass-panel"
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, stage)}
                        >
                            <div className="column-header">
                                <h3 className="column-title">{stage}</h3>
                                <span className="column-count">{getStageCount(stage)}</span>
                            </div>

                            <div className={`column-cards ${getStageCount(stage) === 0 ? 'empty-column' : ''}`}>
                                {leads.filter(l => l.status === stage).map(lead => (
                                    <div
                                        key={lead.id}
                                        id={`kanban-card-${lead.id}`}
                                        className="kanban-card"
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, lead.id)}
                                        onDragEnd={(e) => handleDragEnd(e, lead.id)}
                                        onClick={() => navigate(`/leads/${lead.id}`)}
                                    >
                                        <div className="card-header">
                                            <span className="font-medium">{lead.name}</span>
                                            <button className="btn-icon" onClick={(e) => e.stopPropagation()}>
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>

                                        <div className="card-tag font-mono">{lead.id}</div>

                                        <div className="card-details">
                                            <div className="card-detail-item">
                                                <Car size={14} className="text-muted" />
                                                <span>{lead.carModel}</span>
                                            </div>
                                            <div className="card-detail-item mt-1">
                                                <Calendar size={14} className="text-muted" />
                                                <span>{lead.date}</span>
                                            </div>
                                        </div>

                                        <div className={`card-border-indicator border-${stage.replace(/\s+/g, '-').toLowerCase()}`}></div>
                                    </div>
                                ))}

                                {getStageCount(stage) === 0 && (
                                    <div className="empty-slot-indicator">Drop leads here</div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default KanbanBoard;
