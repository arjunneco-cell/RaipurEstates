'use client'

import { motion } from 'framer-motion'
import { FiAlertCircle } from 'react-icons/fi'

const offers = [
  '🏠 Limited Time: 5 New Plots Available in VIP Road — Book Now!',
  '🔥 Exclusive Launch: 2 & 3 BHK Flats Starting ₹45 Lakh — Last Few Units!',
  '✨ Commercial Space in Prime Location — Special Pre-Launch Price!',
  '🎯 Free Property Consultation — No Fees, No Obligations',
  '🏡 Villa Projects in Ring Road Area — Early Bird Discount Up to 10%!',
  '📞 Call Now for Exclusive Deals: +91 9993053058',
]

export default function UrgencyBanner() {
  const doubled = [...offers, ...offers]

  return (
    <div className="bg-navy border-y border-navy-light/20 py-3 overflow-hidden relative">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-navy to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-navy to-transparent z-10" />

      {/* HOT DEALS label */}
      <div className="absolute left-0 top-0 bottom-0 z-20 hidden sm:flex items-center">
        <div className="bg-gold px-4 h-full flex items-center gap-2 text-dark font-semibold text-xs tracking-wide">
          <FiAlertCircle className="w-3.5 h-3.5" />
          HOT DEALS
        </div>
      </div>

      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, '-50%'] }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{ paddingLeft: '130px' }}
      >
        {doubled.map((offer, i) => (
          <span key={i} className="inline-flex items-center mx-8">
            <span className="text-sm text-white/70">{offer}</span>
            <span className="mx-8 text-gold/40">|</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
