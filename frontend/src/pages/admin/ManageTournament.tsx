import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Plus, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../../services/api'
import type { Tournament, Team, Auction, ApiResponse } from '../../types'

export default function ManageTournament() {
  const { id } = useParams<{ id: string }>()
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [teams, setTeams] = useState<Team[]>([])
  const [auctions, setAuctions] = useState<Auction[]>([])
  const [matches, setMatches] = useState<any[]>([])
  const [tab, setTab] = useState<'teams' | 'auctions' | 'matches'>('teams')
  const [loading, setLoading] = useState(true)

  const [matchForm, setMatchForm] = useState({ team1Id: '', team2Id: '', player1Id: '', player2Id: '', matchDate: '', venue: '', round: '' })
  const [resultForm, setResultForm] = useState<Record<number, { winnerId: string; score1: string; score2: string }>>({})

  useEffect(() => {
    const load = async () => {
      try {
        const [tRes, matchRes] = await Promise.all([
          api.get<ApiResponse<Tournament>>(`/tournaments/${id}`),
          api.get<ApiResponse<any[]>>(`/admin/tournaments/${id}/matches`),
        ])
        setTournament(tRes.data.data)
        setMatches(matchRes.data.data)

        if (tRes.data.data.sportType === 'TEAM') {
          const [teamRes, aRes] = await Promise.all([
            api.get<ApiResponse<Team[]>>(`/tournaments/${id}/teams`),
            api.get<ApiResponse<Auction[]>>(`/tournaments/${id}/auctions`),
          ])
          setTeams(teamRes.data.data)
          setAuctions(aRes.data.data)
        }
      } catch {}
      finally { setLoading(false) }
    }
    load()
  }, [id])

  const closeAuction = async (auctionId: number) => {
    try {
      await api.post(`/admin/auctions/${auctionId}/close`)
      toast.success('Auction closed')
      const res = await api.get<ApiResponse<Auction[]>>(`/tournaments/${id}/auctions`)
      setAuctions(res.data.data)
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed') }
  }

  const scheduleMatch = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const payload: any = {
        matchDate: matchForm.matchDate,
        venue: matchForm.venue,
        round: matchForm.round,
      }
      if (tournament?.sportType === 'TEAM') {
        payload.team1Id = parseInt(matchForm.team1Id)
        payload.team2Id = parseInt(matchForm.team2Id)
      } else {
        payload.player1Id = parseInt(matchForm.player1Id)
        payload.player2Id = parseInt(matchForm.player2Id)
      }
      await api.post(`/admin/tournaments/${id}/matches`, payload)
      toast.success('Match scheduled!')
      const res = await api.get<ApiResponse<any[]>>(`/admin/tournaments/${id}/matches`)
      setMatches(res.data.data)
      setMatchForm({ team1Id: '', team2Id: '', player1Id: '', player2Id: '', matchDate: '', venue: '', round: '' })
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed') }
  }

  const recordResult = async (matchId: number) => {
    const form = resultForm[matchId]
    if (!form) return
    try {
      await api.patch(`/admin/matches/${matchId}/result`, {
        winnerId: parseInt(form.winnerId),
        score1: form.score1 ? parseInt(form.score1) : undefined,
        score2: form.score2 ? parseInt(form.score2) : undefined,
      })
      toast.success('Result recorded!')
      const res = await api.get<ApiResponse<any[]>>(`/admin/tournaments/${id}/matches`)
      setMatches(res.data.data)
    } catch (err: any) { toast.error(err.response?.data?.message || 'Failed') }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/admin" className="flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm mb-6 transition-colors font-semibold">
        <ArrowLeft size={14} /> Back to Admin
      </Link>

      <h1 className="text-2xl font-black text-slate-900 mb-1 tracking-tight">{tournament?.name}</h1>
      <p className="text-slate-500 text-sm mb-6 font-medium">{tournament?.sportName?.replace('_', ' ')} · {tournament?.level} · {tournament?.status?.replace('_', ' ')}</p>

      <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
        {['teams', 'auctions', 'matches'].map(t => (
          <button key={t} onClick={() => setTab(t as any)}
            className={`px-5 py-2 text-sm font-bold rounded-lg capitalize transition-all ${tab === t ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}>{t}</button>
        ))}
      </div>

      {tab === 'teams' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {teams.map(team => (
            <div key={team.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-black text-slate-900">{team.displayName}</h3>
                  <p className="text-slate-500 text-sm font-medium">{team.ownerName || 'No owner'}</p>
                </div>
                <span className={`badge ${team.status === 'SOLD' ? 'badge-green' : 'badge-gray'}`}>{team.status}</span>
              </div>
              {team.bidAmount && <p className="text-brand-600 text-sm mt-1 font-bold">Bid: ₹{team.bidAmount}</p>}
              <p className="text-slate-400 text-xs mt-1 font-medium">{team.players.length} players</p>
            </div>
          ))}
          {teams.length === 0 && <div className="col-span-2 card text-center py-8 text-slate-500 border-dashed font-medium">No teams</div>}
        </div>
      )}

      {tab === 'auctions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {auctions.map(auction => (
            <div key={auction.id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <h3 className="font-black text-slate-900">{auction.teamName}</h3>
                <span className={`badge ${auction.status === 'LIVE' ? 'badge-red' : auction.status === 'COMPLETED' ? 'badge-green' : 'badge-gray'}`}>{auction.status}</span>
              </div>
              <p className="text-slate-500 text-sm font-medium">Current: <span className="text-brand-600 font-black">₹{auction.currentBid}</span></p>
              {auction.currentWinnerName && <p className="text-slate-500 text-sm font-medium">Leader: <span className="text-slate-700 font-bold">{auction.currentWinnerName}</span></p>}
              {auction.status === 'LIVE' && (
                <button onClick={() => closeAuction(auction.id)} className="btn-outline text-xs py-1.5 mt-3">Close Auction</button>
              )}
            </div>
          ))}
          {auctions.length === 0 && <div className="col-span-2 card text-center py-8 text-slate-500 border-dashed font-medium">No auctions</div>}
        </div>
      )}

      {tab === 'matches' && (
        <div className="space-y-5">
          {/* Schedule Form */}
          <div className="card shadow-sm">
            <h2 className="font-black text-slate-900 mb-4 flex items-center gap-2 tracking-tight">
              <Plus size={16} className="text-brand-500" /> Schedule Match
            </h2>
            <form onSubmit={scheduleMatch} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {tournament?.sportType === 'TEAM' ? (<>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Team 1</label>
                    <select value={matchForm.team1Id} onChange={e => setMatchForm(f => ({ ...f, team1Id: e.target.value }))} className="input-field" required>
                      <option value="">Select team 1</option>
                      {teams.map(t => <option key={t.id} value={t.id}>{t.displayName}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Team 2</label>
                    <select value={matchForm.team2Id} onChange={e => setMatchForm(f => ({ ...f, team2Id: e.target.value }))} className="input-field" required>
                      <option value="">Select team 2</option>
                      {teams.map(t => <option key={t.id} value={t.id}>{t.displayName}</option>)}
                    </select>
                  </div>
                </>) : (<>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Player 1 ID</label>
                    <input type="number" value={matchForm.player1Id} onChange={e => setMatchForm(f => ({ ...f, player1Id: e.target.value }))} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Player 2 ID</label>
                    <input type="number" value={matchForm.player2Id} onChange={e => setMatchForm(f => ({ ...f, player2Id: e.target.value }))} className="input-field" required />
                  </div>
                </>)}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Date & Time</label>
                  <input type="datetime-local" value={matchForm.matchDate} onChange={e => setMatchForm(f => ({ ...f, matchDate: e.target.value }))} className="input-field" required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Venue</label>
                  <input type="text" value={matchForm.venue} onChange={e => setMatchForm(f => ({ ...f, venue: e.target.value }))} className="input-field" placeholder="Wankhede Stadium" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1 uppercase tracking-wide">Round</label>
                  <input type="text" value={matchForm.round} onChange={e => setMatchForm(f => ({ ...f, round: e.target.value }))} className="input-field" placeholder="Group Stage / Quarter Final" />
                </div>
              </div>
              <button type="submit" className="btn-primary text-sm">Schedule Match</button>
            </form>
          </div>

          {/* Matches List */}
          <div className="space-y-3">
            {matches.map((m: any) => (
              <div key={m.id} className="card hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-black text-slate-900">
                      {m.team1?.displayName || m.player1?.fullName || `Player ${m.player1?.id}`} vs{' '}
                      {m.team2?.displayName || m.player2?.fullName || `Player ${m.player2?.id}`}
                    </p>
                    <p className="text-slate-400 text-xs font-medium">{m.round} · {m.venue} · {new Date(m.matchDate).toLocaleString()}</p>
                  </div>
                  <span className={`badge ${m.status === 'COMPLETED' ? 'badge-green' : m.status === 'IN_PROGRESS' ? 'badge-blue' : 'badge-gray'}`}>{m.status}</span>
                </div>
                {m.teamWinner && <p className="text-emerald-600 text-sm mt-1 font-bold">Winner: {m.teamWinner.displayName}</p>}
                {m.playerWinner && <p className="text-emerald-600 text-sm mt-1 font-bold">Winner: {m.playerWinner.fullName}</p>}

                {m.status === 'SCHEDULED' && (
                  <div className="mt-3 flex gap-2 items-end">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Winner ID</label>
                      <input type="number" placeholder="Team/Player ID" className="input-field text-sm py-1.5"
                        value={resultForm[m.id]?.winnerId || ''}
                        onChange={e => setResultForm(f => ({ ...f, [m.id]: { ...f[m.id], winnerId: e.target.value } }))} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Score 1</label>
                      <input type="number" placeholder="0" className="input-field text-sm py-1.5 w-16"
                        value={resultForm[m.id]?.score1 || ''}
                        onChange={e => setResultForm(f => ({ ...f, [m.id]: { ...f[m.id], score1: e.target.value } }))} />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wide">Score 2</label>
                      <input type="number" placeholder="0" className="input-field text-sm py-1.5 w-16"
                        value={resultForm[m.id]?.score2 || ''}
                        onChange={e => setResultForm(f => ({ ...f, [m.id]: { ...f[m.id], score2: e.target.value } }))} />
                    </div>
                    <button onClick={() => recordResult(m.id)} className="btn-primary text-sm py-1.5 flex items-center gap-1">
                      <CheckCircle size={14} /> Submit
                    </button>
                  </div>
                )}
              </div>
            ))}
            {matches.length === 0 && <div className="card text-center py-8 text-slate-500 border-dashed font-medium">No matches scheduled</div>}
          </div>
        </div>
      )}
    </div>
  )
}
