import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, Trophy } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../../services/api'
import type { ApiResponse, Tournament, SportName, TournamentLevel } from '../../types'

const SPORTS: SportName[] = ['CRICKET', 'FOOTBALL', 'TENNIS', 'PICKLEBALL', 'SQUASH', 'BADMINTON', 'SWIMMING', 'TABLE_TENNIS', 'CHESS']
const TEAM_SPORTS = ['CRICKET', 'FOOTBALL']
const LEVELS: TournamentLevel[] = ['CITY', 'STATE', 'NATIONAL']
const CITIES = ['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Chandigarh']
const STATES = ['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Telangana', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Punjab']

export default function CreateTournament() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    sportName: '' as SportName | '',
    level: 'CITY' as TournamentLevel,
    city: '',
    state: '',
    minRegistrationFee: '',
    totalTeams: '',
    registrationDeadline: '',
    auctionStartDate: '',
    auctionEndDate: '',
    startDate: '',
    endDate: '',
    description: '',
  })

  const isTeamSport = TEAM_SPORTS.includes(form.sportName)

  const set = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.sportName) { toast.error('Select a sport'); return }
    setLoading(true)
    try {
      const payload: any = {
        ...form,
        minRegistrationFee: parseFloat(form.minRegistrationFee),
        totalTeams: isTeamSport && form.totalTeams ? parseInt(form.totalTeams) : undefined,
        city: form.level === 'CITY' ? form.city : undefined,
        state: form.level === 'STATE' ? form.state : undefined,
        auctionStartDate: form.auctionStartDate || undefined,
        auctionEndDate: form.auctionEndDate || undefined,
        registrationDeadline: form.registrationDeadline || undefined,
      }
      await api.post<ApiResponse<Tournament>>('/admin/tournaments', payload)
      toast.success('Tournament created!')
      navigate('/admin')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Create failed')
    } finally { setLoading(false) }
  }

  const sectionLabel = (text: string) => (
    <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest flex items-center gap-2 mb-0">
      <span className="w-1 h-4 bg-brand-500 rounded-full inline-block" />
      {text}
    </h2>
  )

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link to="/admin" className="flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm mb-6 transition-colors font-semibold">
        <ArrowLeft size={14} /> Back to Admin
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-brand-500 rounded-xl flex items-center justify-center shadow-md">
          <Trophy size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Create Tournament</h1>
          <p className="text-slate-500 text-sm font-medium">Set up a new Cheera tournament</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="card space-y-4 shadow-sm">
          {sectionLabel('Basic Info')}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Tournament Name</label>
            <input value={form.name} onChange={e => set('name', e.target.value)}
              placeholder="Mumbai Cricket Premier 2025" className="input-field" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Sport</label>
              <select value={form.sportName} onChange={e => set('sportName', e.target.value)} className="input-field" required>
                <option value="">Select sport</option>
                {SPORTS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Level</label>
              <select value={form.level} onChange={e => set('level', e.target.value)} className="input-field">
                {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>

          {form.level === 'CITY' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">City</label>
              <select value={form.city} onChange={e => set('city', e.target.value)} className="input-field" required>
                <option value="">Select city</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          )}
          {form.level === 'STATE' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">State</label>
              <select value={form.state} onChange={e => set('state', e.target.value)} className="input-field" required>
                <option value="">Select state</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Description (optional)</label>
            <textarea value={form.description} onChange={e => set('description', e.target.value)}
              placeholder="Tell players about this tournament..." rows={2} className="input-field resize-none" />
          </div>
        </div>

        <div className="card space-y-4 shadow-sm">
          {sectionLabel('Fees & Teams')}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Minimum Registration Fee (₹)</label>
              <input type="number" value={form.minRegistrationFee} onChange={e => set('minRegistrationFee', e.target.value)}
                placeholder="5000" min="1" className="input-field" required />
              <p className="text-slate-400 text-xs mt-1 font-medium">Max bid = 3x this. Player fee max = 0.7x this.</p>
            </div>
            {isTeamSport && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Number of Teams</label>
                <input type="number" value={form.totalTeams} onChange={e => set('totalTeams', e.target.value)}
                  placeholder="8" min="2" className="input-field" />
              </div>
            )}
          </div>
        </div>

        <div className="card space-y-4 shadow-sm">
          {sectionLabel('Dates')}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Tournament Start</label>
              <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Tournament End</label>
              <input type="date" value={form.endDate} onChange={e => set('endDate', e.target.value)} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Registration Deadline</label>
              <input type="date" value={form.registrationDeadline} onChange={e => set('registrationDeadline', e.target.value)} className="input-field" />
            </div>
          </div>
          {isTeamSport && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Auction Start</label>
                <input type="datetime-local" value={form.auctionStartDate} onChange={e => set('auctionStartDate', e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Auction End</label>
                <input type="datetime-local" value={form.auctionEndDate} onChange={e => set('auctionEndDate', e.target.value)} className="input-field" />
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <Link to="/admin" className="btn-secondary flex-1 text-center">Cancel</Link>
          <button type="submit" disabled={loading} className="btn-primary flex-1">
            {loading ? 'Creating...' : 'Create Tournament'}
          </button>
        </div>
      </form>
    </div>
  )
}
