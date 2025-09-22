import React from 'react'

const DashboardCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  variant = 'primary',
  className = '',
  children 
}) => {
  const variants = {
    primary: 'bg-surface border-gray-200',
    secondary: 'bg-gray-50 border-gray-200'
  }

  return (
    <div className={`
      ${variants[variant]} 
      border rounded-lg-custom p-6 shadow-card transition-all duration-250 hover:shadow-lg
      ${className}
    `}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-sm font-medium text-textSecondary mb-1">{title}</h3>
          {value && (
            <p className="text-2xl font-bold text-textPrimary mb-1">{value}</p>
          )}
          {subtitle && (
            <p className="text-sm text-textSecondary">{subtitle}</p>
          )}
          {children}
        </div>
        {Icon && (
          <div className="flex-shrink-0 ml-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg-custom flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardCard