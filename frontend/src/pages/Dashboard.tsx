import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Trophy, Wallet, Calendar, ChevronRight, TrendingUp } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import type { Tournament, Wallet as WalletType, ApiResponse } from '../types'

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    DRAFT: 'badge-gray', REGISTRATION_OPEN: 'badge-green', AUCTION_PENDING: 'badge-orange',
    AUCTION_LIVE: 'badge-red', IN_PROGRESS: 'badge-blue', COMPLETED: 'badge-gray',
  }
  const labels: Record<string, string> = {
    DRAFT: 'Draft', REGISTRATION_OPEN: 'Registration Open', AUCTION_PENDING: 'Auction Soon',
    AUCTION_LIVE: 'Auction Live', IN_PROGRESS: 'In Progress', COMPLETED: 'Completed',
  }
  return <span className={map[status] || 'badge-gray'}>{labels[status] || status}</span>
}

export default function Dashboard() {
  const { user } = useAuth()
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [wallet, setWallet] = useState<WalletType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [tRes, wRes] = await Promise.all([
          api.get<ApiResponse<Tournament[]>>('/tournaments'),
          api.get<ApiResponse<WalletType>>('/wallet'),
        ])
        setTournaments(tRes.data.data.slice(0, 6))
        setWallet(wRes.data.data)
      } catch {}
      finally { setLoading(false) }
    }
    load()
  }, [])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Welcome, <span className="text-brand-500">{user?.fullName?.split(' ')[0]}</span> 👋
        </h1>
        <p className="text-slate-500 mt-1 font-medium">Here's your sports dashboard</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="stat-card">
          <Wallet size={20} className="text-brand-500" />
          <div className="stat-value">₹{wallet?.balance?.toFixed(0) ?? '0'}</div>
          <div className="stat-label">Wallet Balance</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#3b82f6' }}>
          <Trophy size={20} className="text-blue-500" />
          <div className="stat-value">{tournaments.length}</div>
          <div className="stat-label">Tournaments</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#10b981' }}>
          <TrendingUp size={20} className="text-emerald-500" />
          <div className="stat-value">—</div>
          <div className="stat-label">Total Points</div>
        </div>
        <div className="stat-card" style={{ borderLeftColor: '#8b5cf6' }}>
          <Calendar size={20} className="text-purple-500" />
          <div className="stat-value">—</div>
          <div className="stat-label">Matches Played</div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { to: '/tournaments', label: 'Browse Tournaments', icon: Trophy, color: 'text-brand-600', bg: 'bg-orange-50 hover:bg-orange-100 border-orange-200' },
          { to: '/wallet', label: 'Top Up Wallet', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50 hover:bg-emerald-100 border-emerald-200' },
          { to: '/profile', label: 'View Stats', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50 hover:bg-blue-100 border-blue-200' },
          { to: '/tournaments', label: 'My Teams', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50 hover:bg-purple-100 border-purple-200' },
        ].map(({ to, label, icon: Icon, color, bg }) => (
          <Link key={label} to={to}
            className={`card flex flex-col items-center gap-2 py-5 text-center ${bg} transition-all hover:shadow-md`}>
            <Icon size={22} className={color} />
            <span className="text-slate-700 text-sm font-bold">{label}</span>
          </Link>
        ))}
      </div>

      {/* Tournaments */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Tournaments</h2>
          <Link to="/tournaments" className="text-brand-600 text-sm hover:text-brand-700 flex items-center gap-1 font-semibold">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        {tournaments.length === 0 ? (
          <div className="card text-center py-12 text-slate-500 border-dashed">
            No tournaments yet. Check back soon!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tournaments.map(t => (
              <Link key={t.id} to={`/tournaments/${t.id}`}
                className="card hover:border-brand-400 hover:shadow-md transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-black text-slate-900 group-hover:text-brand-600 transition-colors">{t.name}</h3>
                    <p className="text-slate-500 text-sm font-medium">{t.sportName.replace('_', ' ')} · {t.level}</p>
                  </div>
                  <StatusBadge status={t.status} />
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
                  <span>📍 {t.city || t.state || 'National'}</span>
                  <span className="text-brand-600 font-bold">₹{t.minRegistrationFee}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
