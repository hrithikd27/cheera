import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Trophy, Settings } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../../services/api'
import type { Tournament, ApiResponse, TournamentStatus } from '../../types'

const STATUS_FLOW: TournamentStatus[] = ['DRAFT', 'REGISTRATION_OPEN', 'AUCTION_PENDING', 'AUCTION_LIVE', 'IN_PROGRESS', 'COMPLETED']

function StatusBadge({ status }: { status: string }) {
  const cls: Record<string, string> = {
    DRAFT: 'badge-gray', REGISTRATION_OPEN: 'badge-green', AUCTION_PENDING: 'badge-orange',
    AUCTION_LIVE: 'badge-red', IN_PROGRESS: 'badge-blue', COMPLETED: 'badge-gray',
  }
  return <span className={cls[status] || 'badge-gray'}>{status.replace('_', ' ')}</span>
}

export default function AdminDashboard() {
  const [tournaments, setTournaments] = useState<Tournament[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<number | null>(null)

  const load = async () => {
    try {
      const res = await api.get<ApiResponse<Tournament[]>>('/admin/tournaments')
      setTournaments(res.data.data)
    } catch {}
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id: number, status: TournamentStatus) => {
    setUpdating(id)
    try {
      await api.patch(`/admin/tournaments/${id}/status?status=${status}`)
      toast.success(`Status updated to ${status.replace('_', ' ')}`)
      await load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Update failed')
    } finally { setUpdating(null) }
  }

  const getNextStatus = (current: TournamentStatus): TournamentStatus | null => {
    const idx = STATUS_FLOW.indexOf(current)
    return idx < STATUS_FLOW.length - 1 ? STATUS_FLOW[idx + 1] : null
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage tournaments, auctions, and matches</p>
        </div>
        <Link to="/admin/tournaments/create" className="btn-primary flex items-center gap-2 shadow-sm">
          <Plus size={16} /> Create Tournament
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tournaments', value: tournaments.length },
          { label: 'Active', value: tournaments.filter(t => t.status === 'IN_PROGRESS').length },
          { label: 'Live Auctions', value: tournaments.filter(t => t.status === 'AUCTION_LIVE').length },
          { label: 'Completed', value: tournaments.filter(t => t.status === 'COMPLETED').length },
        ].map(stat => (
          <div key={stat.label} className="stat-card">
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tournaments */}
      <div>
        <h2 className="text-xl font-black text-slate-900 mb-4 tracking-tight">All Tournaments</h2>
        {tournaments.length === 0 ? (
          <div className="card text-center py-12 border-dashed">
            <Trophy size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-slate-500 font-medium">No tournaments yet. <Link to="/admin/tournaments/create" className="text-brand-600 font-bold">Create one →</Link></p>
          </div>
        ) : (
          <div className="space-y-3">
            {tournaments.map(t => {
              const nextStatus = getNextStatus(t.status)
              return (
                <div key={t.id} className="card flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-black text-slate-900">{t.name}</h3>
                      <StatusBadge status={t.status} />
                    </div>
                    <p className="text-slate-500 text-sm font-medium">{t.sportName.replace('_', ' ')} · {t.level} · {t.city || t.state || 'National'}</p>
                    <p className="text-slate-400 text-xs font-medium">₹{t.minRegistrationFee} min fee · {t.totalTeams ?? '—'} teams · {t.startDate}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {nextStatus && (
                      <button
                        onClick={() => updateStatus(t.id, nextStatus)}
                        disabled={updating === t.id}
                        className="btn-outline text-xs py-1.5 px-3 whitespace-nowrap"
                      >
                        {updating === t.id ? '...' : `→ ${nextStatus.replace('_', ' ')}`}
                      </button>
                    )}
                    <Link to={`/admin/tournaments/${t.id}/manage`}
                      className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1">
                      <Settings size={12} /> Manage
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
