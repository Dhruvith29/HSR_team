import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import LeadsList from './pages/LeadsList'
import LeadDetails from './pages/LeadDetails'
import KanbanBoard from './pages/KanbanBoard'
import Dashboard from './pages/Dashboard'
import './index.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/leads" replace />} />
          <Route path="leads" element={<LeadsList />} />
          <Route path="leads/:id" element={<LeadDetails />} />
          <Route path="board" element={<KanbanBoard />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
