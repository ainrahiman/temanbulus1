import React from 'react'
import { TrendingUp, Heart, Coins, Users, Award, Bell, Calendar, Activity } from 'lucide-react'

interface DashboardProps {
  userRole: 'donor' | 'caretaker' | 'viewer'
  isConnected: boolean
}

const Dashboard: React.FC<DashboardProps> = ({ userRole, isConnected }) => {
  const stats = {
    donor: {
      totalDonated: 2450,
      petsSupported: 8,
      tokensEarned: 1225,
      rank: 'Gold Supporter'
    },
    caretaker: {
      petsManaged: 12,
      totalReceived: 15600,
      updatesPosted: 45,
      rating: 4.9
    },
    viewer: {
      petsFollowed: 15,
      updatesViewed: 234,
      timeSpent: '24h',
      favoriteType: 'Cats'
    }
  }

  const notifications = [
    { id: 1, type: 'donation', message: 'Luna received a 100 PTC donation!', time: '2 min ago', icon: Coins },
    { id: 2, type: 'update', message: 'Max has a new photo update', time: '15 min ago', icon: Heart },
    { id: 3, type: 'milestone', message: 'Bella reached 60% of donation goal!', time: '1 hour ago', icon: TrendingUp },
    { id: 4, type: 'badge', message: 'You earned the "Caring Heart" badge!', time: '2 hours ago', icon: Award }
  ]

  const recentActivity = [
    { id: 1, action: 'Donated 200 PTC to Luna', time: '1 hour ago', status: 'confirmed' },
    { id: 2, action: 'Adopted virtual pet Max', time: '3 hours ago', status: 'confirmed' },
    { id: 3, action: 'Sent decoration to Bella', time: '1 day ago', status: 'confirmed' },
    { id: 4, action: 'Donated 150 PTC to Charlie', time: '2 days ago', status: 'confirmed' }
  ]

  if (!isConnected) {
    return (
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-12">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Connect Your Wallet</h2>
            <p className="text-gray-600 mb-6">
              Connect your blockchain wallet to access your personalized dashboard and track your activities.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200">
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {userRole === 'donor' ? 'Donor Dashboard' : 
             userRole === 'caretaker' ? 'Caretaker Dashboard' : 
             'Viewer Dashboard'}
          </h1>
          <p className="text-gray-600">
            Welcome back! Here's your activity overview and recent updates.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {userRole === 'donor' && (
            <>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Coins className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Total</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.donor.totalDonated} PTC</div>
                <div className="text-sm text-gray-600">Donated</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Count</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.donor.petsSupported}</div>
                <div className="text-sm text-gray-600">Pets Supported</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Earned</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.donor.tokensEarned}</div>
                <div className="text-sm text-gray-600">Reward Tokens</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Status</span>
                </div>
                <div className="text-lg font-bold text-gray-800 mb-1">{stats.donor.rank}</div>
                <div className="text-sm text-gray-600">Current Rank</div>
              </div>
            </>
          )}

          {userRole === 'caretaker' && (
            <>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Managed</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.caretaker.petsManaged}</div>
                <div className="text-sm text-gray-600">Pets</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Coins className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Received</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.caretaker.totalReceived} PTC</div>
                <div className="text-sm text-gray-600">Total Donations</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Posted</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.caretaker.updatesPosted}</div>
                <div className="text-sm text-gray-600">Updates</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Rating</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.caretaker.rating}/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
            </>
          )}

          {userRole === 'viewer' && (
            <>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Following</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.viewer.petsFollowed}</div>
                <div className="text-sm text-gray-600">Pets</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Viewed</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.viewer.updatesViewed}</div>
                <div className="text-sm text-gray-600">Updates</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Spent</span>
                </div>
                <div className="text-2xl font-bold text-gray-800 mb-1">{stats.viewer.timeSpent}</div>
                <div className="text-sm text-gray-600">This Month</div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-gray-600">Favorite</span>
                </div>
                <div className="text-lg font-bold text-gray-800 mb-1">{stats.viewer.favoriteType}</div>
                <div className="text-sm text-gray-600">Pet Type</div>
              </div>
            </>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Notifications */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Recent Notifications</h3>
              <Bell className="w-5 h-5 text-gray-600" />
            </div>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors duration-200">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <notification.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 font-medium">{notification.message}</p>
                    <p className="text-xs text-gray-600 mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800">Recent Activity</h3>
              <Activity className="w-5 h-5 text-gray-600" />
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors duration-200">
                  <div className="flex-1">
                    <p className="text-sm text-gray-800 font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-600 mt-1">{activity.time}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {activity.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
