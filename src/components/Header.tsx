import React from 'react'
import { Heart, Shield, Eye, Wallet, Home, BarChart3, Users, BookOpen } from 'lucide-react'

interface HeaderProps {
  currentView: 'home' | 'dashboard' | 'social' | 'ledger'
  setCurrentView: (view: 'home' | 'dashboard' | 'social' | 'ledger') => void
  userRole: 'donor' | 'caretaker' | 'viewer'
  setUserRole: (role: 'donor' | 'caretaker' | 'viewer') => void
  isConnected: boolean
  setIsConnected: (connected: boolean) => void
}

const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  userRole,
  setUserRole,
  isConnected,
  setIsConnected
}) => {
  const roleIcons = {
    donor: Heart,
    caretaker: Shield,
    viewer: Eye
  }

  const RoleIcon = roleIcons[userRole]

  return (
    <header className="relative z-50 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">PetChain</h1>
              <p className="text-xs text-gray-600">Blockchain Pet Platform</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {[
              { key: 'home', label: 'Home', icon: Home },
              { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { key: 'social', label: 'Social Feed', icon: Users },
              { key: 'ledger', label: 'Ledger', icon: BookOpen }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setCurrentView(key as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                  currentView === key
                    ? 'bg-white/20 text-gray-800 shadow-md backdrop-blur-sm'
                    : 'text-gray-600 hover:bg-white/10 hover:text-gray-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* User Controls */}
          <div className="flex items-center space-x-3">
            {/* Role Selector */}
            <div className="relative">
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as any)}
                className="appearance-none bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-3 py-2 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              >
                <option value="viewer">Viewer</option>
                <option value="donor">Donor</option>
                <option value="caretaker">Caretaker</option>
              </select>
              <RoleIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>

            {/* Wallet Connection */}
            <button
              onClick={() => setIsConnected(!isConnected)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                isConnected
                  ? 'bg-green-500/20 text-green-700 border border-green-500/30'
                  : 'bg-blue-500/20 text-blue-700 border border-blue-500/30 hover:bg-blue-500/30'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span>{isConnected ? 'Connected' : 'Connect Wallet'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
