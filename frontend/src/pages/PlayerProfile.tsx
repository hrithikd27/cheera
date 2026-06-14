import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { PlayerStats, ApiResponse } from '../types'

function StatBox({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 text-center">
      <div className="text-xl font-black text-slate-900">{value}</div>
      <div className="text-slate-500 text-xs mt-0.5 font-medium uppercase tracking-wide">{label}</div>
    </div>
  )
}

function SportStatsBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
      <p className="text-xs text-brand-600 font-black mb-2 uppercase tracking-wide">{label}</p>
      <div className="grid grid-cols-3 gap-2 text-xs">{children}</div>
    </div>
  )
}

function StatPair({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <span className="text-slate-400 font-medium">{label}: </span>
      <span className="text-slate-900 font-bold">{value}</span>
    </div>
  )
}

export default function PlayerProfile() {
  const { id } = useParams<{ id: string }>()
  const { user: authUser } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [stats, setStats] = useState<PlayerStats[]>([])
  const [loading, setLoading] = useState(true)

  const userId = id || authUser?.userId

  useEffect(() => {
    if (!userId) return
    const load = async () => {
      try {
        const [pRes, sRes] = await Promise.all([
          api.get<ApiResponse<any>>(`/users/${userId}`),
          api.get<ApiResponse<PlayerStats[]>>(`/stats/player/${userId}`),
        ])
        setProfile(pRes.data.data)
        setStats(sRes.data.data)
      } catch {}
      finally { setLoading(false) }
    }
    load()
  }, [userId])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!profile) return <div className="text-center py-20 text-slate-500 font-medium">Profile not found</div>

  const totalMatches = stats.reduce((a, s) => a + s.matchesPlayed, 0)
  const totalWins = stats.reduce((a, s) => a + s.matchesWon, 0)
  const totalPoints = stats.reduce((a, s) => a + s.totalPoints, 0)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="card mb-6 shadow-sm">
        <div className="flex items-start gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-brand-700 rounded-2xl flex items-center justify-center text-2xl font-black text-white flex-shrink-0 shadow-lg">
            {profile.fullName?.[0] || 'P'}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">{profile.fullName}</h1>
            <p className="text-slate-500 font-medium">@{profile.username}</p>
            {profile.city && <p className="text-slate-400 text-sm mt-0.5 font-medium">📍 {profile.city} · {profile.state}</p>}
          </div>
          {profile.role === 'ADMIN' && <span className="badge-orange">Admin</span>}
        </div>

        <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-slate-100">
          <StatBox label="Matches Played" value={totalMatches} />
          <StatBox label="Wins" value={totalWins} />
          <StatBox label="Total Points" value={totalPoints} />
        </div>
      </div>

      {/* Tournament Stats */}
      {stats.length === 0 ? (
        <div className="card text-center py-10 border-dashed">
          <TrendingUp size={32} className="mx-auto mb-2 text-slate-300" />
          <p className="text-slate-500 font-medium">No tournament stats yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Tournament Stats</h2>
          {stats.map(s => (
            <div key={s.id} className="card shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-black text-slate-900">{s.tournamentName}</h3>
                  <p className="text-slate-500 text-sm font-medium">{s.sportName.replace('_', ' ')}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-brand-600">{s.totalPoints}</div>
                  <div className="text-slate-400 text-xs font-semibold uppercase tracking-wide">points</div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 mb-3">
                <StatBox label="Played" value={s.matchesPlayed} />
                <StatBox label="Won" value={s.matchesWon} />
                <StatBox label="Lost" value={s.matchesLost} />
                <StatBox label="Drawn" value={s.matchesDrawn} />
              </div>

              {s.cricketStats && (
                <SportStatsBlock label="🏏 Cricket Stats">
                  <StatPair label="Runs" value={s.cricketStats.runsScored} />
                  <StatPair label="Wickets" value={s.cricketStats.wicketsTaken} />
                  <StatPair label="Fifties" value={s.cricketStats.fifties} />
                  <StatPair label="Hundreds" value={s.cricketStats.hundreds} />
                  <StatPair label="Sixes" value={s.cricketStats.sixes} />
                  <StatPair label="Catches" value={s.cricketStats.catches} />
                </SportStatsBlock>
              )}

              {s.footballStats && (
                <SportStatsBlock label="⚽ Football Stats">
                  <StatPair label="Goals" value={s.footballStats.goals} />
                  <StatPair label="Assists" value={s.footballStats.assists} />
                  <StatPair label="Yellow" value={s.footballStats.yellowCards} />
                </SportStatsBlock>
              )}

              {s.racquetStats && (
                <SportStatsBlock label="🎾 Racquet Stats">
                  <StatPair label="Sets Won" value={s.racquetStats.setsWon} />
                  <StatPair label="Aces" value={s.racquetStats.aces} />
                  <StatPair label="Winners" value={s.racquetStats.winners} />
                </SportStatsBlock>
              )}

              {s.chessStats && (
                <SportStatsBlock label="♟️ Chess Stats">
                  <StatPair label="ELO" value={s.chessStats.eloRating} />
                  <StatPair label="Wins" value={s.chessStats.wins} />
                  <StatPair label="Draws" value={s.chessStats.draws} />
                </SportStatsBlock>
              )}

              {s.swimmingStats && (
                <SportStatsBlock label="🏊 Swimming Stats">
                  <StatPair label="Best" value={`${s.swimmingStats.bestTimeSeconds}s`} />
                  <StatPair label="Golds" value={s.swimmingStats.goldMedals} />
                  <StatPair label="Stroke" value={s.swimmingStats.stroke} />
                </SportStatsBlock>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
