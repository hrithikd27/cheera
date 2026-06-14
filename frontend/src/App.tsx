import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Tournaments from './pages/Tournaments'
import TournamentDetail from './pages/TournamentDetail'
import AuctionRoom from './pages/AuctionRoom'
import OpenMarket from './pages/OpenMarket'
import Wallet from './pages/Wallet'
import PlayerProfile from './pages/PlayerProfile'
import Leaderboard from './pages/Leaderboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import CreateTournament from './pages/admin/CreateTournament'
import ManageTournament from './pages/admin/ManageTournament'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <div className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="/tournaments/:id" element={<TournamentDetail />} />
            <Route path="/leaderboard/:id" element={<Leaderboard />} />

            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/tournaments/:id/auction" element={<ProtectedRoute><AuctionRoom /></ProtectedRoute>} />
            <Route path="/tournaments/:id/open-market" element={<ProtectedRoute><OpenMarket /></ProtectedRoute>} />
            <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><PlayerProfile /></ProtectedRoute>} />
            <Route path="/profile/:id" element={<PlayerProfile />} />

            <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/tournaments/create" element={<ProtectedRoute adminOnly><CreateTournament /></ProtectedRoute>} />
            <Route path="/admin/tournaments/:id/manage" element={<ProtectedRoute adminOnly><ManageTournament /></ProtectedRoute>} />
          </Routes>
        </div>
        <Toaster
          position="top-right"
          toastOptions={{
            style: { background: '#1a2f45', color: '#f1f5f9', border: '1px solid rgba(71, 85, 105, 0.5)' },
            success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  )
}
