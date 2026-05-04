'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useForm } from 'react-hook-form'
import { FaWhatsapp } from 'react-icons/fa'
import { FiPhone, FiMail, FiUser, FiCheckCircle, FiArrowRight } from 'react-icons/fi'
import { toast } from 'react-toastify'

interface FormData {
  name: string
  phone: string
  email: string
  interest: string
}

export default function CTASection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>()

  const onSubmit = async (data: FormData) => {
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
        toast.success('We will contact you within 24 hours!')
      } else {
        toast.error('Something went wrong. Please try WhatsApp.')
      }
    } catch {
      toast.error('Something went wrong. Please call us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section ref={ref} className="py-24 relative overflow-hidden bg-cream-dark">
      {/* Decorative lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-dark uppercase border border-gold/25 rounded-full mb-6 bg-gold/5">
              Free Consultation
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-6 leading-tight">
              Ready to Find Your{' '}
              <span className="text-gold-gradient">Dream Property?</span>
            </h2>
            <p className="text-navy-muted text-lg leading-relaxed mb-8">
              Get a free consultation with our expert consultants. We&apos;ll help you find the
              perfect property that matches your budget and requirements — with zero brokerage fees.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'No registration fee or hidden charges',
                'Expert guidance from search to possession',
                'Legal verification included',
                'Best price guarantee across Raipur',
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <FiCheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-navy-muted text-sm">{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="tel:9993053058"
                className="flex items-center gap-2 px-6 py-3 bg-navy hover:bg-navy-light text-white font-semibold rounded-xl transition-all duration-300 shadow-card text-sm"
              >
                <FiPhone className="w-4 h-4" />
                Call: +91 9993053058
              </a>
              <a
                href="https://wa.me/919993053058?text=Hi, I need a free property consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white border border-warm hover:border-[#25D366]/40 text-navy hover:text-[#25D366] font-semibold rounded-xl transition-all duration-300 text-sm shadow-sm"
              >
                <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="p-8 rounded-3xl bg-white border border-warm shadow-card">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-gold/10 border border-gold/25 rounded-full flex items-center justify-center mx-auto mb-5">
                    <FiCheckCircle className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-navy mb-3">Thank You!</h3>
                  <p className="text-navy-muted text-sm mb-6">
                    We&apos;ve received your enquiry. Our team will contact you within 24 hours.
                  </p>
                  <a
                    href="https://wa.me/919993053058?text=Hi, I just submitted an inquiry on your website"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-xl text-sm"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    Chat for Faster Response
                  </a>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-heading text-2xl font-bold text-navy mb-2">
                    Get Free Consultation
                  </h3>
                  <p className="text-navy-muted text-sm mb-6">
                    Fill in your details and we&apos;ll call you back within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <div className="relative">
                        <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-faint w-4 h-4" />
                        <input
                          {...register('name', { required: 'Name is required' })}
                          placeholder="Your Full Name *"
                          className="input-luxury pl-11 w-full"
                        />
                      </div>
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-faint w-4 h-4" />
                        <input
                          {...register('phone', {
                            required: 'Phone is required',
                            pattern: {
                              value: /^[6-9]\d{9}$/,
                              message: 'Enter valid 10-digit mobile number',
                            },
                          })}
                          placeholder="Mobile Number *"
                          type="tel"
                          className="input-luxury pl-11 w-full"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                      )}
                    </div>

                    <div>
                      <div className="relative">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-navy-faint w-4 h-4" />
                        <input
                          {...register('email')}
                          placeholder="Email Address (Optional)"
                          type="email"
                          className="input-luxury pl-11 w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <select {...register('interest')} className="input-luxury w-full">
                        <option value="">I&apos;m interested in...</option>
                        <option value="plot">Plot</option>
                        <option value="flat">Flat / Apartment</option>
                        <option value="villa">Villa</option>
                        <option value="commercial">Commercial Property</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-gold hover:bg-gold-light disabled:opacity-70 text-dark font-semibold rounded-xl transition-all duration-300 shadow-gold mt-2"
                    >
                      {loading ? (
                        <span className="animate-spin w-5 h-5 border-2 border-dark/30 border-t-dark rounded-full" />
                      ) : (
                        <>
                          Get Free Consultation
                          <FiArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-navy-faint">
                      By submitting, you agree to be contacted by Raipur Estates.
                      <br />
                      We never share your details.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
