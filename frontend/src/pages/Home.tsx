import { Link } from 'react-router-dom'
import { Trophy, ChevronRight, MapPin, Zap, Users, BarChart2 } from 'lucide-react'

const SPORTS = [
  { name: 'Cricket', emoji: '🏏', type: 'Team', gradient: 'sport-gradient-cricket', desc: 'Bat, ball & glory' },
  { name: 'Football', emoji: '⚽', type: 'Team', gradient: 'sport-gradient-football', desc: 'The beautiful game' },
  { name: 'Tennis', emoji: '🎾', type: 'Individual', gradient: 'sport-gradient-tennis', desc: 'Serve & dominate' },
  { name: 'Pickleball', emoji: '🏸', type: 'Individual', gradient: 'sport-gradient-pickleball', desc: 'Fast & addictive' },
  { name: 'Squash', emoji: '🎱', type: 'Individual', gradient: 'sport-gradient-squash', desc: 'Four walls, one winner' },
  { name: 'Badminton', emoji: '🏸', type: 'Individual', gradient: 'sport-gradient-badminton', desc: 'Smash & win' },
  { name: 'Swimming', emoji: '🏊', type: 'Individual', gradient: 'sport-gradient-swimming', desc: 'Beat the clock' },
  { name: 'Table Tennis', emoji: '🏓', type: 'Individual', gradient: 'sport-gradient-table-tennis', desc: 'Precision & speed' },
  { name: 'Chess', emoji: '♟️', type: 'Individual', gradient: 'sport-gradient-chess', desc: 'Outthink, outlast' },
]

const CITIES = ['Mumbai', 'Delhi', 'Bengaluru', 'Chennai', 'Kolkata', 'Hyderabad',
                 'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow', 'Chandigarh']

const STEPS = [
  { icon: '🔐', title: 'Sign Up', desc: 'Create your account and load your wallet' },
  { icon: '🏆', title: 'Join Tournament', desc: 'Browse tournaments in your city, state or national level' },
  { icon: '🎯', title: 'Bid or Register', desc: 'Win team auctions or register directly for individual sports' },
  { icon: '⚡', title: 'Compete & Win', desc: 'Play in person, climb the leaderboard, earn prizes' },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden hero-gradient sport-stripe">
        {/* Orange accent block top-right */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand-500/8 rounded-bl-[120px]" />
        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-brand-600 to-orange-300" />
        {/* Decorative sport emojis — pinned to corners, clear of center CTAs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <span className="absolute text-8xl opacity-70 top-20 left-4 select-none">🏏</span>
          <span className="absolute text-8xl opacity-70 top-20 right-4 select-none">⚽</span>
          <span className="absolute text-8xl opacity-70 bottom-8 left-32 select-none">🏊</span>
          <span className="absolute text-8xl opacity-70 bottom-8 right-32 select-none">🎾</span>
        </div>

        <div className="relative text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-none tracking-tight">
            Show What<br />
            <span className="text-brand-500">You've Got</span>
          </h1>
          <p className="text-slate-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-medium">
            Register, bid for teams, compete across 9 sports.<br />
            City → State → National. Anyone can be a champion.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-base px-8 py-4 glow-orange shadow-lg">
              Get Started Free
            </Link>
            <Link to="/tournaments" className="btn-secondary text-base px-8 py-4">
              Browse Tournaments
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-16 max-w-md mx-auto">
            {[
              { value: '9', label: 'Sports' },
              { value: '12', label: 'Cities' },
              { value: '3', label: 'Levels' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-black text-brand-500 leading-none">{stat.value}</div>
                <div className="text-slate-600 text-sm font-semibold mt-1 uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Grid */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">9 Sports. One Platform.</h2>
          <p className="text-slate-500 font-medium">From cricket pitches to chess boards — compete in what you love</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {SPORTS.map(sport => (
            <div key={sport.name}
              className={`${sport.gradient} rounded-2xl p-6 relative overflow-hidden group cursor-pointer transition-all hover:scale-105 hover:shadow-xl`}>
              <div className="text-4xl mb-3">{sport.emoji}</div>
              <h3 className="text-white font-black text-lg tracking-tight">{sport.name}</h3>
              <p className="text-white/75 text-sm font-medium">{sport.desc}</p>
              <span className={`inline-block mt-3 text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide ${sport.type === 'Team' ? 'bg-white/25 text-white' : 'bg-black/20 text-white/90'}`}>
                {sport.type}
              </span>
              <div className="absolute -bottom-4 -right-4 text-7xl opacity-10 group-hover:opacity-20 transition-opacity">
                {sport.emoji}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">How Cheera Works</h2>
            <p className="text-slate-500 font-medium">Four simple steps to your championship</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={i} className="card text-center relative hover:shadow-md transition-shadow border-t-4 border-brand-500">
                <div className="text-4xl mb-3">{step.icon}</div>
                <div className="text-brand-500 text-xs font-black mb-1 uppercase tracking-widest">Step {i + 1}</div>
                <h3 className="text-slate-900 font-black mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm">{step.desc}</p>
                {i < 3 && (
                  <ChevronRight size={16} className="text-brand-500/40 absolute -right-3 top-1/2 -translate-y-1/2 hidden lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Cheera */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Built for Real Athletes</h2>
          <p className="text-slate-500 font-medium">Everything you need to run a serious amateur league</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: 'Live Auctions', desc: 'Bid for your team in real-time. Escrow-based — your money is safe until you win.', color: 'text-brand-500', bg: 'bg-orange-50 border-orange-200' },
            { icon: BarChart2, title: 'Full Standings', desc: 'Premier league-style points table, player rankings, and stat tracking.', color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
            { icon: Users, title: 'Open Market', desc: 'Team owners invite players, players request to join. Build your dream squad.', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
          ].map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className={`card border-2 ${bg} hover:shadow-md transition-shadow`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${bg}`}>
                <Icon size={22} className={color} />
              </div>
              <h3 className="text-slate-900 font-black mb-2">{title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cities */}
      <section className="py-20 px-4 bg-slate-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Available Across India</h2>
            <p className="text-slate-500 font-medium">Compete in your city, then at state and national levels</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {CITIES.map(city => (
              <div key={city}
                className="card flex items-center justify-center gap-1.5 py-3 text-slate-700 hover:text-brand-600 hover:border-brand-400 hover:shadow-md transition-all cursor-default text-sm font-semibold">
                <MapPin size={11} className="text-brand-500" />
                {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prize Money callout */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="card border-2 border-brand-500 overflow-hidden relative">
            <div className="absolute inset-0 sport-stripe opacity-50" />
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/5 rounded-bl-full" />
            <div className="relative text-center py-6">
              <Trophy size={48} className="text-brand-500 mx-auto mb-6" />
              <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Real Prize Money</h2>
              <p className="text-slate-500 mb-4 font-medium">Win tournaments and take home cash prizes</p>
              <div className="flex justify-center gap-8 mb-8">
                <div className="text-center">
                  <div className="text-2xl font-black text-brand-500">🥇 50%</div>
                  <div className="text-slate-600 text-sm font-semibold">Pool goes to Winner</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black text-slate-700">🥈 33%</div>
                  <div className="text-slate-600 text-sm font-semibold">Pool to Runner-up</div>
                </div>
              </div>
              <Link to="/register" className="btn-primary text-lg px-10 py-4 glow-orange shadow-lg">
                Join Cheera Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-8 text-center text-slate-400 text-sm bg-white">
        <p className="font-medium">© 2025 Cheera – Premier Sports League for Everyone · India's Amateur Sports Platform</p>
      </footer>
    </div>
  )
}
