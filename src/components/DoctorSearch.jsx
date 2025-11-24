import { useState } from 'react'
import { Search, MapPin, Filter, Star, Phone, Calendar, Award } from 'lucide-react'

export default function DoctorSearch() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')

  const specialties = [
    'All Specialties',
    'Cardiologist',
    'Dermatologist',
    'Pediatrician',
    'Orthopedic',
    'Neurologist',
    'Gynecologist',
    'ENT Specialist',
    'General Physician'
  ]

  const doctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      experience: '15 years',
      rating: 4.9,
      reviews: 234,
      location: 'Mumbai, Maharashtra',
      fee: 800,
      availability: 'Available Today',
      phone: '+91-9876543210',
      image: '👨‍⚕️',
      languages: ['English', 'Hindi'],
      education: 'MBBS, MD (Cardiology)'
    },
    {
      id: 2,
      name: 'Dr. Rajesh Kumar',
      specialty: 'Dermatologist',
      experience: '12 years',
      rating: 4.8,
      reviews: 189,
      location: 'Delhi, NCR',
      fee: 600,
      availability: 'Available Tomorrow',
      phone: '+91-9876543211',
      image: '👨‍⚕️',
      languages: ['English', 'Hindi', 'Punjabi'],
      education: 'MBBS, MD (Dermatology)'
    },
    {
      id: 3,
      name: 'Dr. Priya Sharma',
      specialty: 'Pediatrician',
      experience: '10 years',
      rating: 4.9,
      reviews: 312,
      location: 'Bangalore, Karnataka',
      fee: 700,
      availability: 'Available Today',
      phone: '+91-9876543212',
      image: '👩‍⚕️',
      languages: ['English', 'Hindi', 'Kannada'],
      education: 'MBBS, MD (Pediatrics)'
    },
    {
      id: 4,
      name: 'Dr. Amit Patel',
      specialty: 'Orthopedic',
      experience: '18 years',
      rating: 4.7,
      reviews: 156,
      location: 'Ahmedabad, Gujarat',
      fee: 900,
      availability: 'Available Today',
      phone: '+91-9876543213',
      image: '👨‍⚕️',
      languages: ['English', 'Hindi', 'Gujarati'],
      education: 'MBBS, MS (Orthopedics)'
    },
    {
      id: 5,
      name: 'Dr. Meera Reddy',
      specialty: 'Gynecologist',
      experience: '14 years',
      rating: 4.9,
      reviews: 278,
      location: 'Hyderabad, Telangana',
      fee: 750,
      availability: 'Available Tomorrow',
      phone: '+91-9876543214',
      image: '👩‍⚕️',
      languages: ['English', 'Hindi', 'Telugu'],
      education: 'MBBS, MD (Obstetrics & Gynecology)'
    },
    {
      id: 6,
      name: 'Dr. Vikram Singh',
      specialty: 'Neurologist',
      experience: '20 years',
      rating: 4.8,
      reviews: 201,
      location: 'Pune, Maharashtra',
      fee: 1000,
      availability: 'Available Today',
      phone: '+91-9876543215',
      image: '👨‍⚕️',
      languages: ['English', 'Hindi', 'Marathi'],
      education: 'MBBS, DM (Neurology)'
    }
  ]

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  return (
    <section className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="section-title">Find Your Perfect Doctor</h1>
          <p className="section-subtitle">
            Search from 500+ verified doctors across all specialties
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search doctors or specialties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Specialty Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
              >
                {specialties.map((specialty, idx) => (
                  <option key={idx} value={idx === 0 ? 'all' : specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Locations</option>
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="bangalore">Bangalore</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="pune">Pune</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found <span className="font-semibold text-primary-600">{filteredDoctors.length}</span> doctors
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="card hover:scale-[1.02]">
              <div className="flex items-start space-x-4">
                {/* Doctor Image */}
                <div className="text-6xl">{doctor.image}</div>

                {/* Doctor Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                      <p className="text-primary-600 font-medium">{doctor.specialty}</p>
                    </div>
                    <div className="flex items-center bg-green-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500 mr-1" />
                      <span className="font-semibold text-gray-900">{doctor.rating}</span>
                      <span className="text-gray-500 text-sm ml-1">({doctor.reviews})</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <p className="text-sm text-gray-600">
                      <Award className="inline h-4 w-4 mr-1" />
                      {doctor.experience} experience
                    </p>
                    <p className="text-sm text-gray-600">
                      <MapPin className="inline h-4 w-4 mr-1" />
                      {doctor.location}
                    </p>
                    <p className="text-sm text-gray-600">
                      {doctor.education}
                    </p>
                    <p className="text-sm text-gray-500">
                      Languages: {doctor.languages.join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <div className="text-2xl font-bold text-gray-900">₹{doctor.fee}</div>
                      <div className="text-xs text-gray-500">Consultation fee</div>
                    </div>
                    <div className="flex space-x-2">
                      <a
                        href={`tel:${doctor.phone}`}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                      >
                        <Phone className="h-4 w-4" />
                        <span>Call</span>
                      </a>
                      <button className="btn-primary flex items-center space-x-2 py-2">
                        <Calendar className="h-4 w-4" />
                        <span>Book</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      doctor.availability.includes('Today')
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {doctor.availability}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
