import { Check, X, Zap, Crown, Sparkles } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: 'Free',
      icon: Sparkles,
      price: '0',
      period: 'Forever',
      description: 'Perfect for getting started with basic healthcare needs',
      features: [
        { text: 'Book up to 2 appointments/month', included: true },
        { text: 'Basic AI health assistant', included: true },
        { text: 'Store up to 5 prescriptions', included: true },
        { text: 'Email reminders', included: true },
        { text: 'Standard support', included: true },
        { text: 'Earn 10 points per booking', included: true },
        { text: 'Priority booking', included: false },
        { text: 'Unlimited prescriptions', included: false },
        { text: 'Advanced AI features', included: false },
        { text: 'Video consultations', included: false }
      ],
      buttonText: 'Get Started',
      buttonStyle: 'btn-secondary',
      popular: false,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50'
    },
    {
      name: 'Premium',
      icon: Zap,
      price: '299',
      period: '/month',
      description: 'Best for regular healthcare management and monitoring',
      features: [
        { text: 'Unlimited appointments', included: true },
        { text: 'Advanced AI health assistant', included: true },
        { text: 'Unlimited prescription storage', included: true },
        { text: 'SMS + Email + App reminders', included: true },
        { text: 'Priority support 24/7', included: true },
        { text: 'Earn 50 points per booking', included: true },
        { text: 'Priority booking slots', included: true },
        { text: '20% discount on all consultations', included: true },
        { text: 'Video consultations included', included: true },
        { text: 'Monthly health reports', included: true }
      ],
      buttonText: 'Start Premium',
      buttonStyle: 'btn-primary',
      popular: true,
      color: 'text-primary-600',
      bgColor: 'bg-primary-50'
    },
    {
      name: 'Family',
      icon: Crown,
      price: '599',
      period: '/month',
      description: 'Complete healthcare solution for your entire family',
      features: [
        { text: 'Everything in Premium', included: true },
        { text: 'Up to 5 family members', included: true },
        { text: 'Family health dashboard', included: true },
        { text: 'Dedicated family care manager', included: true },
        { text: 'Pediatric care specialist access', included: true },
        { text: 'Earn 100 points per booking', included: true },
        { text: '30% discount on consultations', included: true },
        { text: 'Free annual health checkups', included: true },
        { text: 'Home visit consultations', included: true },
        { text: 'Emergency priority support', included: true }
      ],
      buttonText: 'Start Family Plan',
      buttonStyle: 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-xl transition-all duration-200',
      popular: false,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    }
  ]

  const addons = [
    {
      title: 'Annual Health Checkup Package',
      price: '₹2,999',
      description: 'Complete body checkup with 50+ tests including blood work, X-rays, and specialist consultations'
    },
    {
      title: 'Mental Health Support',
      price: '₹499/month',
      description: 'Access to licensed therapists and counselors with unlimited chat support'
    },
    {
      title: 'Fitness & Nutrition Plan',
      price: '₹799/month',
      description: 'Personalized diet plans and workout routines from certified professionals'
    }
  ]

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="section-title">
            Choose Your <span className="text-primary-600">Healthcare Plan</span>
          </h1>
          <p className="section-subtitle">
            Flexible pricing to match your healthcare needs. Cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`card relative ${plan.popular ? 'ring-4 ring-primary-500 scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`${plan.bgColor} ${plan.color} w-14 h-14 rounded-full flex items-center justify-center mb-4`}>
                <plan.icon className="h-7 w-7" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <p className="text-gray-600 text-sm mb-6">{plan.description}</p>

              <div className="mb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900">₹{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
              </div>

              <button className={`w-full ${plan.buttonStyle} mb-6`}>
                {plan.buttonText}
              </button>

              <div className="space-y-3">
                {plan.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start space-x-3">
                    {feature.included ? (
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                        <Check className="h-3 w-3 text-green-600" />
                      </div>
                    ) : (
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-0.5">
                        <X className="h-3 w-3 text-gray-400" />
                      </div>
                    )}
                    <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Optional Add-ons</h2>
            <p className="text-gray-600">Enhance your healthcare experience with these services</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {addons.map((addon, idx) => (
              <div key={idx} className="card bg-white border-2 border-gray-200 hover:border-primary-500 transition-colors">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{addon.title}</h3>
                <div className="text-2xl font-bold text-primary-600 mb-3">{addon.price}</div>
                <p className="text-sm text-gray-600 mb-4">{addon.description}</p>
                <button className="w-full btn-secondary text-sm py-2">Add to Plan</button>
              </div>
            ))}
          </div>
        </div>

        {/* Revenue Info */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">For Doctors & Healthcare Providers</h3>
            <p className="text-gray-700 mb-4">
              Join MedMap and expand your practice. Reach thousands of patients actively seeking healthcare services.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mr-2" />
                Zero commission for first 3 months
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mr-2" />
                Only 15% commission thereafter
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mr-2" />
                Featured listing for premium partners
              </li>
            </ul>
            <button className="btn-primary">Partner With Us</button>
          </div>

          <div className="card bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Loyalty Rewards Program</h3>
            <p className="text-gray-700 mb-4">
              Earn points on every booking and redeem them for amazing discounts and benefits.
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mr-2" />
                1 point = ₹1 discount
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mr-2" />
                Bonus points on premium plans
              </li>
              <li className="flex items-center text-sm text-gray-700">
                <Check className="h-4 w-4 text-green-600 mr-2" />
                Referral bonuses: 100 points per referral
              </li>
            </ul>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>

        {/* FAQ */}
        <div className="card bg-white">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">Can I cancel my subscription anytime?</h3>
              <p className="text-gray-600 text-sm">
                Yes, you can cancel your subscription at any time. There are no cancellation fees, and you'll have access to premium features until the end of your billing period.
              </p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h3>
              <p className="text-gray-600 text-sm">
                We accept all major credit/debit cards, UPI, net banking, and digital wallets like Paytm, Google Pay, and PhonePe.
              </p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-semibold text-gray-900 mb-2">Are there any hidden charges?</h3>
              <p className="text-gray-600 text-sm">
                No, the price you see is what you pay. Doctor consultation fees are separate and displayed clearly before booking.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Can I upgrade or downgrade my plan?</h3>
              <p className="text-gray-600 text-sm">
                Yes, you can change your plan at any time. When upgrading, you'll be charged the prorated difference. When downgrading, the change takes effect at the next billing cycle.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
