import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Trophy, Users, Zap, BarChart2, Calendar, MapPin, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { Tournament, Team, ApiResponse } from '../types'

const SPORT_EMOJI: Record<string, string> = {
  CRICKET: '🏏', FOOTBALL: '⚽', TENNIS: '🎾', PICKLEBALL: '🏸', SQUASH: '🎱',
  BADMINTON: '🏸', SWIMMING: '🏊', TABLE_TENNIS: '🏓', CHESS: '♟️'
}

type Tab = 'overview' | 'teams' | 'matches' | 'leaderboard'

export default function TournamentDetail() {
  const { id } = useParams<{ id: string }>()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [teams, setTeams] = useState<Team[]>([])
  const [tab, setTab] = useState<Tab>('overview')
  const [registering, setRegistering] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get<ApiResponse<Tournament>>(`/tournaments/${id}`)
        setTournament(res.data.data)
        if (res.data.data.sportType === 'TEAM') {
          const tRes = await api.get<ApiResponse<Team[]>>(`/tournaments/${id}/teams`)
          setTeams(tRes.data.data)
        }
      } catch { toast.error('Tournament not found') }
      finally { setLoading(false) }
    }
    load()
  }, [id])

  const handleRegister = async () => {
    if (!isAuthenticated) { navigate('/login'); return }
    setRegistering(true)
    try {
      await api.post(`/tournaments/${id}/register`)
      toast.success('Registered successfully!')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Registration failed')
    } finally { setRegistering(false) }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!tournament) return <div className="text-center py-20 text-slate-500 font-medium">Tournament not found</div>

  const t = tournament

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to="/tournaments" className="flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm mb-6 transition-colors font-semibold">
        <ArrowLeft size={14} /> Back to Tournaments
      </Link>

      {/* Header */}
      <div className="card mb-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="text-5xl">{SPORT_EMOJI[t.sportName] || '🏆'}</div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t.name}</h1>
                <p className="text-slate-500 font-medium">{t.sportName.replace('_', ' ')} · {t.sportType} · {t.level}</p>
              </div>
              <span className={`badge ${
                t.status === 'REGISTRATION_OPEN' ? 'badge-green' :
                t.status === 'AUCTION_LIVE' ? 'badge-red' :
                t.status === 'IN_PROGRESS' ? 'badge-blue' : 'badge-gray'
              }`}>{t.status.replace('_', ' ')}</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              <div><div className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-0.5">Location</div><div className="text-slate-900 text-sm font-bold flex items-center gap-1"><MapPin size={11} className="text-brand-500" />{t.city || t.state || 'National'}</div></div>
              <div><div className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-0.5">Min. Fee</div><div className="text-brand-600 text-sm font-black">₹{t.minRegistrationFee}</div></div>
              <div><div className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-0.5">Start Date</div><div className="text-slate-900 text-sm font-bold">{t.startDate}</div></div>
              <div><div className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-0.5">Teams</div><div className="text-slate-900 text-sm font-bold">{t.totalTeams ?? '—'}</div></div>
            </div>

            {t.winnerPrize && (
              <div className="flex gap-4 mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                <span className="text-emerald-700 text-sm font-bold">🥇 Winner: ₹{t.winnerPrize?.toFixed(0)}</span>
                <span className="text-slate-500 text-sm font-medium">🥈 Runner-up: ₹{t.runnerUpPrize?.toFixed(0)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mt-5 pt-5 border-t border-slate-100">
          {t.sportType === 'INDIVIDUAL' && t.status === 'REGISTRATION_OPEN' && (
            <button onClick={handleRegister} disabled={registering} className="btn-primary">
              {registering ? 'Registering...' : `Register (₹${t.minRegistrationFee})`}
            </button>
          )}
          {t.sportType === 'TEAM' && (t.status === 'AUCTION_LIVE' || t.status === 'AUCTION_PENDING') && (
            <Link to={`/tournaments/${id}/auction`} className="btn-primary flex items-center gap-2">
              <Zap size={14} /> {t.status === 'AUCTION_LIVE' ? '🔴 Join Live Auction' : 'View Auction'}
            </Link>
          )}
          {t.sportType === 'TEAM' && t.status !== 'DRAFT' && (
            <Link to={`/tournaments/${id}/open-market`} className="btn-secondary flex items-center gap-2">
              <Users size={14} /> Open Market
            </Link>
          )}
          <Link to={`/leaderboard/${id}`} className="btn-outline flex items-center gap-2">
            <BarChart2 size={14} /> Leaderboard
          </Link>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl">
        {(['overview', 'teams', 'matches', 'leaderboard'] as Tab[]).map(tabName => (
          <button key={tabName} onClick={() => setTab(tabName)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg capitalize transition-all ${
              tab === tabName ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
            }`}>{tabName}</button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <div className="card">
          <h2 className="font-black text-slate-900 mb-3">About</h2>
          <p className="text-slate-500">{t.description || 'No description provided.'}</p>
          {t.auctionStartDate && (
            <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="text-sm text-slate-700 font-medium">🔨 Auction: <span className="font-bold text-slate-900">{new Date(t.auctionStartDate).toLocaleString()}</span> → <span className="font-bold text-slate-900">{new Date(t.auctionEndDate || '').toLocaleString()}</span></p>
            </div>
          )}
        </div>
      )}

      {tab === 'teams' && t.sportType === 'TEAM' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teams.map(team => (
            <div key={team.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-black text-slate-900">{team.displayName}</h3>
                  {team.ownerName && <p className="text-slate-500 text-sm font-medium">Owner: {team.ownerName}</p>}
                </div>
                <span className={`badge ${team.status === 'SOLD' ? 'badge-green' : team.status === 'AVAILABLE' ? 'badge-gray' : 'badge-blue'}`}>
                  {team.status}
                </span>
              </div>
              {team.bidAmount && <p className="text-brand-600 text-sm mt-1 font-bold">Bid: ₹{team.bidAmount}</p>}
              <p className="text-slate-400 text-xs mt-1 font-medium">{team.players.length} players</p>
            </div>
          ))}
          {teams.length === 0 && <div className="col-span-2 card text-center text-slate-500 py-8 border-dashed font-medium">No teams yet</div>}
        </div>
      )}

      {tab === 'teams' && t.sportType !== 'TEAM' && (
        <div className="card text-center py-8 text-slate-500 font-medium">Individual sport — no teams</div>
      )}

      {tab === 'matches' && (
        <div className="card text-center py-8 text-slate-500">
          <Calendar size={32} className="mx-auto mb-2 text-slate-300" />
          <p className="font-medium">Match schedule will appear here</p>
        </div>
      )}

      {tab === 'leaderboard' && (
        <div className="text-center">
          <Link to={`/leaderboard/${id}`} className="btn-primary">View Full Leaderboard</Link>
        </div>
      )}
    </div>
  )
}
