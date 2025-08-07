import React, { useState } from 'react'
import { Heart, MessageCircle, Share2, Award, Camera, MapPin, Clock } from 'lucide-react'

interface SocialFeedProps {
  userRole: 'donor' | 'caretaker' | 'viewer'
  isConnected: boolean
}

const SocialFeed: React.FC<SocialFeedProps> = ({ userRole, isConnected }) => {
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set())

  const posts = [
    {
      id: 1,
      author: 'Sarah Johnson',
      role: 'Caretaker',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      petName: 'Luna',
      petImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      content: 'Luna had an amazing day at the vet! Clean bill of health and she even made friends with the staff. Thanks to all our donors for making this checkup possible! 🐱💕',
      timestamp: '2 hours ago',
      location: 'New York Shelter',
      likes: 24,
      comments: 8,
      shares: 3,
      badges: ['Top Caretaker', 'Verified'],
      donation: { amount: 150, donor: 'Alex Chen' }
    },
    {
      id: 2,
      author: 'Mike Rodriguez',
      role: 'Caretaker',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      petName: 'Max',
      petImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      content: 'Max learned a new trick today! He can now shake hands on command. The training sessions funded by our community are really paying off. Who wants to see a video? 🐕🎾',
      timestamp: '4 hours ago',
      location: 'California Rescue',
      likes: 31,
      comments: 12,
      shares: 5,
      badges: ['Trainer Certified'],
      donation: { amount: 200, donor: 'Emma Wilson' }
    },
    {
      id: 3,
      author: 'Alex Chen',
      role: 'Top Donor',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      petName: 'Multiple Pets',
      petImage: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      content: 'Just reached my 1000 PTC donation milestone! 🎉 It\'s incredible to see how blockchain technology is making pet care so transparent. Every token goes directly to the pets that need it most.',
      timestamp: '6 hours ago',
      location: 'Global',
      likes: 89,
      comments: 23,
      shares: 15,
      badges: ['Diamond Donor', 'Community Hero', 'Blockchain Pioneer'],
      milestone: '1000 PTC Donated'
    },
    {
      id: 4,
      author: 'Lisa Park',
      role: 'Caretaker',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      petName: 'Bella',
      petImage: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      content: 'Bella got some new toys today thanks to recent donations! She\'s particularly fond of the carrot-shaped one. The joy on her face is priceless. Thank you to everyone who contributed! 🥕🐰',
      timestamp: '8 hours ago',
      location: 'Texas Animal Care',
      likes: 18,
      comments: 6,
      shares: 2,
      badges: ['Rabbit Specialist'],
      donation: { amount: 75, donor: 'David Kim' }
    },
    {
      id: 5,
      author: 'Community Update',
      role: 'System',
      avatar: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80',
      petName: 'Platform News',
      petImage: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      content: '🎊 Milestone Alert! Our community has collectively donated over 50,000 PTC tokens this month! This represents a 200% increase from last month. Together, we\'re making a real difference in pet welfare worldwide.',
      timestamp: '12 hours ago',
      location: 'Platform Wide',
      likes: 156,
      comments: 34,
      shares: 28,
      badges: ['Official'],
      milestone: '50,000 PTC Community Goal'
    }
  ]

  const handleLike = (postId: number) => {
    if (!isConnected) {
      alert('Please connect your wallet to interact with posts!')
      return
    }
    
    setLikedPosts(prev => {
      const newLiked = new Set(prev)
      if (newLiked.has(postId)) {
        newLiked.delete(postId)
      } else {
        newLiked.add(postId)
      }
      return newLiked
    })
  }

  const handleComment = (postId: number) => {
    if (!isConnected) {
      alert('Please connect your wallet to comment!')
      return
    }
    alert(`Comment feature coming soon for post ${postId}!`)
  }

  const handleShare = (postId: number) => {
    alert(`Sharing post ${postId} to your network!`)
  }

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Community Social Feed
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay connected with pet updates, caretaker stories, and community milestones. Every interaction is recorded on the blockchain for transparency.
          </p>
        </div>

        {/* Create Post (for caretakers) */}
        {userRole === 'caretaker' && isConnected && (
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Share an Update</h3>
                <p className="text-sm text-gray-600">Let the community know how your pets are doing</p>
              </div>
            </div>
            <textarea
              placeholder="Share what's new with your pets..."
              className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none"
              rows={3}
            />
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                  <Camera className="w-4 h-4" />
                  <span>Photo</span>
                </button>
                <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
                  <MapPin className="w-4 h-4" />
                  <span>Location</span>
                </button>
              </div>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200">
                Post Update
              </button>
            </div>
          </div>
        )}

        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl overflow-hidden hover:bg-white/15 transition-all duration-300"
            >
              {/* Post Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <img
                      src={post.avatar}
                      alt={post.author}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white/20"
                    />
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-semibold text-gray-800">{post.author}</h4>
                        {post.badges.map((badge, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100/50 text-blue-800 border border-blue-200/50"
                          >
                            <Award className="w-3 h-3 mr-1" />
                            {badge}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mt-1">
                        <span>{post.role}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{post.timestamp}</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{post.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>

                {/* Milestone or Donation Info */}
                {post.milestone && (
                  <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <Award className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-green-800">Milestone: {post.milestone}</span>
                    </div>
                  </div>
                )}

                {post.donation && (
                  <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg p-3 mb-4">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-5 h-5 text-blue-600" />
                      <span className="text-blue-800">
                        <span className="font-semibold">{post.donation.donor}</span> donated{' '}
                        <span className="font-semibold">{post.donation.amount} PTC</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Post Image */}
              {post.petImage && (
                <div className="px-6 pb-4">
                  <img
                    src={post.petImage}
                    alt={post.petName}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              )}

              {/* Post Actions */}
              <div className="px-6 py-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLike(post.id)}
                      className={`flex items-center space-x-2 transition-colors duration-200 ${
                        likedPosts.has(post.id)
                          ? 'text-red-600'
                          : 'text-gray-600 hover:text-red-600'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                      <span className="text-sm font-medium">
                        {post.likes + (likedPosts.has(post.id) ? 1 : 0)}
                      </span>
                    </button>

                    <button
                      onClick={() => handleComment(post.id)}
                      className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </button>

                    <button
                      onClick={() => handleShare(post.id)}
                      className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors duration-200"
                    >
                      <Share2 className="w-5 h-5" />
                      <span className="text-sm font-medium">{post.shares}</span>
                    </button>
                  </div>

                  {userRole === 'donor' && isConnected && (
                    <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-lg transition-all duration-200">
                      Quick Donate
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-gray-700 px-8 py-3 rounded-xl font-medium hover:bg-white/20 transition-all duration-200">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  )
}

export default SocialFeed
