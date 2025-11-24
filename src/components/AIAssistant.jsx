import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, AlertCircle, Heart, Thermometer, Activity } from 'lucide-react'

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hello! I'm your AI Health Assistant. I can help you with symptom analysis, health advice, and doctor recommendations. How can I help you today?"
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const quickActions = [
    { icon: Thermometer, text: 'I have a fever', color: 'bg-red-50 text-red-600' },
    { icon: Heart, text: 'Chest pain concern', color: 'bg-pink-50 text-pink-600' },
    { icon: Activity, text: 'General checkup', color: 'bg-blue-50 text-blue-600' },
    { icon: AlertCircle, text: 'Need doctor recommendation', color: 'bg-yellow-50 text-yellow-600' }
  ]

  const generateResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase()

    // Symptom-based responses
    if (lowerMessage.includes('fever') || lowerMessage.includes('temperature')) {
      return {
        content: "I understand you have a fever. Here's what I recommend:\n\n1. Monitor your temperature regularly\n2. Stay hydrated - drink plenty of water\n3. Rest adequately\n4. Take fever-reducing medication if needed (consult dosage)\n\nIf fever persists above 103°F or lasts more than 3 days, please consult a General Physician immediately.\n\nWould you like me to help you book an appointment with a doctor?",
        suggestions: ['Book appointment', 'More about fever', 'Emergency signs']
      }
    }

    if (lowerMessage.includes('headache') || lowerMessage.includes('head pain')) {
      return {
        content: "Headaches can have various causes. Here are some tips:\n\n1. Rest in a quiet, dark room\n2. Stay hydrated\n3. Apply a cold compress\n4. Avoid screen time\n5. Practice relaxation techniques\n\nIf you experience severe headaches, vision changes, or neck stiffness, please see a Neurologist.\n\nRecommended specialists: Dr. Vikram Singh (Neurologist)",
        suggestions: ['Book with Neurologist', 'Headache triggers', 'Prevention tips']
      }
    }

    if (lowerMessage.includes('chest pain') || lowerMessage.includes('heart')) {
      return {
        content: "⚠️ Chest pain requires immediate attention!\n\nIf you're experiencing:\n- Severe chest pain\n- Pain radiating to arm/jaw\n- Shortness of breath\n- Sweating or nausea\n\nPlease call emergency services (108) immediately!\n\nFor mild discomfort or follow-up, I recommend consulting a Cardiologist.\n\nRecommended: Dr. Sarah Johnson (Cardiologist, 4.9★)",
        suggestions: ['Call Emergency', 'Book Cardiologist', 'Heart health tips']
      }
    }

    if (lowerMessage.includes('skin') || lowerMessage.includes('rash') || lowerMessage.includes('acne')) {
      return {
        content: "For skin concerns, I recommend:\n\n1. Keep the area clean and dry\n2. Avoid scratching or picking\n3. Use gentle, fragrance-free products\n4. Stay hydrated\n5. Avoid sun exposure if irritated\n\nA Dermatologist can provide specialized care for persistent issues.\n\nRecommended: Dr. Rajesh Kumar (Dermatologist, 4.8★, Available Tomorrow)",
        suggestions: ['Book Dermatologist', 'Skin care tips', 'Common conditions']
      }
    }

    if (lowerMessage.includes('child') || lowerMessage.includes('kid') || lowerMessage.includes('baby')) {
      return {
        content: "For children's health concerns, it's best to consult a Pediatrician who specializes in child care.\n\nCommon pediatric concerns:\n- Vaccinations\n- Growth monitoring\n- Childhood illnesses\n- Developmental milestones\n\nRecommended: Dr. Priya Sharma (Pediatrician, 4.9★, 10 years experience)",
        suggestions: ['Book Pediatrician', 'Vaccination schedule', 'Child health tips']
      }
    }

    if (lowerMessage.includes('doctor') || lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
      return {
        content: "I can help you find the right doctor! We have 500+ verified doctors across all specialties.\n\nPopular specialties:\n- General Physician\n- Cardiologist\n- Dermatologist\n- Pediatrician\n- Orthopedic\n- Gynecologist\n\nWhat type of doctor are you looking for?",
        suggestions: ['View all doctors', 'General Physician', 'Specialists']
      }
    }

    // Default response
    return {
      content: "I'm here to help with your health concerns! I can assist with:\n\n✓ Symptom analysis\n✓ Health advice and tips\n✓ Doctor recommendations\n✓ Appointment booking\n✓ General health questions\n\nPlease describe your symptoms or concerns, and I'll provide personalized guidance.",
      suggestions: ['Common symptoms', 'Find a doctor', 'Health tips']
    }
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(() => {
      const response = generateResponse(input)
      const assistantMessage = {
        role: 'assistant',
        content: response.content,
        suggestions: response.suggestions
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleQuickAction = (text) => {
    setInput(text)
  }

  const handleSuggestion = (suggestion) => {
    setInput(suggestion)
  }

  return (
    <section className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-primary-600 to-secondary-600 p-3 rounded-full">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="section-title">AI Health Assistant</h1>
          <p className="section-subtitle">
            Get instant health advice powered by advanced AI. Available 24/7 for your health queries.
          </p>
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-3">Quick actions:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickAction(action.text)}
                  className={`${action.color} p-4 rounded-lg hover:scale-105 transition-transform text-left`}
                >
                  <action.icon className="h-6 w-6 mb-2" />
                  <p className="text-sm font-medium">{action.text}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Chat Container */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Messages */}
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message, idx) => (
              <div key={idx}>
                <div
                  className={`flex items-start space-x-3 ${
                    message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      message.role === 'assistant'
                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600'
                        : 'bg-gray-600'
                    }`}
                  >
                    {message.role === 'assistant' ? (
                      <Bot className="h-6 w-6 text-white" />
                    ) : (
                      <User className="h-6 w-6 text-white" />
                    )}
                  </div>
                  <div
                    className={`flex-1 px-4 py-3 rounded-lg whitespace-pre-line ${
                      message.role === 'assistant'
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-primary-600 text-white'
                    }`}
                  >
                    {message.content}
                  </div>
                </div>

                {/* Suggestions */}
                {message.suggestions && (
                  <div className="ml-13 mt-2 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion, sIdx) => (
                      <button
                        key={sIdx}
                        onClick={() => handleSuggestion(suggestion)}
                        className="px-3 py-1 bg-white border-2 border-primary-200 text-primary-600 rounded-full text-sm hover:bg-primary-50 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 flex items-center justify-center">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div className="bg-gray-100 px-4 py-3 rounded-lg">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t bg-gray-50 p-4">
            <div className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Describe your symptoms or ask a health question..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
                className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="h-5 w-5" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              ⚠️ This AI assistant provides general health information only. For medical emergencies, call 108 immediately.
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-yellow-800">
              <p className="font-semibold mb-1">Medical Disclaimer</p>
              <p>
                This AI assistant provides general health information and should not replace professional medical advice.
                Always consult with qualified healthcare providers for diagnosis and treatment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
