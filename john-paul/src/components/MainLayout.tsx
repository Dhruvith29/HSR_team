import { NavLink, Outlet } from 'react-router-dom'
import { Users, LayoutDashboard, KanbanSquare, Settings, LogOut, CarFront } from 'lucide-react'
import './MainLayout.css'

const MainLayout = () => {
    return (
        <div className="app-container">
            {/* Sidebar Navigation */}
            <aside className="sidebar glass-panel">
                <div className="sidebar-header">
                    <div className="logo-container">
                        <CarFront className="logo-icon" size={28} />
                        <span className="logo-text">John Paul</span>
                    </div>
                    <p className="logo-subtext">HSR Motors CRM</p>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/leads" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Users size={20} />
                        <span>Lead Listing</span>
                    </NavLink>

                    <NavLink to="/board" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <KanbanSquare size={20} />
                        <span>Lead Board</span>
                    </NavLink>

                    <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <LayoutDashboard size={20} />
                        <span>Overview</span>
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <a href="#" className="nav-item">
                        <Settings size={20} />
                        <span>Settings</span>
                    </a>
                    <a href="#" className="nav-item text-danger">
                        <LogOut size={20} />
                        <span>Logout</span>
                    </a>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="main-content">
                <header className="top-header">
                    <div className="user-profile">
                        <div className="avatar">AM</div>
                        <div className="user-info">
                            <span className="user-name">Alex Manager</span>
                            <span className="user-role">Business Manager</span>
                        </div>
                    </div>
                </header>

                <div className="page-content">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}

export default MainLayout
