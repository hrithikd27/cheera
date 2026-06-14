import { useState, useEffect } from 'react'
import { Wallet as WalletIcon, TrendingUp, TrendingDown, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import api from '../services/api'
import type { Wallet as WalletType, ApiResponse } from '../types'

export default function Wallet() {
  const [wallet, setWallet] = useState<WalletType | null>(null)
  const [loading, setLoading] = useState(true)
  const [topUpAmount, setTopUpAmount] = useState('')
  const [topping, setTopping] = useState(false)

  const load = async () => {
    try {
      const res = await api.get<ApiResponse<WalletType>>('/wallet')
      setWallet(res.data.data)
    } catch {}
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleTopUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const amount = parseFloat(topUpAmount)
    if (!amount || amount < 100) { toast.error('Minimum top-up is ₹100'); return }
    setTopping(true)
    try {
      await api.post<ApiResponse<WalletType>>('/wallet/topup', { amount, paymentReference: `SIM_${Date.now()}` })
      toast.success(`₹${amount} added to wallet!`)
      setTopUpAmount('')
      await load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Top-up failed')
    } finally { setTopping(false) }
  }

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" /></div>

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="section-title">Wallet</h1>
      <p className="section-subtitle">Manage your Cheera balance</p>

      {/* Balance Card */}
      <div className="card mb-6 shadow-md border-2 border-brand-500 bg-gradient-to-r from-orange-50 to-white glow-orange">
        <div className="flex items-center gap-3 mb-2">
          <WalletIcon size={20} className="text-brand-500" />
          <span className="text-slate-500 text-sm font-semibold uppercase tracking-wide">Available Balance</span>
        </div>
        <div className="text-5xl font-black text-slate-900">₹{wallet?.balance?.toFixed(2) ?? '0.00'}</div>
        <p className="text-slate-400 text-xs mt-2 font-medium">Use this to bid on teams and pay registration fees</p>
      </div>

      {/* Top Up */}
      <div className="card mb-6 shadow-sm">
        <h2 className="font-black text-slate-900 mb-4 flex items-center gap-2 tracking-tight">
          <Plus size={16} className="text-brand-500" /> Add Money
        </h2>
        <form onSubmit={handleTopUp} className="flex gap-3">
          <input
            type="number"
            placeholder="Enter amount (min ₹100)"
            value={topUpAmount}
            onChange={e => setTopUpAmount(e.target.value)}
            min={100}
            className="input-field flex-1"
          />
          <button type="submit" disabled={topping} className="btn-primary whitespace-nowrap">
            {topping ? 'Adding...' : 'Add Money'}
          </button>
        </form>
        <p className="text-slate-400 text-xs mt-2 font-medium">* This is a simulated wallet. Real payment integration coming soon.</p>
        <div className="flex gap-2 mt-3">
          {[500, 1000, 2000, 5000].map(amt => (
            <button key={amt} onClick={() => setTopUpAmount(amt.toString())}
              className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-orange-100 hover:text-brand-700 border border-slate-200 rounded-lg text-slate-700 font-semibold transition-colors">
              ₹{amt}
            </button>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="card shadow-sm">
        <h2 className="font-black text-slate-900 mb-4 tracking-tight">Transaction History</h2>
        {!wallet?.transactions || wallet.transactions.length === 0 ? (
          <p className="text-slate-400 text-center py-8 font-medium">No transactions yet</p>
        ) : (
          <div className="space-y-3">
            {wallet.transactions.map(txn => (
              <div key={txn.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${txn.type === 'CREDIT' ? 'bg-emerald-100' : 'bg-red-100'}`}>
                    {txn.type === 'CREDIT' ? <TrendingUp size={14} className="text-emerald-600" /> : <TrendingDown size={14} className="text-red-500" />}
                  </div>
                  <div>
                    <p className="text-slate-700 text-sm font-semibold">{txn.description}</p>
                    <p className="text-slate-400 text-xs">{new Date(txn.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                <span className={`font-black ${txn.type === 'CREDIT' ? 'text-emerald-600' : 'text-red-500'}`}>
                  {txn.type === 'CREDIT' ? '+' : '-'}₹{txn.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
