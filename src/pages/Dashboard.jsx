import React from 'react'
import { 
  Users, 
  BookOpen, 
  Shield, 
  MessageSquare,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertTriangle
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import { useApp } from '../context/AppContext'

const Dashboard = () => {
  const { students, schools, curriculums, complianceItems } = useApp()
  
  const currentSchool = schools[0]
  const pendingCompliance = complianceItems.filter(item => item.requiresAction).length
  const completedLessons = 23 // Mock data
  const totalLessons = 45 // Mock data

  const recentActivities = [
    { id: 1, type: 'lesson', message: 'Completed Math Lesson 3.2', time: '2 hours ago' },
    { id: 2, type: 'communication', message: 'Sent progress update to 3 parents', time: '4 hours ago' },
    { id: 3, type: 'compliance', message: 'Updated health & safety checklist', time: '1 day ago' },
    { id: 4, type: 'enrollment', message: 'New student Sofia Rodriguez enrolled', time: '2 days ago' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg-custom p-6 text-white">
        <h1 className="text-heading1 mb-2">Welcome back, Sarah!</h1>
        <p className="text-lg opacity-90">
          {currentSchool.schoolName} • {currentSchool.enrollmentCount} students enrolled
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Students"
          value={students.length}
          subtitle="Active enrollment"
          icon={Users}
        />
        
        <DashboardCard
          title="Lesson Progress"
          value={`${completedLessons}/${totalLessons}`}
          subtitle={`${Math.round((completedLessons / totalLessons) * 100)}% complete`}
          icon={BookOpen}
        />
        
        <DashboardCard
          title="Compliance Status"
          value={`${complianceItems.length - pendingCompliance}/${complianceItems.length}`}
          subtitle={pendingCompliance > 0 ? `${pendingCompliance} items pending` : 'All up to date'}
          icon={Shield}
        />
        
        <DashboardCard
          title="Parent Messages"
          value="8"
          subtitle="This week"
          icon={MessageSquare}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <DashboardCard title="Recent Activity" className="h-full">
            <div className="mt-4 space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50">
                  <div className="flex-shrink-0">
                    {activity.type === 'lesson' && <BookOpen className="w-5 h-5 text-blue-500" />}
                    {activity.type === 'communication' && <MessageSquare className="w-5 h-5 text-green-500" />}
                    {activity.type === 'compliance' && <Shield className="w-5 h-5 text-orange-500" />}
                    {activity.type === 'enrollment' && <Users className="w-5 h-5 text-purple-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-textPrimary">{activity.message}</p>
                    <p className="text-xs text-textSecondary">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Quick Actions & Alerts */}
        <div className="space-y-6">
          {/* Compliance Alerts */}
          {pendingCompliance > 0 && (
            <DashboardCard 
              title="Compliance Alerts"
              icon={AlertTriangle}
              className="border-orange-200 bg-orange-50"
            >
              <div className="mt-4">
                <p className="text-sm text-orange-800 mb-3">
                  {pendingCompliance} compliance item{pendingCompliance > 1 ? 's' : ''} need{pendingCompliance === 1 ? 's' : ''} attention
                </p>
                <button className="text-sm font-medium text-orange-700 hover:text-orange-800">
                  Review compliance →
                </button>
              </div>
            </DashboardCard>
          )}

          {/* Quick Stats */}
          <DashboardCard title="This Week's Progress">
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Lessons completed</span>
                <span className="text-sm font-medium">8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Parent contacts</span>
                <span className="text-sm font-medium">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-textSecondary">Students present</span>
                <span className="text-sm font-medium">11/12</span>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}

export default Dashboard