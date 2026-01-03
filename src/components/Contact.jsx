import React from 'react'

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600">
            Have a question or feedback? We'd love to hear from you!
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-swiggy-orange focus:border-transparent"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-swiggy-orange focus:border-transparent"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-swiggy-orange focus:border-transparent"
                placeholder="What is this about?"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-swiggy-orange focus:border-transparent resize-none"
                placeholder="Tell us more..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-swiggy-orange hover:bg-swiggy-dark-orange text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              Send Message
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">Other Ways to Reach Us</h3>
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="p-4">
                <div className="text-3xl mb-2">📧</div>
                <div className="text-sm text-gray-600">Email</div>
                <div className="text-sm font-semibold text-gray-800">support@foodapp.com</div>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">📞</div>
                <div className="text-sm text-gray-600">Phone</div>
                <div className="text-sm font-semibold text-gray-800">1800-123-4567</div>
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">💬</div>
                <div className="text-sm text-gray-600">Live Chat</div>
                <div className="text-sm font-semibold text-gray-800">24/7 Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact