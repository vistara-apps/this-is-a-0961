import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [teacher] = useState({
    teacherId: '1',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    location: 'Austin, TX',
    expertiseAreas: ['Elementary Education', 'Reading'],
    subscriptionStatus: 'active'
  })

  const [schools] = useState([
    {
      schoolId: '1',
      teacherId: '1',
      schoolName: 'Little Learners Academy',
      enrollmentCount: 12,
      location: 'Austin, TX',
      status: 'active'
    }
  ])

  const [students] = useState([
    {
      studentId: '1',
      schoolId: '1',
      name: 'Emma Thompson',
      age: 6,
      gradeLevel: 'K',
      parentContactInfo: 'emma.parent@email.com'
    },
    {
      studentId: '2',
      schoolId: '1',
      name: 'Liam Chen',
      age: 7,
      gradeLevel: '1',
      parentContactInfo: 'liam.parent@email.com'
    },
    {
      studentId: '3',
      schoolId: '1',
      name: 'Sofia Rodriguez',
      age: 6,
      gradeLevel: 'K',
      parentContactInfo: 'sofia.parent@email.com'
    }
  ])

  const [curriculums] = useState([
    {
      curriculumId: '1',
      name: 'Kindergarten Foundation',
      ageGroup: 'K-1',
      description: 'Comprehensive curriculum for kindergarten students focusing on literacy and numeracy foundations.',
      lessonPlanUrl: '/curricula/k-foundation',
      materialsUrl: '/materials/k-foundation'
    },
    {
      curriculumId: '2',
      name: 'Elementary Math Mastery',
      ageGroup: '2-3',
      description: 'Interactive math curriculum designed to build strong mathematical thinking skills.',
      lessonPlanUrl: '/curricula/elem-math',
      materialsUrl: '/materials/elem-math'
    },
    {
      curriculumId: '3',
      name: 'Creative Writing Workshop',
      ageGroup: '3-5',
      description: 'Engaging writing curriculum that sparks creativity and develops communication skills.',
      lessonPlanUrl: '/curricula/creative-writing',
      materialsUrl: '/materials/creative-writing'
    }
  ])

  const [complianceItems] = useState([
    {
      complianceItemId: '1',
      state: 'TX',
      regulationType: 'Business License',
      description: 'Obtain required business license for educational services',
      resourceLink: 'https://www.texas.gov/business-license',
      requiresAction: true
    },
    {
      complianceItemId: '2',
      state: 'TX',
      regulationType: 'Health & Safety',
      description: 'Meet minimum health and safety requirements for childcare facilities',
      resourceLink: 'https://www.dshs.texas.gov/childcare',
      requiresAction: true
    },
    {
      complianceItemId: '3',
      state: 'TX',
      regulationType: 'Educational Standards',
      description: 'Align curriculum with Texas Essential Knowledge and Skills (TEKS)',
      resourceLink: 'https://tea.texas.gov/curriculum/teks',
      requiresAction: false
    }
  ])

  const value = {
    teacher,
    schools,
    students,
    curriculums,
    complianceItems
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}