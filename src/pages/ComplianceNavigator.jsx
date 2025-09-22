import React, { useState } from 'react'
import { CheckCircle, Clock, AlertTriangle, ExternalLink, FileText, MapPin } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

const ComplianceNavigator = () => {
  const { complianceItems, teacher } = useApp()
  const [completedItems, setCompletedItems] = useState(new Set())

  const toggleCompliance = (itemId) => {
    const newCompleted = new Set(completedItems)
    if (newCompleted.has(itemId)) {
      newCompleted.delete(itemId)
    } else {
      newCompleted.add(itemId)
    }
    setCompletedItems(newCompleted)
  }

  const getStatusIcon = (item) => {
    if (completedItems.has(item.complianceItemId)) {
      return <CheckCircle className="w-5 h-5 text-green-500" />
    }
    if (item.requiresAction) {
      return <AlertTriangle className="w-5 h-5 text-orange-500" />
    }
    return <Clock className="w-5 h-5 text-gray-400" />
  }

  const getStatusBadge = (item) => {
    if (completedItems.has(item.complianceItemId)) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Complete
        </span>
      )
    }
    if (item.requiresAction) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
          Action Required
        </span>
      )
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
        Optional
      </span>
    )
  }

  const completionRate = Math.round((completedItems.size / complianceItems.length) * 100)
  const requiredItems = complianceItems.filter(item => item.requiresAction)
  const requiredCompleted = requiredItems.filter(item => completedItems.has(item.complianceItemId)).length

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-heading1 text-textPrimary mb-2">State Regulatory Compliance Navigator</h1>
        <p className="text-textSecondary">
          Stay compliant with state and local regulations for operating your micro-school in {teacher.location}.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Overall Progress"
          value={`${completionRate}%`}
          subtitle={`${completedItems.size} of ${complianceItems.length} items complete`}
          icon={FileText}
        />
        
        <DashboardCard
          title="Required Items"
          value={`${requiredCompleted}/${requiredItems.length}`}
          subtitle={requiredCompleted === requiredItems.length ? 'All requirements met' : 'Items remaining'}
          icon={AlertTriangle}
        />
        
        <DashboardCard
          title="Location"
          value={teacher.location}
          subtitle="Compliance requirements for your area"
          icon={MapPin}
        />
      </div>

      {/* Progress Bar */}
      <div className="bg-surface rounded-lg-custom p-6 shadow-card">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-textPrimary">Compliance Checklist Progress</h3>
          <span className="text-sm font-medium text-textSecondary">{completionRate}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-primary h-3 rounded-full transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          ></div>
        </div>
      </div>

      {/* Compliance Items */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-textPrimary">Compliance Requirements</h2>
        
        {complianceItems.map((item) => (
          <div 
            key={item.complianceItemId}
            className="bg-surface rounded-lg-custom border border-gray-200 p-6 shadow-card"
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 mt-1">
                {getStatusIcon(item)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-textPrimary mb-1">
                      {item.regulationType}
                    </h3>
                    {getStatusBadge(item)}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <a
                      href={item.resourceLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <p className="text-textSecondary mb-4">{item.description}</p>
                
                <div className="flex items-center space-x-3">
                  <Button
                    variant={completedItems.has(item.complianceItemId) ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => toggleCompliance(item.complianceItemId)}
                  >
                    {completedItems.has(item.complianceItemId) ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark Incomplete
                      </>
                    ) : (
                      'Mark Complete'
                    )}
                  </Button>
                  
                  <a
                    href={item.resourceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:text-primary/80 transition-colors font-medium"
                  >
                    View Official Resource →
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Resources */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg-custom p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">Need Help?</h3>
        <p className="text-blue-800 mb-4">
          Our compliance team can provide personalized guidance for your specific situation.
        </p>
        <Button variant="primary" size="sm">
          Schedule Compliance Consultation
        </Button>
      </div>
    </div>
  )
}

export default ComplianceNavigator