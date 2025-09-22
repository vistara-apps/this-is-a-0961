import React from 'react'
import { Search, Bell, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

const AppHeader = () => {
  const { teacher } = useApp()

  return (
    <header className="bg-surface border-b border-gray-200 px-6 py-4 fixed top-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">MS</span>
            </div>
            <span className="text-heading2 text-textPrimary">MicroSchool</span>
          </div>
        </div>

        <div className="flex-1 max-w-md mx-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search curriculum, students, or compliance items..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="relative p-2 text-textSecondary hover:text-textPrimary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-textSecondary" />
            </div>
            <span className="text-sm font-medium text-textPrimary">{teacher.name}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AppHeader