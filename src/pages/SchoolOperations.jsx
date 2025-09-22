import React, { useState } from 'react'
import { 
  Users, 
  Calendar, 
  BarChart3, 
  Plus, 
  Edit, 
  Trash2,
  UserPlus,
  CalendarDays,
  Clock
} from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { useApp } from '../context/AppContext'

const SchoolOperations = () => {
  const { students, schools } = useApp()
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false)
  const [isScheduleOpen, setIsScheduleOpen] = useState(false)
  const [newStudent, setNewStudent] = useState({
    name: '',
    age: '',
    gradeLevel: '',
    parentContactInfo: ''
  })

  const currentSchool = schools[0]

  const [scheduleEvents] = useState([
    {
      id: 1,
      title: 'Math Lesson - Numbers & Counting',
      date: '2024-01-15',
      time: '9:00 AM - 10:00 AM',
      type: 'lesson'
    },
    {
      id: 2,
      title: 'Parent-Teacher Conferences',
      date: '2024-01-18',
      time: '2:00 PM - 5:00 PM',
      type: 'meeting'
    },
    {
      id: 3,
      title: 'Science Experiment Day',
      date: '2024-01-20',
      time: '10:00 AM - 11:30 AM',
      type: 'activity'
    }
  ])

  const [attendanceData] = useState([
    { date: '2024-01-15', present: 11, total: 12 },
    { date: '2024-01-14', present: 12, total: 12 },
    { date: '2024-01-13', present: 10, total: 12 },
    { date: '2024-01-12', present: 11, total: 12 },
    { date: '2024-01-11', present: 12, total: 12 }
  ])

  const handleAddStudent = () => {
    // Here you would implement the actual student addition logic
    console.log('Adding student:', newStudent)
    
    // Reset form
    setNewStudent({
      name: '',
      age: '',
      gradeLevel: '',
      parentContactInfo: ''
    })
    setIsAddStudentOpen(false)
  }

  const averageAttendance = Math.round(
    (attendanceData.reduce((sum, day) => sum + (day.present / day.total), 0) / attendanceData.length) * 100
  )

  const gradeDistribution = students.reduce((acc, student) => {
    acc[student.gradeLevel] = (acc[student.gradeLevel] || 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading1 text-textPrimary mb-2">School Operations Dashboard</h1>
          <p className="text-textSecondary">
            Manage students, schedules, and track essential school data for {currentSchool.schoolName}.
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={() => setIsScheduleOpen(true)}>
            <Calendar className="w-4 h-4 mr-2" />
            Schedule
          </Button>
          <Button onClick={() => setIsAddStudentOpen(true)}>
            <UserPlus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Enrollment"
          value={students.length}
          subtitle="Active students"
          icon={Users}
        />
        
        <DashboardCard
          title="Attendance Rate"
          value={`${averageAttendance}%`}
          subtitle="Last 5 days average"
          icon={BarChart3}
        />
        
        <DashboardCard
          title="School Status"
          value="Active"
          subtitle="Operating normally"
          icon={CalendarDays}
        />
        
        <DashboardCard
          title="Capacity"
          value={`${students.length}/15`}
          subtitle="Student capacity"
          icon={Users}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Student Roster */}
        <div className="bg-surface rounded-lg-custom shadow-card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-textPrimary">Student Roster</h2>
              <Button variant="secondary" size="sm" onClick={() => setIsAddStudentOpen(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {students.map((student) => (
              <div key={student.studentId} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-textPrimary">{student.name}</h3>
                    <p className="text-sm text-textSecondary">
                      Grade {student.gradeLevel} • Age {student.age}
                    </p>
                    <p className="text-xs text-textSecondary mt-1">
                      {student.parentContactInfo}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="text-primary hover:text-primary/80">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-500 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Attendance */}
        <div className="bg-surface rounded-lg-custom shadow-card">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-textPrimary">Recent Attendance</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {attendanceData.map((day, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-textSecondary">{day.date}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-textPrimary">
                      {day.present}/{day.total}
                    </span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${(day.present / day.total) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-textSecondary w-10">
                      {Math.round((day.present / day.total) * 100)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule & Grade Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Schedule */}
        <div className="lg:col-span-2 bg-surface rounded-lg-custom shadow-card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-textPrimary">Upcoming Schedule</h2>
              <Button variant="secondary" size="sm" onClick={() => setIsScheduleOpen(true)}>
                <Calendar className="w-4 h-4 mr-1" />
                View All
              </Button>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {scheduleEvents.map((event) => (
                <div key={event.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      event.type === 'lesson' ? 'bg-blue-500' :
                      event.type === 'meeting' ? 'bg-green-500' : 'bg-purple-500'
                    }`}></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-textPrimary">{event.title}</h3>
                    <p className="text-sm text-textSecondary">{event.date}</p>
                    <p className="text-sm text-textSecondary flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {event.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grade Distribution */}
        <div className="bg-surface rounded-lg-custom shadow-card">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-textPrimary">Grade Distribution</h2>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {Object.entries(gradeDistribution).map(([grade, count]) => (
                <div key={grade} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-textPrimary">Grade {grade}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-textSecondary">{count} students</span>
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${(count / students.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        title="Add New Student"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsAddStudentOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddStudent} disabled={!newStudent.name || !newStudent.age}>
              <UserPlus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Student Name"
            value={newStudent.name}
            onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
            placeholder="Enter student's full name"
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Age"
              type="number"
              value={newStudent.age}
              onChange={(e) => setNewStudent({...newStudent, age: e.target.value})}
              placeholder="Age"
            />
            
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Grade Level
              </label>
              <select
                value={newStudent.gradeLevel}
                onChange={(e) => setNewStudent({...newStudent, gradeLevel: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select Grade</option>
                <option value="K">Kindergarten</option>
                <option value="1">1st Grade</option>
                <option value="2">2nd Grade</option>
                <option value="3">3rd Grade</option>
                <option value="4">4th Grade</option>
                <option value="5">5th Grade</option>
              </select>
            </div>
          </div>
          
          <Input
            label="Parent Contact Email"
            type="email"
            value={newStudent.parentContactInfo}
            onChange={(e) => setNewStudent({...newStudent, parentContactInfo: e.target.value})}
            placeholder="parent@email.com"
          />
        </div>
      </Modal>

      {/* Schedule Modal */}
      <Modal
        isOpen={isScheduleOpen}
        onClose={() => setIsScheduleOpen(false)}
        title="School Calendar"
      >
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-medium text-textPrimary mb-4">January 2024</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-textSecondary">
                Full calendar view would be implemented here with a calendar library like react-big-calendar or similar.
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium text-textPrimary">Upcoming Events</h4>
            {scheduleEvents.map((event) => (
              <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-3 h-3 rounded-full ${
                  event.type === 'lesson' ? 'bg-blue-500' :
                  event.type === 'meeting' ? 'bg-green-500' : 'bg-purple-500'
                }`}></div>
                <div>
                  <p className="font-medium text-textPrimary">{event.title}</p>
                  <p className="text-sm text-textSecondary">{event.date} • {event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default SchoolOperations