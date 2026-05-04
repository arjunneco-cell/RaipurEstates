'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  FiHome, FiPlus, FiEdit2, FiTrash2, FiUsers, FiLogOut,
  FiLoader, FiSearch, FiBarChart2, FiMessageSquare, FiMail,
} from 'react-icons/fi'
import { toast } from 'react-toastify'

interface Property {
  _id: string
  title: string
  type: string
  status: string
  price: number
  priceUnit: string
  location: string
  images: string[]
  featured: boolean
  views: number
  createdAt: string
}

interface Lead {
  _id: string
  name: string
  phone: string
  email?: string
  source: string
  status: string
  propertyTitle?: string
  createdAt: string
}

const SAMPLE_PROPERTIES: Property[] = [
  { _id: '1', title: 'Luxurious 3 BHK Villa in Shankar Nagar', type: 'villa', status: 'available', price: 1.8, priceUnit: 'crore', location: 'Shankar Nagar', images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?w=200&q=60'], featured: true, views: 245, createdAt: new Date().toISOString() },
  { _id: '2', title: 'Premium Plot on VIP Road', type: 'plot', status: 'available', price: 85, priceUnit: 'lakh', location: 'VIP Road', images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200&q=60'], featured: true, views: 189, createdAt: new Date().toISOString() },
  { _id: '3', title: 'Modern 2 BHK Flat — Avanti Vihar', type: 'flat', status: 'available', price: 55, priceUnit: 'lakh', location: 'Avanti Vihar', images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=200&q=60'], featured: false, views: 134, createdAt: new Date().toISOString() },
]

const SAMPLE_LEADS: Lead[] = [
  { _id: '1', name: 'Rajesh Kumar', phone: '9876543210', email: 'rajesh@email.com', source: 'contact-form', status: 'new', propertyTitle: 'Villa in Shankar Nagar', createdAt: new Date().toISOString() },
  { _id: '2', name: 'Priya Sharma', phone: '9876543211', source: 'whatsapp', status: 'contacted', createdAt: new Date().toISOString() },
  { _id: '3', name: 'Dinesh Agrawal', phone: '9876543212', source: 'property-inquiry', status: 'converted', propertyTitle: 'Plot on VIP Road', createdAt: new Date().toISOString() },
]

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'properties' | 'leads'>('properties')
  const [properties, setProperties] = useState<Property[]>(SAMPLE_PROPERTIES)
  const [leads, setLeads] = useState<Lead[]>(SAMPLE_LEADS)
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [propsRes, leadsRes] = await Promise.all([
        fetch('/api/properties'),
        fetch('/api/leads'),
      ])
      const propsData = await propsRes.json()
      const leadsData = await leadsRes.json()
      if (propsData.properties?.length > 0) setProperties(propsData.properties)
      if (leadsData.leads?.length > 0) setLeads(leadsData.leads)
    } catch {}
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const deleteProperty = async (id: string) => {
    if (!confirm('Are you sure you want to delete this property?')) return
    try {
      const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' })
      if (res.ok) {
        setProperties((prev) => prev.filter((p) => p._id !== id))
        toast.success('Property deleted')
      }
    } catch {
      toast.error('Failed to delete')
    }
  }

  const updateLeadStatus = async (id: string, status: string) => {
    try {
      await fetch(`/api/leads?id=${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })
      setLeads((prev) => prev.map((l) => l._id === id ? { ...l, status } : l))
      toast.success('Status updated')
    } catch {
      toast.error('Failed to update')
    }
  }

  const stats = {
    totalProperties: properties.length,
    availableProps: properties.filter((p) => p.status === 'available').length,
    newLeads: leads.filter((l) => l.status === 'new').length,
    totalViews: properties.reduce((a, p) => a + p.views, 0),
  }

  const filteredProperties = properties.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()) ||
    p.location.toLowerCase().includes(search.toLowerCase())
  )

  const filteredLeads = leads.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.phone.includes(search)
  )

  return (
    <div className="min-h-screen bg-dark flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark-card border-r border-dark-border flex flex-col">
        <div className="p-6 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gold/10 border border-gold/30 rounded-xl flex items-center justify-center">
              <span className="font-heading font-bold text-gold text-lg">RE</span>
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm">Raipur Estates</p>
              <p className="text-xs text-gray-400">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { label: 'Dashboard', icon: FiBarChart2, tab: null, href: null },
            { label: 'Properties', icon: FiHome, tab: 'properties', href: null },
            { label: 'Leads', icon: FiUsers, tab: 'leads', href: null },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => item.tab && setActiveTab(item.tab as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.tab
                  ? 'bg-gold/10 text-gold border border-gold/20'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-dark-border space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-400 hover:bg-white/5 hover:text-white transition-all"
          >
            <FiHome className="w-4 h-4" />
            View Website
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-red-500/10 transition-all"
          >
            <FiLogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <header className="sticky top-0 z-10 bg-dark/90 backdrop-blur-md border-b border-dark-border px-8 py-5 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-xl font-bold text-white">Dashboard</h1>
            <p className="text-xs text-gray-400">Manage your listings and leads</p>
          </div>
          <Link
            href="/admin/properties/new"
            className="flex items-center gap-2 px-5 py-2.5 bg-gold hover:bg-gold-light text-dark font-semibold rounded-xl text-sm transition-all shadow-gold-sm"
          >
            <FiPlus className="w-4 h-4" />
            Add Property
          </Link>
        </header>

        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Properties', value: stats.totalProperties, icon: FiHome, color: 'text-blue-400' },
              { label: 'Available', value: stats.availableProps, icon: FiHome, color: 'text-green-400' },
              { label: 'New Leads', value: stats.newLeads, icon: FiUsers, color: 'text-gold' },
              { label: 'Total Views', value: stats.totalViews, icon: FiBarChart2, color: 'text-purple-400' },
            ].map((s) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-2xl bg-dark-card border border-dark-border"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-gray-400 text-xs">{s.label}</span>
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                </div>
                <p className={`font-heading text-3xl font-bold ${s.color}`}>{s.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-3 mb-6 border-b border-dark-border pb-4">
            {(['properties', 'leads'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${
                  activeTab === tab
                    ? 'bg-gold/10 text-gold border border-gold/20'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab === 'properties' ? `Properties (${properties.length})` : `Leads (${leads.length})`}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={activeTab === 'properties' ? 'Search properties...' : 'Search leads...'}
              className="input-luxury pl-11 w-full max-w-md text-sm"
            />
          </div>

          {/* Properties Table */}
          {activeTab === 'properties' && (
            <div className="rounded-2xl bg-dark-card border border-dark-border overflow-hidden">
              <table className="w-full admin-table">
                <thead>
                  <tr className="border-b border-dark-border">
                    <th>Property</th>
                    <th className="hidden md:table-cell">Type</th>
                    <th>Price</th>
                    <th className="hidden lg:table-cell">Status</th>
                    <th className="hidden lg:table-cell">Views</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProperties.map((p) => (
                    <tr key={p._id} className="hover:bg-white/2 transition-colors">
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-9 rounded-lg overflow-hidden flex-shrink-0">
                            <Image
                              src={p.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=100&q=60'}
                              alt={p.title}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                          <div>
                            <p className="text-white text-sm font-medium line-clamp-1 max-w-[200px]">{p.title}</p>
                            <p className="text-gray-500 text-xs">{p.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden md:table-cell">
                        <span className="capitalize text-gray-300 text-xs">{p.type}</span>
                      </td>
                      <td>
                        <span className="text-gold text-sm font-semibold">
                          ₹{p.price} {p.priceUnit === 'crore' ? 'Cr' : 'L'}
                        </span>
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className={p.status === 'available' ? 'badge-available' : p.status === 'sold' ? 'badge-sold' : 'badge-construction'}>
                          {p.status}
                        </span>
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className="text-gray-400 text-sm">{p.views}</span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/admin/properties/${p._id}/edit`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gold/10 text-gold hover:bg-gold/20 transition-all"
                          >
                            <FiEdit2 className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => deleteProperty(p._id)}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
                          >
                            <FiTrash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredProperties.length === 0 && (
                <div className="text-center py-12 text-gray-400">No properties found</div>
              )}
            </div>
          )}

          {/* Leads Table */}
          {activeTab === 'leads' && (
            <div className="rounded-2xl bg-dark-card border border-dark-border overflow-hidden">
              <table className="w-full admin-table">
                <thead>
                  <tr className="border-b border-dark-border">
                    <th>Name</th>
                    <th>Phone</th>
                    <th className="hidden md:table-cell">Source</th>
                    <th className="hidden lg:table-cell">Property</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-white/2 transition-colors">
                      <td>
                        <div>
                          <p className="text-white text-sm font-medium">{lead.name}</p>
                          {lead.email && <p className="text-gray-500 text-xs">{lead.email}</p>}
                        </div>
                      </td>
                      <td>
                        <a href={`tel:${lead.phone}`} className="text-gold text-sm hover:text-gold-light">
                          {lead.phone}
                        </a>
                      </td>
                      <td className="hidden md:table-cell">
                        <span className="text-gray-400 text-xs capitalize">{lead.source.replace('-', ' ')}</span>
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className="text-gray-400 text-xs line-clamp-1 max-w-[150px]">
                          {lead.propertyTitle || '—'}
                        </span>
                      </td>
                      <td>
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead._id, e.target.value)}
                          className={`text-xs px-2 py-1 rounded-full border bg-transparent focus:outline-none cursor-pointer ${
                            lead.status === 'new' ? 'text-blue-400 border-blue-500/30' :
                            lead.status === 'contacted' ? 'text-gold border-gold/30' :
                            lead.status === 'converted' ? 'text-green-400 border-green-500/30' :
                            'text-gray-400 border-gray-500/30'
                          }`}
                        >
                          {['new', 'contacted', 'converted', 'closed'].map((s) => (
                            <option key={s} value={s} className="bg-dark-card capitalize">{s}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${lead.phone}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gold/10 text-gold hover:bg-gold/20 transition-all text-xs"
                            title="Call"
                          >
                            📞
                          </a>
                          <a
                            href={`https://wa.me/91${lead.phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition-all text-xs"
                            title="WhatsApp"
                          >
                            💬
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredLeads.length === 0 && (
                <div className="text-center py-12 text-gray-400">No leads found</div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
