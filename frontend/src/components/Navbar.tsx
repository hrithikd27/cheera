import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Trophy, Wallet, User, LogOut, LayoutDashboard, Shield, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import EagleLogo from './EagleLogo'

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = isAuthenticated
    ? [
        { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/tournaments', label: 'Tournaments', icon: Trophy },
        { to: '/wallet', label: 'Wallet', icon: Wallet },
        { to: '/profile', label: 'Profile', icon: User },
        ...(isAdmin ? [{ to: '/admin', label: 'Admin', icon: Shield }] : []),
      ]
    : []

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 shadow-sm"
         style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <EagleLogo size={38} />
            <div>
              <div className="text-xl font-black text-slate-900 tracking-tight leading-none">Cheera</div>
              <div className="hidden sm:block text-[9px] text-brand-500 font-bold uppercase tracking-[0.1em] leading-none mt-0.5">
                India's #1 Amateur Sports League
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  location.pathname.startsWith(to)
                    ? 'bg-brand-500/10 text-brand-600'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon size={14} />
                {label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <span className="text-slate-600 text-sm font-medium">{user?.fullName}</span>
                <button onClick={handleLogout}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-red-500 transition-colors text-sm font-medium">
                  <LogOut size={14} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-slate-700 hover:text-slate-900 text-sm font-semibold transition-colors">Login</Link>
                <Link to="/register" className="btn-primary text-sm py-2">Join Now</Link>
              </>
            )}
          </div>

          <button className="md:hidden text-slate-600 hover:text-slate-900" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-slate-700 hover:bg-slate-100 font-medium">
              <Icon size={14} />
              {label}
            </Link>
          ))}
          {isAuthenticated ? (
            <button onClick={() => { handleLogout(); setMobileOpen(false) }}
              className="w-full flex items-center gap-2 px-3 py-2.5 text-red-500 text-sm font-medium">
              <LogOut size={14} />Logout
            </button>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary flex-1 text-center text-sm py-2">Login</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary flex-1 text-center text-sm py-2">Join Now</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  )
}
