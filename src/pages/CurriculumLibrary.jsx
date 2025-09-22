import React, { useState } from 'react'
import { Search, Filter, Download, Eye, BookOpen, Clock } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import { useApp } from '../context/AppContext'

const CurriculumLibrary = () => {
  const { curriculums } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedAgeGroup, setSelectedAgeGroup] = useState('all')
  const [selectedCurriculum, setSelectedCurriculum] = useState(null)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const filteredCurriculums = curriculums.filter(curriculum => {
    const matchesSearch = curriculum.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         curriculum.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAgeGroup = selectedAgeGroup === 'all' || curriculum.ageGroup === selectedAgeGroup
    return matchesSearch && matchesAgeGroup
  })

  const handlePreview = (curriculum) => {
    setSelectedCurriculum(curriculum)
    setIsPreviewOpen(true)
  }

  const ageGroups = [
    { value: 'all', label: 'All Age Groups' },
    { value: 'K-1', label: 'Kindergarten - 1st Grade' },
    { value: '2-3', label: '2nd - 3rd Grade' },
    { value: '3-5', label: '3rd - 5th Grade' }
  ]

  // Mock lesson plans for preview
  const mockLessonPlans = [
    {
      id: 1,
      title: 'Introduction to Numbers 1-10',
      duration: '45 minutes',
      objectives: ['Recognize numbers 1-10', 'Count objects accurately', 'Write numbers clearly'],
      materials: ['Number cards', 'Counting bears', 'Worksheets'],
      activities: [
        'Circle time number song (10 min)',
        'Hands-on counting with manipulatives (20 min)',
        'Number writing practice (15 min)'
      ]
    },
    {
      id: 2,
      title: 'Letter Recognition - Vowels',
      duration: '30 minutes',
      objectives: ['Identify vowel sounds', 'Match letters to sounds', 'Practice letter formation'],
      materials: ['Letter cards', 'Sound clips', 'Writing paper'],
      activities: [
        'Vowel sound introduction (10 min)',
        'Interactive matching game (15 min)',
        'Letter tracing practice (5 min)'
      ]
    }
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-heading1 text-textPrimary mb-2">Curriculum & Materials Library</h1>
        <p className="text-textSecondary">
          Browse and access comprehensive curriculum packages designed for micro-school success.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-surface rounded-lg-custom p-6 shadow-card">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 w-full">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
              <input
                type="text"
                placeholder="Search curriculum by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <select
              value={selectedAgeGroup}
              onChange={(e) => setSelectedAgeGroup(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg-custom focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {ageGroups.map(group => (
                <option key={group.value} value={group.value}>{group.label}</option>
              ))}
            </select>
            
            <Button variant="secondary">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>
      </div>

      {/* Curriculum Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCurriculums.map((curriculum) => (
          <div key={curriculum.curriculumId} className="bg-surface rounded-lg-custom border border-gray-200 overflow-hidden shadow-card hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-textPrimary mb-2">{curriculum.name}</h3>
                  <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-md">
                    {curriculum.ageGroup}
                  </span>
                </div>
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              
              <p className="text-textSecondary text-sm mb-4 line-clamp-3">
                {curriculum.description}
              </p>
              
              <div className="flex items-center text-sm text-textSecondary mb-4">
                <Clock className="w-4 h-4 mr-1" />
                <span>15+ lesson plans included</span>
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => handlePreview(curriculum)}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Preview
                </Button>
                <Button variant="secondary" size="sm">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      <Modal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={selectedCurriculum?.name || 'Curriculum Preview'}
      >
        {selectedCurriculum && (
          <div className="space-y-6">
            <div>
              <p className="text-textSecondary mb-4">{selectedCurriculum.description}</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="bg-primary/10 text-primary px-2 py-1 rounded">
                  {selectedCurriculum.ageGroup}
                </span>
                <span className="text-textSecondary">
                  {mockLessonPlans.length} lesson plans
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-textPrimary mb-3">Sample Lesson Plans</h4>
              <div className="space-y-3">
                {mockLessonPlans.map((lesson) => (
                  <div key={lesson.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="font-medium text-textPrimary">{lesson.title}</h5>
                      <span className="text-sm text-textSecondary">{lesson.duration}</span>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div>
                        <strong>Objectives:</strong>
                        <ul className="list-disc list-inside ml-2 text-textSecondary">
                          {lesson.objectives.map((obj, idx) => (
                            <li key={idx}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <strong>Materials:</strong>
                        <span className="text-textSecondary ml-2">
                          {lesson.materials.join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="primary" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Download Full Curriculum
              </Button>
              <Button variant="secondary">
                Add to My Library
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default CurriculumLibrary