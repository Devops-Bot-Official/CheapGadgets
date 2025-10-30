import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

interface ContactFormState {
  name: string
  email: string
  message: string
}

const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormState>({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate async send
    setTimeout(() => {
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }, 800)
  }

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm flex flex-col md:flex-row gap-6">
        <div className="md:w-1/2">
          <h1 className="text-2xl font-semibold">Contact Us</h1>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Have a question? Send us a message or use the contact details below.</p>

          <dl className="mt-4 space-y-3 text-sm text-gray-700 dark:text-gray-300">
            <div className="flex items-start gap-3">
              <span className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <Mail size={18} />
              </span>
              <div>
                <dt className="font-medium">Email</dt>
                <dd className="text-xs">support@example.com</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <Phone size={18} />
              </span>
              <div>
                <dt className="font-medium">Phone</dt>
                <dd className="text-xs">+1 (555) 123-4567</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <MapPin size={18} />
              </span>
              <div>
                <dt className="font-medium">Address</dt>
                <dd className="text-xs">123 Market St, Example City, EX 12345</dd>
              </div>
            </div>
          </dl>

          <div className="mt-4">
            <img
              src="https://picsum.photos/seed/contact-1/800/600"
              alt="Contact illustration"
              className="w-full rounded-lg shadow-sm object-cover max-h-48"
            />
          </div>
        </div>

        <div className="md:w-1/2">
          <form onSubmit={handleSubmit} className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-3">
            <label className="block">
              <span className="text-sm font-medium">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
                placeholder="Your name"
                aria-label="Name"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Email</span>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                type="email"
                className="mt-1 block w-full rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
                placeholder="you@example.com"
                aria-label="Email"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                className="mt-1 block w-full rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
                placeholder="Write your message..."
                aria-label="Message"
              />
            </label>

            <div className="flex items-center justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
                aria-live="polite"
              >
                <Send size={16} />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="text-sm text-green-600 dark:text-green-400">Thanks — we'll get back to you soon.</p>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
