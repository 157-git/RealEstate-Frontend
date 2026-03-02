import { Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import AgentLoginPage from './pages/AgentLoginPage.jsx'
import AgentRegisterPage from './pages/AgentRegisterPage.jsx'
import DashboardLayout from './components/dashboard/DashboardLayout.jsx'
import DashboardOverview from './pages/dashboard/DashboardOverview.jsx'
import ListingsPage from './pages/dashboard/ListingsPage.jsx'
import LeadsPage from './pages/dashboard/LeadsPage.jsx'
import VisitsPage from './pages/dashboard/VisitsPage.jsx'
import MessagesPage from './pages/dashboard/MessagesPage.jsx'
import CalculatorPage from './pages/dashboard/CalculatorPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/"               element={<LandingPage />} />
      <Route path="/agent/login"    element={<AgentLoginPage />} />
      <Route path="/agent/register" element={<AgentRegisterPage />} />

      <Route path="/agent/dashboard" element={<DashboardLayout />}>
        <Route index               element={<DashboardOverview />} />
        <Route path="listings"     element={<ListingsPage />} />
        <Route path="leads"        element={<LeadsPage />} />
        <Route path="visits"       element={<VisitsPage />} />
        <Route path="messages"     element={<MessagesPage />} />
        <Route path="calculator"   element={<CalculatorPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
