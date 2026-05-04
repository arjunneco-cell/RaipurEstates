'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi'

export interface FilterState {
  type: string
  status: string
  location: string
  minPrice: string
  maxPrice: string
  bedrooms: string
  sortBy: string
  search: string
}

interface Props {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  totalCount: number
}

const TYPES = [
  { value: '', label: 'All Types' },
  { value: 'plot', label: 'Plots' },
  { value: 'flat', label: 'Flats / Apartments' },
  { value: 'villa', label: 'Villas' },
  { value: 'commercial', label: 'Commercial' },
]

const STATUS_OPTIONS = [
  { value: '', label: 'All Status' },
  { value: 'available', label: 'Available' },
  { value: 'under-construction', label: 'Under Construction' },
]

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
]

const LOCATIONS = [
  '',
  'VIP Road',
  'Shankar Nagar',
  'Telibandha',
  'Avanti Vihar',
  'New Rajendra Nagar',
  'Pachpedi Naka',
  'Fafadih',
  'Ring Road No. 1',
  'Devendra Nagar',
  'Saddu',
]

const PRICE_RANGES = [
  { label: 'Under ₹30 Lakh', min: '', max: '30' },
  { label: '₹30L - ₹60L', min: '30', max: '60' },
  { label: '₹60L - ₹1 Cr', min: '60', max: '100' },
  { label: '₹1 Cr - ₹2 Cr', min: '100', max: '200' },
  { label: 'Above ₹2 Cr', min: '200', max: '' },
]

export default function PropertyFilters({ filters, onFilterChange, totalCount }: Props) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const update = useCallback(
    (key: keyof FilterState, value: string) => {
      onFilterChange({ ...filters, [key]: value })
    },
    [filters, onFilterChange]
  )

  const resetAll = () => {
    onFilterChange({
      type: '',
      status: '',
      location: '',
      minPrice: '',
      maxPrice: '',
      bedrooms: '',
      sortBy: 'newest',
      search: '',
    })
  }

  const activeFiltersCount = [
    filters.type,
    filters.status,
    filters.location,
    filters.minPrice || filters.maxPrice,
    filters.bedrooms,
  ].filter(Boolean).length

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
          Search
        </label>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => update('search', e.target.value)}
          placeholder="Property name or keyword..."
          className="input-luxury w-full text-sm"
        />
      </div>

      {/* Property Type */}
      <div>
        <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-3">
          Property Type
        </label>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t.value}
              onClick={() => update('type', t.value)}
              className={`filter-chip text-xs ${filters.type === t.value ? 'active' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Status */}
      <div>
        <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-3">
          Status
        </label>
        <div className="flex flex-wrap gap-2">
          {STATUS_OPTIONS.map((s) => (
            <button
              key={s.value}
              onClick={() => update('status', s.value)}
              className={`filter-chip text-xs ${filters.status === s.value ? 'active' : ''}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-2">
          Location
        </label>
        <div className="relative">
          <select
            value={filters.location}
            onChange={(e) => update('location', e.target.value)}
            className="input-luxury w-full text-sm appearance-none pr-10"
          >
            <option value="">All Locations</option>
            {LOCATIONS.slice(1).map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-3">
          Price Range
        </label>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((p) => (
            <button
              key={p.label}
              onClick={() => {
                onFilterChange({ ...filters, minPrice: p.min, maxPrice: p.max })
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                filters.minPrice === p.min && filters.maxPrice === p.max
                  ? 'bg-gold/10 text-gold border border-gold/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2 mt-3">
          <input
            type="number"
            value={filters.minPrice}
            onChange={(e) => update('minPrice', e.target.value)}
            placeholder="Min (Lakh)"
            className="input-luxury flex-1 text-xs py-2"
          />
          <input
            type="number"
            value={filters.maxPrice}
            onChange={(e) => update('maxPrice', e.target.value)}
            placeholder="Max (Lakh)"
            className="input-luxury flex-1 text-xs py-2"
          />
        </div>
      </div>

      {/* Bedrooms (for flats/villas) */}
      <div>
        <label className="block text-xs font-semibold text-gold uppercase tracking-wider mb-3">
          Bedrooms
        </label>
        <div className="flex gap-2">
          {['', '1', '2', '3', '4', '5+'].map((b) => (
            <button
              key={b}
              onClick={() => update('bedrooms', b)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all border ${
                filters.bedrooms === b
                  ? 'bg-gold/10 text-gold border-gold/30'
                  : 'text-gray-400 border-dark-border hover:border-gold/20'
              }`}
            >
              {b || 'Any'}
            </button>
          ))}
        </div>
      </div>

      {/* Reset */}
      {activeFiltersCount > 0 && (
        <button
          onClick={resetAll}
          className="w-full py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 text-sm transition-all"
        >
          Clear All Filters ({activeFiltersCount})
        </button>
      )}
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-72 flex-shrink-0">
        <div className="sticky top-24 p-6 rounded-2xl bg-dark-card border border-dark-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-semibold text-white flex items-center gap-2">
              <FiFilter className="w-4 h-4 text-gold" />
              Filters
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 bg-gold text-dark text-xs rounded-full flex items-center justify-center font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </h3>
            <div className="relative">
              <select
                value={filters.sortBy}
                onChange={(e) => update('sortBy', e.target.value)}
                className="text-xs text-gray-400 bg-transparent border border-dark-border rounded-lg px-3 py-1.5 appearance-none pr-7 focus:outline-none focus:border-gold/30"
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s.value} value={s.value} className="bg-dark-card">
                    {s.label}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 w-3 h-3 pointer-events-none" />
            </div>
          </div>
          <FilterContent />
        </div>
      </div>

      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dark-border text-gray-300 hover:border-gold/30 hover:text-gold transition-all text-sm"
          >
            <FiFilter className="w-4 h-4" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="w-5 h-5 bg-gold text-dark text-xs rounded-full flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>
          <div className="relative flex-1">
            <select
              value={filters.sortBy}
              onChange={(e) => update('sortBy', e.target.value)}
              className="w-full text-sm text-gray-400 bg-dark-card border border-dark-border rounded-xl px-4 py-2.5 appearance-none focus:outline-none focus:border-gold/30"
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s.value} value={s.value} className="bg-dark-card">
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <span className="text-xs text-gray-500 whitespace-nowrap">{totalCount} results</span>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-dark/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3 }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-dark-card p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading font-semibold text-white">Filters</h3>
                <button onClick={() => setMobileOpen(false)} className="text-gray-400 hover:text-white">
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <FilterContent />
              <button
                onClick={() => setMobileOpen(false)}
                className="w-full mt-6 py-3 bg-gold text-dark font-semibold rounded-xl"
              >
                Apply Filters
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
