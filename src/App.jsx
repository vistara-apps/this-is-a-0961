import React, { useState } from 'react'
import AppHeader from './components/AppHeader'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import CurriculumLibrary from './pages/CurriculumLibrary'
import ComplianceNavigator from './pages/ComplianceNavigator'
import ParentComms from './pages/ParentComms'
import SchoolOperations from './pages/SchoolOperations'
import { AppProvider } from './context/AppContext'

function App() {
  const [activeView, setActiveView] = useState('dashboard')

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />
      case 'curriculum':
        return <CurriculumLibrary />
      case 'compliance':
        return <ComplianceNavigator />
      case 'parent-comms':
        return <ParentComms />
      case 'operations':
        return <SchoolOperations />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <AppHeader />
        <div className="flex">
          <Sidebar activeView={activeView} onViewChange={setActiveView} />
          <main className="flex-1 ml-64 p-6 min-h-screen">
            <div className="container-custom">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  )
}

export default App