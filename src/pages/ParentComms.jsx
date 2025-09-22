import React, { useState } from 'react'
import { Send, MessageSquare, Users, Calendar, Plus, Filter } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { useApp } from '../context/AppContext'

const ParentComms = () => {
  const { students } = useApp()
  const [isComposeOpen, setIsComposeOpen] = useState(false)
  const [selectedStudents, setSelectedStudents] = useState([])
  const [messageSubject, setMessageSubject] = useState('')
  const [messageContent, setMessageContent] = useState('')
  const [messageType, setMessageType] = useState('general')

  const [messages] = useState([
    {
      id: 1,
      subject: 'Weekly Progress Update',
      recipients: ['Emma Thompson', 'Liam Chen'],
      sentDate: '2024-01-15',
      type: 'progress',
      status: 'sent'
    },
    {
      id: 2,
      subject: 'Upcoming Field Trip',
      recipients: ['All Parents'],
      sentDate: '2024-01-14',
      type: 'announcement',
      status: 'sent'
    },
    {
      id: 3,
      subject: 'Parent-Teacher Conference Schedule',
      recipients: ['Sofia Rodriguez'],
      sentDate: '2024-01-13',
      type: 'meeting',
      status: 'sent'
    }
  ])

  const handleStudentToggle = (studentId) => {
    setSelectedStudents(prev => 
      prev.includes(studentId) 
        ? prev.filter(id => id !== studentId)
        : [...prev, studentId]
    )
  }

  const handleSendMessage = () => {
    // Here you would implement the actual message sending logic
    console.log('Sending message:', {
      recipients: selectedStudents,
      subject: messageSubject,
      content: messageContent,
      type: messageType
    })
    
    // Reset form
    setSelectedStudents([])
    setMessageSubject('')
    setMessageContent('')
    setMessageType('general')
    setIsComposeOpen(false)
  }

  const messageTemplates = [
    {
      type: 'progress',
      subject: 'Weekly Progress Update',
      content: 'I wanted to share an update on your child\'s progress this week...'
    },
    {
      type: 'attendance',
      subject: 'Attendance Notification',
      content: 'This message is regarding your child\'s attendance...'
    },
    {
      type: 'announcement',
      subject: 'Important Announcement',
      content: 'I have an important announcement to share with you...'
    }
  ]

  const quickStats = {
    totalMessages: messages.length,
    thisWeek: 5,
    responseRate: 92
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-heading1 text-textPrimary mb-2">Parent Communications</h1>
          <p className="text-textSecondary">
            Keep parents informed and engaged with progress updates and announcements.
          </p>
        </div>
        <Button onClick={() => setIsComposeOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Compose Message
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard
          title="Total Messages"
          value={quickStats.totalMessages}
          subtitle="All time"
          icon={MessageSquare}
        />
        
        <DashboardCard
          title="This Week"
          value={quickStats.thisWeek}
          subtitle="Messages sent"
          icon={Calendar}
        />
        
        <DashboardCard
          title="Response Rate"
          value={`${quickStats.responseRate}%`}
          subtitle="Parent engagement"
          icon={Users}
        />
      </div>

      {/* Message History */}
      <div className="bg-surface rounded-lg-custom shadow-card">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-textPrimary">Message History</h2>
            <Button variant="secondary" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {messages.map((message) => (
            <div key={message.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-textPrimary mb-1">
                    {message.subject}
                  </h3>
                  <p className="text-textSecondary text-sm mb-2">
                    To: {Array.isArray(message.recipients) ? message.recipients.join(', ') : message.recipients}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-textSecondary">
                    <span>Sent {message.sentDate}</span>
                    <span className="capitalize px-2 py-1 bg-blue-100 text-blue-800 rounded-md">
                      {message.type}
                    </span>
                    <span className="capitalize px-2 py-1 bg-green-100 text-green-800 rounded-md">
                      {message.status}
                    </span>
                  </div>
                </div>
                <MessageSquare className="w-5 h-5 text-textSecondary" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {messageTemplates.map((template) => (
          <DashboardCard key={template.type} className="cursor-pointer hover:shadow-lg transition-shadow">
            <div onClick={() => {
              setMessageType(template.type)
              setMessageSubject(template.subject)
              setMessageContent(template.content)
              setIsComposeOpen(true)
            }}>
              <h3 className="font-semibold text-textPrimary mb-2">{template.subject}</h3>
              <p className="text-sm text-textSecondary mb-3 line-clamp-2">
                {template.content}
              </p>
              <Button variant="secondary" size="sm">
                Use Template
              </Button>
            </div>
          </DashboardCard>
        ))}
      </div>

      {/* Compose Message Modal */}
      <Modal
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        title="Compose Message"
        footer={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setIsComposeOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage} disabled={!messageSubject || !messageContent || selectedStudents.length === 0}>
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          {/* Message Type */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Message Type
            </label>
            <select
              value={messageType}
              onChange={(e) => setMessageType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="general">General Communication</option>
              <option value="progress">Progress Update</option>
              <option value="attendance">Attendance</option>
              <option value="announcement">Announcement</option>
              <option value="meeting">Meeting Request</option>
            </select>
          </div>

          {/* Recipients */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Recipients
            </label>
            <div className="space-y-2 max-h-32 overflow-y-auto border border-gray-300 rounded-lg-custom p-3">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={selectedStudents.length === students.length}
                  onChange={() => {
                    if (selectedStudents.length === students.length) {
                      setSelectedStudents([])
                    } else {
                      setSelectedStudents(students.map(s => s.studentId))
                    }
                  }}
                  className="rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm font-medium">All Parents</span>
              </label>
              {students.map((student) => (
                <label key={student.studentId} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student.studentId)}
                    onChange={() => handleStudentToggle(student.studentId)}
                    className="rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm">{student.name} (Grade {student.gradeLevel})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Subject */}
          <Input
            label="Subject"
            value={messageSubject}
            onChange={(e) => setMessageSubject(e.target.value)}
            placeholder="Enter message subject..."
          />

          {/* Message Content */}
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Message
            </label>
            <textarea
              value={messageContent}
              onChange={(e) => setMessageContent(e.target.value)}
              placeholder="Type your message here..."
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default ParentComms