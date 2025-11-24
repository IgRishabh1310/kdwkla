import {
  Calendar,
  MessageSquare,
  FileText,
  Bell,
  Users,
  Award,
  Zap,
  Shield,
  Phone,
  TrendingUp,
  Gift,
  Building2
} from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Schedule appointments with top doctors in seconds. Choose your preferred time slot and get instant confirmation.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: MessageSquare,
      title: 'AI Health Assistant',
      description: 'Get instant health advice, symptom analysis, and doctor recommendations powered by advanced AI.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: FileText,
      title: 'Digital Prescriptions',
      description: 'Store, access, and share your medical records and prescriptions securely from anywhere.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Users,
      title: 'Switch Doctors Easily',
      description: 'Not satisfied? Switch to another doctor at any time. Your health, your choice.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Bell,
      title: 'Smart Reminders',
      description: 'Never miss an appointment or medication with intelligent reminder notifications.',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      icon: Award,
      title: 'Loyalty Rewards',
      description: 'Earn points on every booking and redeem them for discounts on future appointments.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    },
    {
      icon: Gift,
      title: 'Exclusive Discounts',
      description: 'Access special offers and discounts on consultations, tests, and treatments.',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50'
    },
    {
      icon: Phone,
      title: 'Click to Call',
      description: 'Connect with doctors instantly via phone. One click to start your consultation.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    },
    {
      icon: Building2,
      title: 'Hospital Integration',
      description: 'Direct connections with hospitals coming soon for seamless healthcare experience.',
      color: 'text-teal-600',
      bgColor: 'bg-teal-50'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your health data is encrypted and protected with industry-leading security.',
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      icon: TrendingUp,
      title: 'Health Tracking',
      description: 'Monitor your health journey with detailed analytics and progress reports.',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50'
    },
    {
      icon: Zap,
      title: 'Instant Confirmation',
      description: 'Get immediate booking confirmations and updates via SMS and email.',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50'
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">
            Everything You Need for
            <span className="text-primary-600"> Better Healthcare</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive features designed to make healthcare accessible, affordable, and convenient
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card hover:scale-105"
            >
              <div className={`${feature.bgColor} ${feature.color} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Value Proposition */}
        <div className="mt-16 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Why Choose MedMap?</h3>
              <p className="text-lg text-primary-50 mb-6">
                We're revolutionizing healthcare by making it as easy as ordering food.
                No more long waits, complicated processes, or scattered records.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Save time with instant bookings</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Save money with loyalty rewards</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Stay organized with digital records</span>
                </li>
                <li className="flex items-center">
                  <span className="mr-3">✓</span>
                  <span>Get expert AI-powered guidance</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold">100%</div>
                <div className="text-primary-100 mt-2">Satisfaction Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold">24/7</div>
                <div className="text-primary-100 mt-2">Support Available</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold">500+</div>
                <div className="text-primary-100 mt-2">Verified Doctors</div>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6">
                <div className="text-4xl font-bold">50K+</div>
                <div className="text-primary-100 mt-2">Happy Patients</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
