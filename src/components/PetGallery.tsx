import React, { useState } from 'react'
import { Heart, MapPin, Calendar, Coins, Star, Gift } from 'lucide-react'

interface PetGalleryProps {
  userRole: 'donor' | 'caretaker' | 'viewer'
  isConnected: boolean
}

const PetGallery: React.FC<PetGalleryProps> = ({ userRole, isConnected }) => {
  const [selectedPet, setSelectedPet] = useState<number | null>(null)

  const pets = [
    {
      id: 1,
      name: 'Luna',
      type: 'Cat',
      age: '2 years',
      location: 'New York Shelter',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      donations: 2450,
      donationGoal: 5000,
      caretaker: 'Sarah Johnson',
      description: 'Luna is a playful and affectionate cat who loves to chase laser pointers and cuddle.',
      lastUpdate: '2 hours ago',
      decorations: ['🎀', '🏆', '⭐'],
      topDonor: 'Alex Chen - 500 PTC'
    },
    {
      id: 2,
      name: 'Max',
      type: 'Dog',
      age: '3 years',
      location: 'California Rescue',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      donations: 3200,
      donationGoal: 4000,
      caretaker: 'Mike Rodriguez',
      description: 'Max is an energetic golden retriever who loves playing fetch and swimming.',
      lastUpdate: '1 hour ago',
      decorations: ['🎾', '🏅', '💎'],
      topDonor: 'Emma Wilson - 800 PTC'
    },
    {
      id: 3,
      name: 'Bella',
      type: 'Rabbit',
      age: '1 year',
      location: 'Texas Animal Care',
      image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      donations: 1800,
      donationGoal: 3000,
      caretaker: 'Lisa Park',
      description: 'Bella is a gentle rabbit who enjoys hopping around and eating fresh vegetables.',
      lastUpdate: '30 minutes ago',
      decorations: ['🥕', '🌟', '🎪'],
      topDonor: 'David Kim - 300 PTC'
    },
    {
      id: 4,
      name: 'Charlie',
      type: 'Bird',
      age: '6 months',
      location: 'Florida Sanctuary',
      image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      donations: 950,
      donationGoal: 2000,
      caretaker: 'Tom Anderson',
      description: 'Charlie is a colorful parrot who loves to sing and learn new words.',
      lastUpdate: '45 minutes ago',
      decorations: ['🎵', '🌈', '🎭'],
      topDonor: 'Maria Garcia - 200 PTC'
    },
    {
      id: 5,
      name: 'Milo',
      type: 'Cat',
      age: '4 years',
      location: 'Oregon Shelter',
      image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      donations: 4100,
      donationGoal: 4500,
      caretaker: 'Jenny Lee',
      description: 'Milo is a calm and wise cat who enjoys sunny windowsills and gentle pets.',
      lastUpdate: '3 hours ago',
      decorations: ['☀️', '👑', '🎖️'],
      topDonor: 'Robert Taylor - 1000 PTC'
    },
    {
      id: 6,
      name: 'Ruby',
      type: 'Dog',
      age: '5 years',
      location: 'Washington Rescue',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      donations: 2750,
      donationGoal: 6000,
      caretaker: 'Chris Martinez',
      description: 'Ruby is a loyal companion who loves long walks and meeting new friends.',
      lastUpdate: '1.5 hours ago',
      decorations: ['🦴', '💝', '🏃‍♀️'],
      topDonor: 'Sophie Brown - 450 PTC'
    }
  ]

  const handleDonate = (petId: number) => {
    if (!isConnected) {
      alert('Please connect your wallet first!')
      return
    }
    alert(`Donation initiated for pet ${petId}! Transaction will be processed on blockchain.`)
  }

  const handleAdopt = (petId: number) => {
    if (!isConnected) {
      alert('Please connect your wallet first!')
      return
    }
    alert(`Virtual adoption initiated for pet ${petId}! Smart contract will be created.`)
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Meet Our Virtual Pets
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Each pet has a unique blockchain profile with live updates, donation tracking, and virtual decorations earned through community support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pets.map((pet) => {
            const donationProgress = (pet.donations / pet.donationGoal) * 100

            return (
              <div
                key={pet.id}
                className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden hover:bg-white/20 transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                {/* Pet Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-white">
                    {pet.type}
                  </div>
                  <div className="absolute top-4 right-4 flex space-x-1">
                    {pet.decorations.map((decoration, index) => (
                      <span key={index} className="text-lg">{decoration}</span>
                    ))}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                      <div className="flex justify-between text-sm text-white mb-1">
                        <span>Donations</span>
                        <span>{pet.donations} / {pet.donationGoal} PTC</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${donationProgress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pet Info */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-800">{pet.name}</h3>
                    <span className="text-sm text-gray-600">{pet.age}</span>
                  </div>

                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{pet.location}</span>
                  </div>

                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{pet.description}</p>

                  <div className="flex items-center justify-between text-xs text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      <span>Updated {pet.lastUpdate}</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-3 h-3 mr-1 text-yellow-500" />
                      <span>{pet.topDonor}</span>
                    </div>
                  </div>

                  <div className="text-xs text-gray-600 mb-4">
                    <span className="font-medium">Caretaker:</span> {pet.caretaker}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    {(userRole === 'donor' || userRole === 'viewer') && (
                      <button
                        onClick={() => handleDonate(pet.id)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 flex items-center justify-center space-x-1"
                      >
                        <Coins className="w-4 h-4" />
                        <span>Donate</span>
                      </button>
                    )}
                    
                    <button
                      onClick={() => handleAdopt(pet.id)}
                      className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/20 transition-all duration-200 flex items-center justify-center space-x-1"
                    >
                      <Heart className="w-4 h-4" />
                      <span>Adopt</span>
                    </button>

                    {userRole === 'donor' && (
                      <button
                        onClick={() => alert('Virtual decoration sent!')}
                        className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:from-pink-600 hover:to-purple-600 transition-all duration-200"
                      >
                        <Gift className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default PetGallery
