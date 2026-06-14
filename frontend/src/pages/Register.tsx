import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { ApiResponse, AuthResponse, City } from '../types'
import EagleLogo from '../components/EagleLogo'

const CITIES: { value: City; label: string }[] = [
  { value: 'MUMBAI', label: 'Mumbai' },
  { value: 'DELHI', label: 'Delhi' },
  { value: 'BENGALURU', label: 'Bengaluru' },
  { value: 'CHENNAI', label: 'Chennai' },
  { value: 'KOLKATA', label: 'Kolkata' },
  { value: 'HYDERABAD', label: 'Hyderabad' },
  { value: 'PUNE', label: 'Pune' },
  { value: 'AHMEDABAD', label: 'Ahmedabad' },
  { value: 'JAIPUR', label: 'Jaipur' },
  { value: 'SURAT', label: 'Surat' },
  { value: 'LUCKNOW', label: 'Lucknow' },
  { value: 'CHANDIGARH', label: 'Chandigarh' },
]

export default function Register() {
  const [form, setForm] = useState({
    fullName: '', username: '', email: '', password: '', phone: '', city: '' as City | ''
  })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const payload = { ...form, city: form.city || undefined, phone: form.phone || undefined }
      const res = await api.post<ApiResponse<AuthResponse>>('/auth/register', payload)
      login(res.data.data)
      toast.success('Welcome to Cheera!')
      navigate('/dashboard')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 hero-gradient sport-stripe">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <EagleLogo size={56} />
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Join Cheera</h1>
          <p className="text-slate-500 mt-1 font-medium">Create your account and start competing</p>
        </div>

        <div className="card shadow-lg border-slate-200">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Full Name</label>
                <input type="text" placeholder="Rahul Sharma" className="input-field"
                  value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Username</label>
                <input type="text" placeholder="rahul27" className="input-field"
                  value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Email</label>
              <input type="email" placeholder="rahul@example.com" className="input-field"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Password</label>
              <input type="password" placeholder="Min. 6 characters" className="input-field"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Phone (optional)</label>
                <input type="tel" placeholder="9876543210" className="input-field"
                  value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">City</label>
                <select className="input-field" value={form.city}
                  onChange={e => setForm({ ...form, city: e.target.value as City })}>
                  <option value="">Select city</option>
                  {CITIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2 text-base">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-slate-500 text-sm">
              Already have an account?{' '}
              <Link to="/login" className="text-brand-600 hover:text-brand-700 font-bold">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
