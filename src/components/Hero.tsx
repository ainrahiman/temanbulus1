import React from 'react'
import { Heart, Shield, Coins, Sparkles } from 'lucide-react'

const Hero: React.FC = () => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Powered by Blockchain Technology</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
            Virtual Pet Adoption
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Meets Blockchain
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Adopt virtual pets, make transparent donations, and track every contribution through our revolutionary blockchain platform. Join thousands of pet lovers making a real difference.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              Start Adopting
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border border-white/20 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all duration-200">
              Learn More
            </button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Heart,
              title: 'Virtual Pet Profiles',
              description: 'Detailed profiles with live updates, photos, and care history tracked on blockchain',
              color: 'from-pink-500 to-rose-500'
            },
            {
              icon: Shield,
              title: 'Transparent Donations',
              description: 'Every donation tracked with smart contracts ensuring 100% transparency',
              color: 'from-blue-500 to-cyan-500'
            },
            {
              icon: Coins,
              title: 'Blockchain Rewards',
              description: 'Earn tokens for donations and care activities with our native cryptocurrency',
              color: 'from-green-500 to-emerald-500'
            }
          ].map((feature, index) => (
            <div
              key={index}
              className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
