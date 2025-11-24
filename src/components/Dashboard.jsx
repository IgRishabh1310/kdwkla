import { Calendar, Clock, Award, Bell, TrendingUp, FileText, Star, Gift } from 'lucide-react'

export default function Dashboard() {
  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Johnson',
      specialty: 'Cardiologist',
      date: '2025-11-25',
      time: '10:00 AM',
      status: 'confirmed',
      type: 'In-person'
    },
    {
      id: 2,
      doctor: 'Dr. Priya Sharma',
      specialty: 'Pediatrician',
      date: '2025-11-28',
      time: '2:30 PM',
      status: 'confirmed',
      type: 'Video Call'
    }
  ]

  const pastAppointments = [
    {
      id: 3,
      doctor: 'Dr. Rajesh Kumar',
      specialty: 'Dermatologist',
      date: '2025-11-20',
      rating: 5,
      pointsEarned: 50
    },
    {
      id: 4,
      doctor: 'Dr. Amit Patel',
      specialty: 'Orthopedic',
      date: '2025-11-15',
      rating: 4,
      pointsEarned: 50
    }
  ]

  const reminders = [
    { id: 1, text: 'Take blood pressure medication', time: '9:00 AM', type: 'medication' },
    { id: 2, text: 'Appointment with Dr. Sarah Johnson', time: 'Tomorrow 10:00 AM', type: 'appointment' },
    { id: 3, text: 'Monthly health checkup due', time: 'In 5 days', type: 'checkup' }
  ]

  const healthStats = [
    { label: 'Appointments', value: '12', change: '+3', icon: Calendar, color: 'text-blue-600', bgColor: 'bg-blue-50' },
    { label: 'Loyalty Points', value: '850', change: '+150', icon: Award, color: 'text-yellow-600', bgColor: 'bg-yellow-50' },
    { label: 'Prescriptions', value: '8', change: '+2', icon: FileText, color: 'text-green-600', bgColor: 'bg-green-50' },
    { label: 'Health Score', value: '92%', change: '+5%', icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-50' }
  ]

  return (
    <section className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="section-title">Welcome Back, Patient!</h1>
          <p className="section-subtitle">Here's your health dashboard overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {healthStats.map((stat, idx) => (
            <div key={idx} className="card">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Appointments */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Upcoming Appointments</h2>
                <button className="text-primary-600 hover:text-primary-700 font-medium">View All</button>
              </div>

              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-gray-900">{appointment.doctor}</h3>
                        <p className="text-primary-600">{appointment.specialty}</p>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <span className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(appointment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                          <span className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {appointment.time}
                          </span>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                            {appointment.type}
                          </span>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                          Cancel
                        </button>
                        <button className="btn-primary py-2">
                          Reschedule
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {upcomingAppointments.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                  <p>No upcoming appointments</p>
                  <button className="btn-primary mt-4">Book an Appointment</button>
                </div>
              )}
            </div>

            {/* Past Appointments */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Appointments</h2>
              <div className="space-y-4">
                {pastAppointments.map((appointment) => (
                  <div key={appointment.id} className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{appointment.doctor}</h3>
                      <p className="text-sm text-gray-600">{appointment.specialty}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {new Date(appointment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < appointment.rating
                                ? 'text-yellow-500 fill-yellow-500'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center text-sm text-green-600">
                        <Award className="h-4 w-4 mr-1" />
                        +{appointment.pointsEarned} points
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-8">
            {/* Loyalty Points Card */}
            <div className="card bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
              <div className="flex items-center justify-between mb-4">
                <Award className="h-8 w-8" />
                <Gift className="h-6 w-6" />
              </div>
              <div className="text-4xl font-bold mb-2">850</div>
              <div className="text-yellow-100 mb-4">Loyalty Points</div>
              <div className="bg-white/20 backdrop-blur rounded-lg p-3 mb-4">
                <div className="text-sm mb-1">Next Reward at 1000 points</div>
                <div className="bg-white/30 rounded-full h-2 overflow-hidden">
                  <div className="bg-white h-full rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <button className="w-full bg-white text-orange-600 py-2 rounded-lg font-semibold hover:bg-yellow-50 transition-colors">
                Redeem Points
              </button>
            </div>

            {/* Reminders */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Reminders</h2>
                <Bell className="h-5 w-5 text-primary-600" />
              </div>
              <div className="space-y-3">
                {reminders.map((reminder) => (
                  <div
                    key={reminder.id}
                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className={`mt-1 p-1 rounded ${
                      reminder.type === 'medication' ? 'bg-blue-100' :
                      reminder.type === 'appointment' ? 'bg-green-100' :
                      'bg-purple-100'
                    }`}>
                      {reminder.type === 'medication' && <Clock className="h-4 w-4 text-blue-600" />}
                      {reminder.type === 'appointment' && <Calendar className="h-4 w-4 text-green-600" />}
                      {reminder.type === 'checkup' && <TrendingUp className="h-4 w-4 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{reminder.text}</p>
                      <p className="text-xs text-gray-500 mt-1">{reminder.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-primary-600 hover:text-primary-700 font-medium text-sm">
                View All Reminders
              </button>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <button className="w-full btn-primary justify-center">
                  Book New Appointment
                </button>
                <button className="w-full btn-secondary justify-center">
                  Upload Prescription
                </button>
                <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  View Medical History
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
