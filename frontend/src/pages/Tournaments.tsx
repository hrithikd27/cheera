import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Trophy, Calendar } from 'lucide-react'
import api from '../services/api'
import type { Tournament, SportName, TournamentLevel, TournamentStatus, ApiResponse } from '../types'

const SPORT_OPTIONS: SportName[] = ['CRICKET', 'FOOTBALL', 'TENNIS', 'PICKLEBALL', 'SQUASH', 'BADMINTON', 'SWIMMING', 'TABLE_TENNIS', 'CHESS']
const LEVEL_OPTIONS: TournamentLevel[] = ['CITY', 'STATE', 'NATIONAL']
const STATUS_OPTIONS: TournamentStatus[] = ['REGISTRATION_OPEN', 'AUCTION_LIVE', 'IN_PROGRESS', 'COMPLETED']

function StatusBadge({ status }: { status: string }) {
  const cls: Record<string, string> = {
    DRAFT: 'badge-gray', REGISTRATION_OPEN: 'badge-green', AUCTION_PENDING: 'badge-orange',
    AUCTION_LIVE: 'badge-red', IN_PROGRESS: 'badge-blue', COMPLETED: 'badge-gray',
  }
  const labels: Record<string, string> = {
    DRAFT: 'Draft', REGISTRATION_OPEN: 'Open', AUCTION_PENDING: 'Auction Soon',
    AUCTION_LIVE: '🔴 Live Auction', IN_PROGRESS: 'In Progress', COMPLETED: 'Completed',
  }
  return <span className={cls[status] || 'badge-gray'}>{labels[status] || status}</span>
}

const SPORT_EMOJI: Record<string, string> = {
  CRICKET: '🏏', FOOTBALL: '⚽', TENNIS: '🎾', PICKLEBALL: '🏸', SQUASH: '🎱',
  BADMINTON: '🏸', SWIMMING: '🏊', TABLE_TENNIS: '🏓', CHESS: '♟️'
}

export default function Tournaments() {
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [filtered, setFiltered] = useState<Tournament[]>([])
  const [search, setSearch] = useState('')
  const [sportFilter, setSportFilter] = useState('')
  const [levelFilter, setLevelFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get<ApiResponse<Tournament[]>>('/tournaments')
      .then(r => { setTournaments(r.data.data); setFiltered(r.data.data) })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let f = tournaments
    if (search) f = f.filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
    if (sportFilter) f = f.filter(t => t.sportName === sportFilter)
    if (levelFilter) f = f.filter(t => t.level === levelFilter)
    if (statusFilter) f = f.filter(t => t.status === statusFilter)
    setFiltered(f)
  }, [search, sportFilter, levelFilter, statusFilter, tournaments])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="section-title">Tournaments</h1>
        <p className="section-subtitle">Find and join tournaments across India</p>
      </div>

      {/* Filters */}
      <div className="card mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search tournaments..." className="input-field pl-9" />
          </div>
          <select value={sportFilter} onChange={e => setSportFilter(e.target.value)} className="input-field">
            <option value="">All Sports</option>
            {SPORT_OPTIONS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
          <select value={levelFilter} onChange={e => setLevelFilter(e.target.value)} className="input-field">
            <option value="">All Levels</option>
            {LEVEL_OPTIONS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field">
            <option value="">All Status</option>
            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto" /></div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-16 border-dashed">
          <Trophy size={40} className="text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500 font-medium">No tournaments found. Try adjusting filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(t => (
            <Link key={t.id} to={`/tournaments/${t.id}`}
              className="card hover:border-brand-400 hover:shadow-lg transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{SPORT_EMOJI[t.sportName] || '🏆'}</div>
                  <div>
                    <h3 className="font-black text-slate-900 group-hover:text-brand-600 transition-colors">{t.name}</h3>
                    <p className="text-slate-500 text-xs font-medium">{t.sportName.replace('_', ' ')} · {t.sportType}</p>
                  </div>
                </div>
                <StatusBadge status={t.status} />
              </div>

              <div className="space-y-2 text-sm text-slate-500">
                <div className="flex items-center justify-between font-medium">
                  <span className="flex items-center gap-1"><span>📍</span>{t.city || t.state || 'National'}</span>
                  <span className="badge-gray">{t.level}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Min. Fee: <span className="text-slate-900 font-bold text-brand-600">₹{t.minRegistrationFee}</span></span>
                  {t.totalTeams && <span className="font-medium">{t.totalTeams} teams</span>}
                </div>
                <div className="flex items-center gap-1 text-xs font-medium">
                  <Calendar size={11} />
                  {t.startDate} → {t.endDate}
                </div>
              </div>

              {t.winnerPrize && (
                <div className="mt-3 pt-3 border-t border-slate-100 flex gap-3 text-xs font-semibold">
                  <span className="text-emerald-600">🥇 ₹{t.winnerPrize?.toFixed(0)}</span>
                  <span className="text-slate-500">🥈 ₹{t.runnerUpPrize?.toFixed(0)}</span>
                </div>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
