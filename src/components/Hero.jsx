import { Calendar, MessageSquare, FileText, Award } from 'lucide-react'

export default function Hero({ setActiveSection }) {
  return (
    <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Healthcare
              <span className="text-primary-600"> Made Easy</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Book appointments, store prescriptions, get AI-powered health advice, and manage your healthcare journey - all in one place.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={() => setActiveSection('doctors')}
                className="btn-primary"
              >
                Find a Doctor
              </button>
              <button
                onClick={() => setActiveSection('ai-assistant')}
                className="btn-secondary"
              >
                Try AI Assistant
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-gray-600">Doctors</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">50K+</div>
                <div className="text-sm text-gray-600">Patients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">4.8★</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card hover:scale-105 cursor-pointer" onClick={() => setActiveSection('doctors')}>
              <Calendar className="h-10 w-10 text-primary-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Book Appointments</h3>
              <p className="text-gray-600 text-sm">Schedule with top doctors instantly</p>
            </div>

            <div className="card hover:scale-105 cursor-pointer" onClick={() => setActiveSection('ai-assistant')}>
              <MessageSquare className="h-10 w-10 text-secondary-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">AI Assistant</h3>
              <p className="text-gray-600 text-sm">24/7 health advice powered by AI</p>
            </div>

            <div className="card hover:scale-105 cursor-pointer" onClick={() => setActiveSection('prescriptions')}>
              <FileText className="h-10 w-10 text-green-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Prescriptions</h3>
              <p className="text-gray-600 text-sm">Store and access your records</p>
            </div>

            <div className="card hover:scale-105 cursor-pointer" onClick={() => setActiveSection('dashboard')}>
              <Award className="h-10 w-10 text-yellow-600 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Rewards</h3>
              <p className="text-gray-600 text-sm">Earn points and get discounts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
