import React from 'react'
import { 
  LayoutDashboard, 
  BookOpen, 
  Shield, 
  MessageSquare, 
  Settings,
  Users,
  BarChart3
} from 'lucide-react'

const Sidebar = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'curriculum', label: 'Curriculum Library', icon: BookOpen },
    { id: 'compliance', label: 'Compliance Navigator', icon: Shield },
    { id: 'parent-comms', label: 'Parent Communications', icon: MessageSquare },
    { id: 'operations', label: 'School Operations', icon: Settings },
  ]

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-dark-bg border-r border-dark-surfaceLight overflow-y-auto">
      <div className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeView === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg-custom text-left transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-gray-300 hover:bg-dark-surfaceLight hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-8 pt-8 border-t border-dark-surfaceLight">
          <div className="px-3 py-2">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Students</span>
                <span className="text-sm font-medium text-white">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Lessons</span>
                <span className="text-sm font-medium text-white">45</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">Compliance</span>
                <span className="text-sm font-medium text-green-400">85%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar