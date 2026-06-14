import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Clock, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import type { Auction, Tournament, ApiResponse } from '../types'

function CountdownTimer({ endTime }: { endTime?: string }) {
  const [timeLeft, setTimeLeft] = useState('')

  useEffect(() => {
    if (!endTime) return
    const update = () => {
      const diff = new Date(endTime).getTime() - Date.now()
      if (diff <= 0) { setTimeLeft('Ended'); return }
      const h = Math.floor(diff / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      setTimeLeft(`${h > 0 ? h + 'h ' : ''}${m}m ${s}s`)
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [endTime])

  return <span className="font-mono font-bold text-brand-600">{timeLeft || '—'}</span>
}

export default function AuctionRoom() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const [tournament, setTournament] = useState<Tournament | null>(null)
  const [auctions, setAuctions] = useState<Auction[]>([])
  const [bidAmounts, setBidAmounts] = useState<Record<number, string>>({})
  const [placing, setPlacing] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const load = async () => {
    try {
      const [tRes, aRes] = await Promise.all([
        api.get<ApiResponse<Tournament>>(`/tournaments/${id}`),
        api.get<ApiResponse<Auction[]>>(`/tournaments/${id}/auctions`),
      ])
      setTournament(tRes.data.data)
      setAuctions(aRes.data.data)
    } catch {}
    finally { setLoading(false) }
  }

  useEffect(() => {
    load()
    pollRef.current = setInterval(load, 3000)
    return () => { if (pollRef.current) clearInterval(pollRef.current) }
  }, [id])

  const placeBid = async (auctionId: number) => {
    const amount = parseFloat(bidAmounts[auctionId] || '0')
    if (!amount || amount <= 0) { toast.error('Enter a valid bid amount'); return }
    setPlacing(auctionId)
    try {
      await api.post<ApiResponse<Auction>>(`/auctions/${auctionId}/bid`, { amount })
      toast.success('Bid placed!')
      setBidAmounts(prev => ({ ...prev, [auctionId]: '' }))
      await load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Bid failed')
    } finally { setPlacing(null) }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>

  const liveAuctions = auctions.filter(a => a.status === 'LIVE')
  const otherAuctions = auctions.filter(a => a.status !== 'LIVE')

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to={`/tournaments/${id}`} className="flex items-center gap-1 text-slate-500 hover:text-slate-900 text-sm mb-6 transition-colors font-semibold">
        <ArrowLeft size={14} /> Back to Tournament
      </Link>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Zap size={20} className="text-brand-500" />
            Auction Room
          </h1>
          <p className="text-slate-500 text-sm font-medium">{tournament?.name}</p>
        </div>
        {tournament?.auctionEndDate && (
          <div className="card flex items-center gap-2 py-2 px-4 shadow-sm border-orange-200 bg-orange-50">
            <Clock size={14} className="text-slate-500" />
            <span className="text-slate-500 text-sm font-medium">Ends in:</span>
            <CountdownTimer endTime={tournament.auctionEndDate} />
          </div>
        )}
      </div>

      {liveAuctions.length === 0 && (
        <div className="card text-center py-12 mb-6 border-dashed">
          <Zap size={32} className="text-slate-300 mx-auto mb-2" />
          <p className="text-slate-500 font-medium">No live auctions at the moment. Check back soon.</p>
        </div>
      )}

      {liveAuctions.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2 tracking-tight">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
            Live Auctions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveAuctions.map(auction => {
              const isWinning = auction.currentWinnerId === user?.userId
              return (
                <div key={auction.id} className={`card border-2 shadow-sm ${isWinning ? 'border-emerald-400 bg-emerald-50/50' : 'border-slate-200'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-black text-slate-900">{auction.teamName}</h3>
                    <span className="badge-red">🔴 Live</span>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500 font-medium">Min Bid</span>
                      <span className="text-slate-700 font-bold">₹{auction.minBid}</span>
                    </div>
                    <div className="flex justify-between text-sm items-center">
                      <span className="text-slate-500 font-medium">Current Bid</span>
                      <span className="text-2xl font-black text-brand-600">₹{auction.currentBid}</span>
                    </div>
                    {auction.currentWinnerName && (
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500 font-medium">Leading</span>
                        <span className={isWinning ? 'text-emerald-600 font-black' : 'text-slate-700 font-semibold'}>
                          {isWinning ? '🏆 You' : auction.currentWinnerName}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="number"
                      placeholder={`> ₹${auction.currentBid}`}
                      value={bidAmounts[auction.id] || ''}
                      onChange={e => setBidAmounts(prev => ({ ...prev, [auction.id]: e.target.value }))}
                      className="input-field text-sm py-2 flex-1"
                      min={auction.currentBid + 1}
                      max={auction.minBid * 3}
                    />
                    <button
                      onClick={() => placeBid(auction.id)}
                      disabled={placing === auction.id || isWinning}
                      className="btn-primary py-2 px-4 text-sm whitespace-nowrap"
                    >
                      {placing === auction.id ? '...' : 'Bid'}
                    </button>
                  </div>

                  {auction.recentBids.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-100">
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-1.5">Recent Bids</p>
                      <div className="space-y-1">
                        {auction.recentBids.slice(0, 3).map(bid => (
                          <div key={bid.id} className="flex justify-between text-xs">
                            <span className="text-slate-600 font-medium">{bid.bidderName}</span>
                            <span className={bid.active ? 'text-brand-600 font-bold' : 'text-slate-300 line-through'}>₹{bid.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {otherAuctions.length > 0 && (
        <div>
          <h2 className="text-lg font-black text-slate-900 mb-4 tracking-tight">Other Teams</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {otherAuctions.map(auction => (
              <div key={auction.id} className="card">
                <h3 className="font-bold text-slate-900 text-sm">{auction.teamName}</h3>
                <span className={`badge mt-1 ${auction.status === 'COMPLETED' ? 'badge-green' : 'badge-gray'}`}>{auction.status}</span>
                {auction.status === 'COMPLETED' && auction.currentWinnerName && (
                  <p className="text-slate-500 text-xs mt-1 font-medium">Won by: {auction.currentWinnerName}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
