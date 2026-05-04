'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import {
  FiPhone, FiMail, FiMapPin, FiUser, FiMessageSquare, FiCheckCircle, FiArrowRight,
} from 'react-icons/fi'
import { FaWhatsapp, FaFacebookF, FaInstagram } from 'react-icons/fa'

interface ContactForm {
  name: string
  phone: string
  email?: string
  subject?: string
  message: string
  interest: string
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>()

  const onSubmit = async (data: ContactForm) => {
    setLoading(true)
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'contact-form' }),
      })
      if (res.ok) {
        setSubmitted(true)
        reset()
        toast.success('Message sent! We\'ll contact you shortly.')
      } else {
        toast.error('Something went wrong. Please call us.')
      }
    } catch {
      toast.error('Network error. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-dark">
      <Navbar />

      {/* Header */}
      <section className="pt-32 pb-16 bg-dark-card relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-20 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase border border-gold/30 rounded-full mb-4">
              Get In Touch
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
              Contact <span className="text-gold-gradient">Raipur Estates</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Have questions? Looking for a property? We&apos;re here to help. Reach us via phone,
              WhatsApp, or fill in the form below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-5">
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                <h3 className="font-heading text-xl font-bold text-white mb-5">Contact Details</h3>
                <div className="space-y-5">
                  <a href="tel:9993053058" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <FiPhone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Phone / WhatsApp</p>
                      <p className="text-white font-medium">+91 9993053058</p>
                    </div>
                  </a>

                  <a href="mailto:raipurestates2026@gmail.com" className="flex items-center gap-4 group">
                    <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                      <FiMail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Email</p>
                      <p className="text-white font-medium text-sm">raipurestates2026@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <FiMapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">Office</p>
                      <p className="text-white font-medium text-sm">Raipur, Chhattisgarh — 492001</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Hours */}
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                <h4 className="font-heading font-bold text-white mb-4">Office Hours</h4>
                <div className="space-y-2 text-sm">
                  {[
                    { day: 'Monday — Friday', time: '9:00 AM — 7:00 PM' },
                    { day: 'Saturday', time: '9:00 AM — 6:00 PM' },
                    { day: 'Sunday', time: '10:00 AM — 4:00 PM' },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span className="text-gray-400">{h.day}</span>
                      <span className="text-white">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social */}
              <div className="p-6 rounded-2xl bg-dark-card border border-dark-border">
                <h4 className="font-heading font-bold text-white mb-4">Connect With Us</h4>
                <div className="space-y-3">
                  <a
                    href="https://wa.me/919993053058"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/5 border border-[#25D366]/20 hover:bg-[#25D366]/10 transition-all group"
                  >
                    <FaWhatsapp className="w-5 h-5 text-[#25D366]" />
                    <span className="text-white text-sm font-medium">WhatsApp Us</span>
                    <FiArrowRight className="w-4 h-4 text-gray-400 ml-auto group-hover:text-[#25D366] transition-colors" />
                  </a>
                  {[
                    { icon: FaFacebookF, label: 'Facebook', color: '#1877F2', href: '#' },
                    { icon: FaInstagram, label: 'Instagram', color: '#E4405F', href: '#' },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-dark-border hover:border-white/20 transition-all group"
                    >
                      <s.icon className="w-5 h-5" style={{ color: s.color }} />
                      <span className="text-white text-sm font-medium">{s.label}</span>
                      <FiArrowRight className="w-4 h-4 text-gray-400 ml-auto" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="p-8 rounded-2xl bg-dark-card border border-dark-border h-full">
                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center py-12"
                  >
                    <div className="w-20 h-20 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center mb-6">
                      <FiCheckCircle className="w-10 h-10 text-gold" />
                    </div>
                    <h3 className="font-heading text-3xl font-bold text-white mb-3">
                      Message Received!
                    </h3>
                    <p className="text-gray-400 text-lg mb-6 max-w-sm">
                      Thank you for contacting Raipur Estates. We&apos;ll get back to you within
                      24 hours.
                    </p>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-3 border border-gold/30 text-gold hover:bg-gold/10 rounded-xl text-sm transition-all"
                      >
                        Send Another
                      </button>
                      <a
                        href="https://wa.me/919993053058"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-xl text-sm font-semibold"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                        Chat Now
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="font-heading text-2xl font-bold text-white mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-gray-400 text-sm mb-7">
                      Fill in the form below and we&apos;ll get back to you as soon as possible.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-gold uppercase tracking-wide mb-2">
                            Full Name *
                          </label>
                          <div className="relative">
                            <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                              {...register('name', { required: 'Name required' })}
                              placeholder="Your Full Name"
                              className="input-luxury pl-11 w-full"
                            />
                          </div>
                          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                        </div>

                        <div>
                          <label className="block text-xs text-gold uppercase tracking-wide mb-2">
                            Phone Number *
                          </label>
                          <div className="relative">
                            <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                              {...register('phone', {
                                required: 'Phone required',
                                pattern: { value: /^[6-9]\d{9}$/, message: 'Invalid number' },
                              })}
                              placeholder="10-digit mobile number"
                              type="tel"
                              className="input-luxury pl-11 w-full"
                            />
                          </div>
                          {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>}
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-gold uppercase tracking-wide mb-2">
                            Email Address
                          </label>
                          <div className="relative">
                            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            <input
                              {...register('email')}
                              placeholder="your@email.com"
                              type="email"
                              className="input-luxury pl-11 w-full"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs text-gold uppercase tracking-wide mb-2">
                            I&apos;m Interested In
                          </label>
                          <select {...register('interest')} className="input-luxury w-full">
                            <option value="">Select Property Type</option>
                            <option value="plot">Plot / Land</option>
                            <option value="flat">Flat / Apartment</option>
                            <option value="villa">Villa / Bungalow</option>
                            <option value="commercial">Commercial Property</option>
                            <option value="other">General Inquiry</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gold uppercase tracking-wide mb-2">
                          Subject
                        </label>
                        <input
                          {...register('subject')}
                          placeholder="Brief subject of your inquiry"
                          className="input-luxury w-full"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-gold uppercase tracking-wide mb-2">
                          Message *
                        </label>
                        <div className="relative">
                          <FiMessageSquare className="absolute left-4 top-4 text-gray-400 w-4 h-4" />
                          <textarea
                            {...register('message', { required: 'Message required' })}
                            rows={5}
                            placeholder="Tell us your requirements — budget, location preference, property type..."
                            className="input-luxury pl-11 w-full resize-none"
                          />
                        </div>
                        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 py-4 bg-gold hover:bg-gold-light disabled:opacity-70 text-dark font-bold rounded-xl transition-all shadow-gold"
                      >
                        {loading ? (
                          <span className="w-5 h-5 border-2 border-dark/30 border-t-dark rounded-full animate-spin" />
                        ) : (
                          <>
                            Send Message
                            <FiArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl overflow-hidden border border-dark-border h-80 bg-dark-card relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118244.36780671987!2d81.5728408!3d21.2513844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dda59d8f6cbf%3A0x26aad4a5fa6fc22c!2sRaipur%2C%20Chhattisgarh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Raipur Estates Location"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
