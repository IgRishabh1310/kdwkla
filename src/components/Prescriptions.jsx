import { useState } from 'react'
import { Upload, FileText, Download, Eye, Trash2, Calendar, User, Search, Filter } from 'lucide-react'

export default function Prescriptions() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDoctor, setFilterDoctor] = useState('all')

  const prescriptions = [
    {
      id: 1,
      title: 'Cardiac Medication',
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: '2025-11-20',
      medications: ['Aspirin 75mg', 'Atorvastatin 20mg', 'Metoprolol 50mg'],
      notes: 'Take with food. Continue for 3 months.',
      fileSize: '2.4 MB',
      fileType: 'PDF'
    },
    {
      id: 2,
      title: 'Skin Treatment',
      doctor: 'Dr. Rajesh Kumar',
      specialty: 'Dermatologist',
      date: '2025-11-18',
      medications: ['Tretinoin cream 0.05%', 'Clindamycin gel'],
      notes: 'Apply at night. Avoid sun exposure.',
      fileSize: '1.8 MB',
      fileType: 'PDF'
    },
    {
      id: 3,
      title: 'Orthopedic Care',
      doctor: 'Dr. Amit Patel',
      specialty: 'Orthopedic',
      date: '2025-11-15',
      medications: ['Ibuprofen 400mg', 'Calcium + Vitamin D3'],
      notes: 'Take after meals. Physical therapy recommended.',
      fileSize: '3.1 MB',
      fileType: 'PDF'
    },
    {
      id: 4,
      title: 'General Checkup',
      doctor: 'Dr. Priya Sharma',
      specialty: 'Pediatrician',
      date: '2025-11-10',
      medications: ['Multivitamin syrup', 'Zinc supplements'],
      notes: 'For child health maintenance.',
      fileSize: '1.5 MB',
      fileType: 'PDF'
    }
  ]

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.medications.some(med => med.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesDoctor = filterDoctor === 'all' || prescription.doctor === filterDoctor
    return matchesSearch && matchesDoctor
  })

  const uniqueDoctors = [...new Set(prescriptions.map(p => p.doctor))]

  return (
    <section className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="section-title">My Prescriptions</h1>
          <p className="section-subtitle">
            Store, access, and manage all your medical prescriptions in one place
          </p>
        </div>

        {/* Upload Section */}
        <div className="card mb-8 bg-gradient-to-r from-primary-50 to-secondary-50 border-2 border-dashed border-primary-300">
          <div className="text-center">
            <div className="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload New Prescription</h3>
            <p className="text-gray-600 mb-4">
              Drag and drop your prescription files here, or click to browse
            </p>
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".pdf,.jpg,.jpeg,.png"
              multiple
            />
            <label
              htmlFor="file-upload"
              className="btn-primary cursor-pointer inline-flex items-center space-x-2"
            >
              <Upload className="h-5 w-5" />
              <span>Choose Files</span>
            </label>
            <p className="text-sm text-gray-500 mt-3">
              Supported formats: PDF, JPG, PNG (Max 10MB each)
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search prescriptions, doctors, or medications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={filterDoctor}
                onChange={(e) => setFilterDoctor(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Doctors</option>
                {uniqueDoctors.map((doctor, idx) => (
                  <option key={idx} value={doctor}>{doctor}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-primary-600">{filteredPrescriptions.length}</span> prescriptions
          </p>
        </div>

        {/* Prescriptions Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredPrescriptions.map((prescription) => (
            <div key={prescription.id} className="card hover:scale-[1.02]">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary-100 p-3 rounded-lg">
                    <FileText className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{prescription.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <User className="h-4 w-4 mr-1" />
                      {prescription.doctor}
                    </div>
                    <div className="text-xs text-gray-500">{prescription.specialty}</div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                  {prescription.fileType}
                </span>
              </div>

              {/* Date */}
              <div className="flex items-center text-sm text-gray-600 mb-4">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(prescription.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </div>

              {/* Medications */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-700 mb-2">Medications:</p>
                <ul className="space-y-1">
                  {prescription.medications.map((med, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span>{med}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Notes */}
              {prescription.notes && (
                <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Notes: </span>
                    {prescription.notes}
                  </p>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t">
                <span className="text-xs text-gray-500">{prescription.fileSize}</span>
                <div className="flex space-x-2">
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Eye className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Download className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPrescriptions.length === 0 && (
          <div className="card text-center py-12">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No prescriptions found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterDoctor !== 'all'
                ? 'Try adjusting your search or filters'
                : 'Upload your first prescription to get started'}
            </p>
            {!searchTerm && filterDoctor === 'all' && (
              <label htmlFor="file-upload" className="btn-primary cursor-pointer inline-flex items-center space-x-2">
                <Upload className="h-5 w-5" />
                <span>Upload Prescription</span>
              </label>
            )}
          </div>
        )}

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="card bg-blue-50 border-2 border-blue-200">
            <FileText className="h-8 w-8 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Secure Storage</h3>
            <p className="text-sm text-gray-600">
              All prescriptions are encrypted and stored securely in the cloud
            </p>
          </div>
          <div className="card bg-green-50 border-2 border-green-200">
            <Download className="h-8 w-8 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Easy Access</h3>
            <p className="text-sm text-gray-600">
              Download and share your prescriptions anytime, anywhere
            </p>
          </div>
          <div className="card bg-purple-50 border-2 border-purple-200">
            <Calendar className="h-8 w-8 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Track History</h3>
            <p className="text-sm text-gray-600">
              Maintain a complete timeline of your medical treatments
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
