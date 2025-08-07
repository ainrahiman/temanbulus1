import React, { useState } from 'react'
import { Search, Filter, ExternalLink, CheckCircle, Clock, AlertCircle, Coins, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const TransactionLedger: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')

  const transactions = [
    {
      id: 'tx_001',
      hash: '0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z',
      type: 'donation',
      from: 'Alex Chen',
      to: 'Luna (Pet ID: 001)',
      amount: 500,
      timestamp: '2024-01-15 14:30:22',
      status: 'confirmed',
      blockNumber: 18234567,
      gasUsed: 21000,
      description: 'Monthly donation for Luna\'s care'
    },
    {
      id: 'tx_002',
      hash: '0x2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a',
      type: 'adoption',
      from: 'Emma Wilson',
      to: 'Max (Pet ID: 002)',
      amount: 0,
      timestamp: '2024-01-15 13:45:18',
      status: 'confirmed',
      blockNumber: 18234521,
      gasUsed: 45000,
      description: 'Virtual adoption contract creation'
    },
    {
      id: 'tx_003',
      hash: '0x3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a2b',
      type: 'reward',
      from: 'PetChain System',
      to: 'Sarah Johnson',
      amount: 125,
      timestamp: '2024-01-15 12:20:45',
      status: 'confirmed',
      blockNumber: 18234489,
      gasUsed: 18500,
      description: 'Caretaker reward for pet updates'
    },
    {
      id: 'tx_004',
      hash: '0x4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a2b3c',
      type: 'donation',
      from: 'David Kim',
      to: 'Bella (Pet ID: 003)',
      amount: 300,
      timestamp: '2024-01-15 11:15:33',
      status: 'pending',
      blockNumber: null,
      gasUsed: null,
      description: 'Emergency medical fund donation'
    },
    {
      id: 'tx_005',
      hash: '0x5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a2b3c4d',
      type: 'decoration',
      from: 'Maria Garcia',
      to: 'Charlie (Pet ID: 004)',
      amount: 50,
      timestamp: '2024-01-15 10:30:12',
      status: 'confirmed',
      blockNumber: 18234445,
      gasUsed: 25000,
      description: 'Virtual decoration purchase'
    },
    {
      id: 'tx_006',
      hash: '0x6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a2b3c4d5e',
      type: 'donation',
      from: 'Robert Taylor',
      to: 'Milo (Pet ID: 005)',
      amount: 1000,
      timestamp: '2024-01-15 09:45:28',
      status: 'confirmed',
      blockNumber: 18234401,
      gasUsed: 21000,
      description: 'Large donation for senior pet care'
    },
    {
      id: 'tx_007',
      hash: '0x7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a2b3c4d5e6f',
      type: 'reward',
      from: 'PetChain System',
      to: 'Mike Rodriguez',
      amount: 200,
      timestamp: '2024-01-15 08:20:15',
      status: 'confirmed',
      blockNumber: 18234378,
      gasUsed: 18500,
      description: 'Top caretaker monthly bonus'
    },
    {
      id: 'tx_008',
      hash: '0x8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z1a2b3c4d5e6f7g',
      type: 'adoption',
      from: 'Sophie Brown',
      to: 'Ruby (Pet ID: 006)',
      amount: 0,
      timestamp: '2024-01-15 07:55:42',
      status: 'failed',
      blockNumber: null,
      gasUsed: null,
      description: 'Virtual adoption attempt (insufficient gas)'
    }
  ]

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.to.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.hash.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterType === 'all' || tx.type === filterType
    
    return matchesSearch && matchesFilter
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-600" />
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return <Clock className="w-4 h-4 text-gray-600" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'donation':
        return <Coins className="w-4 h-4 text-blue-600" />
      case 'adoption':
        return <ArrowUpRight className="w-4 h-4 text-purple-600" />
      case 'reward':
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />
      case 'decoration':
        return <ArrowUpRight className="w-4 h-4 text-pink-600" />
      default:
        return <Coins className="w-4 h-4 text-gray-600" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'donation':
        return 'bg-blue-100/50 text-blue-800 border-blue-200/50'
      case 'adoption':
        return 'bg-purple-100/50 text-purple-800 border-purple-200/50'
      case 'reward':
        return 'bg-green-100/50 text-green-800 border-green-200/50'
      case 'decoration':
        return 'bg-pink-100/50 text-pink-800 border-pink-200/50'
      default:
        return 'bg-gray-100/50 text-gray-800 border-gray-200/50'
    }
  }

  const totalVolume = transactions
    .filter(tx => tx.status === 'confirmed')
    .reduce((sum, tx) => sum + tx.amount, 0)

  const totalTransactions = transactions.length
  const confirmedTransactions = transactions.filter(tx => tx.status === 'confirmed').length
  const pendingTransactions = transactions.filter(tx => tx.status === 'pending').length

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Transparent Transaction Ledger
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Every transaction on PetChain is recorded on the blockchain for complete transparency. 
            Track donations, adoptions, and rewards in real-time.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Coins className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-gray-600">24h Volume</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">{totalVolume.toLocaleString()} PTC</div>
            <div className="text-sm text-gray-600">Total Volume</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-gray-600">Confirmed</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">{confirmedTransactions}</div>
            <div className="text-sm text-gray-600">Transactions</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-gray-600">Pending</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">{pendingTransactions}</div>
            <div className="text-sm text-gray-600">Transactions</div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-gray-600">Total</span>
            </div>
            <div className="text-2xl font-bold text-gray-800 mb-1">{totalTransactions}</div>
            <div className="text-sm text-gray-600">All Transactions</div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search transactions, addresses, or hashes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg pl-10 pr-4 py-2 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              />
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="appearance-none bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg pl-10 pr-8 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="all">All Types</option>
                  <option value="donation">Donations</option>
                  <option value="adoption">Adoptions</option>
                  <option value="reward">Rewards</option>
                  <option value="decoration">Decorations</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    From/To
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                    Block
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/5 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          {getTypeIcon(tx.type)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-800">
                            {tx.hash.slice(0, 10)}...{tx.hash.slice(-8)}
                          </div>
                          <div className="text-xs text-gray-600">{tx.description}</div>
                        </div>
                        <button className="text-gray-400 hover:text-blue-600 transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getTypeColor(tx.type)}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-800">
                        <div className="font-medium">{tx.from}</div>
                        <div className="text-gray-600">→ {tx.to}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-800">
                        {tx.amount > 0 ? `${tx.amount.toLocaleString()} PTC` : '—'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(tx.status)}
                        <span className="text-sm text-gray-800 capitalize">{tx.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-800">{tx.timestamp}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-800">
                        {tx.blockNumber ? (
                          <div>
                            <div className="font-medium">#{tx.blockNumber}</div>
                            <div className="text-xs text-gray-600">{tx.gasUsed?.toLocaleString()} gas</div>
                          </div>
                        ) : (
                          '—'
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">No transactions found matching your criteria.</div>
            <button
              onClick={() => {
                setSearchTerm('')
                setFilterType('all')
              }}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Load More */}
        {filteredTransactions.length > 0 && (
          <div className="text-center mt-8">
            <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-gray-700 px-8 py-3 rounded-xl font-medium hover:bg-white/20 transition-all duration-200">
              Load More Transactions
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default TransactionLedger
