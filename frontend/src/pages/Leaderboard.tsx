import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, BarChart2 } from 'lucide-react'
import api from '../services/api'
import type { Leaderboard as LeaderboardType, ApiResponse } from '../types'

export default function Leaderboard() {
  const { id } = useParams<{ id: string }>()
  const [data, setData] = useState<LeaderboardType | null>(null)
  const [tab, setTab] = useState<'team' | 'player'>('team')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get<ApiResponse<LeaderboardType>>(`/leaderboard/${id}`)
      .then(r => setData(r.data.data))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>
  if (!data) return <div className="text-center py-20 text-slate-500 font-medium">Leaderboard not found</div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to={`/tournaments/${id}`} className="flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm mb-6 transition-colors font-semibold">
        <ArrowLeft size={14} /> Back to Tournament
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <BarChart2 size={22} className="text-brand-500" /> Leaderboard
        </h1>
        <p className="text-slate-500 text-sm font-medium">{data.tournamentName}</p>
      </div>

      <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
        {data.teamLeaderboard && (
          <button onClick={() => setTab('team')} className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${tab === 'team' ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>Team Standings</button>
        )}
        <button onClick={() => setTab('player')} className={`px-6 py-2 text-sm font-bold rounded-lg transition-all ${tab === 'player' ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>Player Rankings</button>
      </div>

      {tab === 'team' && data.teamLeaderboard && (
        <div className="card overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="text-left py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">#</th>
                <th className="text-left py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">Team</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">P</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">W</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">D</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">L</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">GD</th>
                <th className="text-center py-3 px-3 text-brand-600 font-black uppercase tracking-wide text-xs">Pts</th>
              </tr>
            </thead>
            <tbody>
              {data.teamLeaderboard.map((entry, i) => (
                <tr key={entry.teamId} className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${i === 0 ? 'bg-orange-50' : ''}`}>
                  <td className="py-3 px-3">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black ${i === 0 ? 'bg-yellow-400 text-yellow-900' : i === 1 ? 'bg-slate-300 text-slate-700' : i === 2 ? 'bg-amber-500 text-white' : 'text-slate-400'}`}>
                      {i < 3 ? ['🥇', '🥈', '🥉'][i] : entry.position}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-black text-slate-900">{entry.teamName}</td>
                  <td className="py-3 px-3 text-center text-slate-700 font-semibold">{entry.matchesPlayed}</td>
                  <td className="py-3 px-3 text-center text-emerald-600 font-bold">{entry.wins}</td>
                  <td className="py-3 px-3 text-center text-slate-500 font-semibold">{entry.draws}</td>
                  <td className="py-3 px-3 text-center text-red-500 font-bold">{entry.losses}</td>
                  <td className="py-3 px-3 text-center text-slate-700 font-semibold">{entry.goalDifference > 0 ? '+' : ''}{entry.goalDifference}</td>
                  <td className="py-3 px-3 text-center font-black text-brand-600 text-base">{entry.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.teamLeaderboard.length === 0 && <p className="text-center py-8 text-slate-500 font-medium">No data yet</p>}
        </div>
      )}

      {tab === 'player' && (
        <div className="card overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="text-left py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">#</th>
                <th className="text-left py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">Player</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">Played</th>
                <th className="text-center py-3 px-3 text-slate-500 font-bold uppercase tracking-wide text-xs">Won</th>
                <th className="text-center py-3 px-3 text-brand-600 font-black uppercase tracking-wide text-xs">Points</th>
              </tr>
            </thead>
            <tbody>
              {(data.playerLeaderboard || []).map((entry, i) => (
                <tr key={entry.playerId} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3">
                    <span className="text-slate-500 text-xs font-bold">{i < 3 ? ['🥇', '🥈', '🥉'][i] : entry.rank}</span>
                  </td>
                  <td className="py-3 px-3">
                    <Link to={`/profile/${entry.playerId}`} className="font-black text-slate-900 hover:text-brand-600 transition-colors">{entry.playerName}</Link>
                    <p className="text-slate-400 text-xs font-medium">@{entry.username}</p>
                  </td>
                  <td className="py-3 px-3 text-center text-slate-700 font-semibold">{entry.matchesPlayed}</td>
                  <td className="py-3 px-3 text-center text-emerald-600 font-bold">{entry.matchesWon}</td>
                  <td className="py-3 px-3 text-center font-black text-brand-600 text-base">{entry.totalPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {(!data.playerLeaderboard || data.playerLeaderboard.length === 0) && <p className="text-center py-8 text-slate-500 font-medium">No player stats yet</p>}
        </div>
      )}
    </div>
  )
}
