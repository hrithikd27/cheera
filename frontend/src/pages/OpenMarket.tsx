import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Users, UserPlus } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { OpenMarketPlayer, Team, Tournament, ApiResponse } from '../types'

export default function OpenMarket() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [players, setPlayers] = useState<OpenMarketPlayer[]>([])
  const [teams, setTeams] = useState<Team[]>([])
  const [myTeam, setMyTeam] = useState<Team | null>(null)
  const [loading, setLoading] = useState(true)
  const [listing, setListing] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const [tRes, pRes, teamsRes] = await Promise.all([
          api.get<ApiResponse<Tournament>>(`/tournaments/${id}`),
          api.get<ApiResponse<OpenMarketPlayer[]>>(`/tournaments/${id}/open-market`),
          api.get<ApiResponse<Team[]>>(`/tournaments/${id}/teams`),
        ])
        setTournament(tRes.data.data)
        setPlayers(pRes.data.data)
        setTeams(teamsRes.data.data)
        const owned = teamsRes.data.data.find(t => t.ownerId === user?.userId)
        setMyTeam(owned || null)
      } catch {}
      finally { setLoading(false) }
    }
    load()
  }, [id, user])

  const listSelf = async () => {
    setListing(true)
    try {
      await api.post(`/tournaments/${id}/open-market/list`)
      toast.success('Listed in open market!')
      const res = await api.get<ApiResponse<OpenMarketPlayer[]>>(`/tournaments/${id}/open-market`)
      setPlayers(res.data.data)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to list')
    } finally { setListing(false) }
  }

  const requestJoin = async (teamId: number) => {
    try {
      await api.post(`/teams/${teamId}/request`)
      toast.success('Join request sent!')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Request failed')
    }
  }

  const invitePlayer = async (playerId: number, teamId: number) => {
    try {
      await api.post(`/teams/${teamId}/invite`, { playerId, registrationFee: null })
      toast.success('Player invited!')
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Invite failed')
    }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Link to={`/tournaments/${id}`} className="flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm mb-6 transition-colors font-semibold">
        <ArrowLeft size={14} /> Back to Tournament
      </Link>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Users size={20} className="text-brand-500" /> Open Market
          </h1>
          <p className="text-slate-500 text-sm font-medium">{tournament?.name} – Available Players</p>
        </div>
        <button onClick={listSelf} disabled={listing} className="btn-outline text-sm flex items-center gap-1">
          <UserPlus size={14} /> {listing ? 'Listing...' : 'List Yourself'}
        </button>
      </div>

      {players.length === 0 ? (
        <div className="card text-center py-12 border-dashed">
          <Users size={40} className="mx-auto mb-3 text-slate-300" />
          <p className="text-slate-500 font-medium">No players in the open market yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {players.map(omp => (
            <div key={omp.id} className="card flex items-center justify-between gap-4 hover:shadow-md transition-shadow">
              <div>
                <div className="font-black text-slate-900">{omp.player.fullName}</div>
                <div className="text-slate-500 text-sm font-medium">@{omp.player.username}</div>
                {omp.player.city && <div className="text-slate-400 text-xs font-medium">📍 {omp.player.city}</div>}
                {omp.preferredTeam && <div className="text-brand-600 text-xs mt-0.5 font-bold">Wants: {omp.preferredTeam.displayName}</div>}
              </div>
              <div className="flex flex-col gap-2">
                {myTeam ? (
                  <button onClick={() => invitePlayer(omp.player.id, myTeam.id)}
                    className="btn-primary text-xs py-1.5 px-3">
                    Invite
                  </button>
                ) : (
                  teams.filter(t => t.status === 'SOLD').map(team => (
                    <button key={team.id} onClick={() => requestJoin(team.id)}
                      className="btn-secondary text-xs py-1.5 px-3">
                      Join {team.displayName}
                    </button>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
