export type Role = 'PLAYER' | 'ADMIN'
export type SportType = 'TEAM' | 'INDIVIDUAL'
export type TournamentLevel = 'CITY' | 'STATE' | 'NATIONAL'
export type TournamentStatus = 'DRAFT' | 'REGISTRATION_OPEN' | 'AUCTION_PENDING' | 'AUCTION_LIVE' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
export type TeamStatus = 'AVAILABLE' | 'SOLD' | 'ACTIVE'
export type AuctionStatus = 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED'
export type TransactionType = 'CREDIT' | 'DEBIT'

export type SportName = 'CRICKET' | 'FOOTBALL' | 'TENNIS' | 'PICKLEBALL' | 'SQUASH' | 'BADMINTON' | 'SWIMMING' | 'TABLE_TENNIS' | 'CHESS'

export type City = 'MUMBAI' | 'DELHI' | 'BENGALURU' | 'CHENNAI' | 'KOLKATA' | 'HYDERABAD' | 'PUNE' | 'AHMEDABAD' | 'JAIPUR' | 'SURAT' | 'LUCKNOW' | 'CHANDIGARH'

export interface User {
  id: number
  username: string
  email: string
  fullName: string
  phone?: string
  city?: City
  state?: string
  role: Role
  active: boolean
  createdAt: string
  walletBalance?: number
}

export interface AuthResponse {
  token: string
  userId: number
  username: string
  email: string
  fullName: string
  role: Role
  city?: City
  state?: string
}

export interface Sport {
  id: number
  name: SportName
  type: SportType
  maxTeamSize?: number
  minTeamSize?: number
  description?: string
}

export interface Tournament {
  id: number
  name: string
  sportName: SportName
  sportType: SportType
  level: TournamentLevel
  city?: string
  state?: string
  status: TournamentStatus
  minRegistrationFee: number
  totalTeams?: number
  registrationDeadline?: string
  auctionStartDate?: string
  auctionEndDate?: string
  startDate: string
  endDate: string
  description?: string
  createdAt: string
  winnerPrize?: number
  runnerUpPrize?: number
}

export interface TeamPlayerResponse {
  playerId: number
  playerName: string
  username: string
  status: string
  registrationFeePaid?: number
  isTeamOwner: boolean
}

export interface Team {
  id: number
  tournamentId: number
  defaultName: string
  customName?: string
  displayName: string
  ownerId?: number
  ownerName?: string
  bidAmount?: number
  points: number
  status: TeamStatus
  players: TeamPlayerResponse[]
}

export interface BidResponse {
  id: number
  bidderId: number
  bidderName: string
  amount: number
  createdAt: string
  active: boolean
}

export interface Auction {
  id: number
  tournamentId: number
  teamId: number
  teamName: string
  status: AuctionStatus
  startTime?: string
  endTime?: string
  minBid: number
  currentBid: number
  currentWinnerId?: number
  currentWinnerName?: string
  recentBids: BidResponse[]
}

export interface WalletTransaction {
  id: number
  amount: number
  type: TransactionType
  description: string
  referenceId?: string
  createdAt: string
}

export interface Wallet {
  id: number
  balance: number
  updatedAt: string
  transactions: WalletTransaction[]
}

export interface PlayerStats {
  id: number
  playerId: number
  playerName: string
  tournamentId: number
  tournamentName: string
  sportName: SportName
  matchesPlayed: number
  matchesWon: number
  matchesLost: number
  matchesDrawn: number
  totalPoints: number
  cricketStats?: {
    runsScored: number
    ballsFaced: number
    wicketsTaken: number
    oversBowled: number
    catches: number
    fifties: number
    hundreds: number
    sixes: number
    fours: number
  }
  footballStats?: {
    goals: number
    assists: number
    yellowCards: number
    redCards: number
    cleanSheets: number
    minutesPlayed: number
  }
  racquetStats?: {
    aces: number
    doubleFaults: number
    winners: number
    unforcedErrors: number
    setsWon: number
    setsLost: number
    gamesWon: number
    gamesLost: number
  }
  swimmingStats?: {
    bestTimeSeconds: number
    stroke: string
    distanceMeters: number
    goldMedals: number
    silverMedals: number
    bronzeMedals: number
  }
  chessStats?: {
    eloRating: number
    wins: number
    losses: number
    draws: number
    gamesPlayed: number
  }
}

export interface LeaderboardEntry {
  position: number
  teamId: number
  teamName: string
  matchesPlayed: number
  wins: number
  draws: number
  losses: number
  goalsFor: number
  goalsAgainst: number
  goalDifference: number
  points: number
}

export interface PlayerLeaderboardEntry {
  rank: number
  playerId: number
  playerName: string
  username: string
  matchesPlayed: number
  matchesWon: number
  totalPoints: number
}

export interface Leaderboard {
  tournamentId: number
  tournamentName: string
  teamLeaderboard?: LeaderboardEntry[]
  playerLeaderboard?: PlayerLeaderboardEntry[]
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

export interface OpenMarketPlayer {
  id: number
  tournament: Tournament
  player: User
  preferredTeam?: Team
  status: string
  listedAt: string
}
