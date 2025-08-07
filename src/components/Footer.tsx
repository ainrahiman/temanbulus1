import React from 'react'
import { Heart, Github, Twitter, MessageSquare, Mail, Shield, Book, Users } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-20 bg-white/5 backdrop-blur-sm border-t border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">PetChain</h3>
                <p className="text-xs text-gray-600">Blockchain Pet Platform</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Revolutionizing pet care through blockchain technology, transparent donations, and virtual adoption.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-white/20 transition-all duration-200">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-gray-600 hover:text-purple-600 hover:bg-white/20 transition-all duration-200">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-gray-600 hover:text-gray-800 hover:bg-white/20 transition-all duration-200">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg flex items-center justify-center text-gray-600 hover:text-red-600 hover:bg-white/20 transition-all duration-200">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Platform</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">How It Works</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Pet Profiles</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Donation System</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Virtual Adoption</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Blockchain Rewards</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Community</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Become a Donor</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Caretaker Program</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Social Feed</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Top Contributors</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Success Stories</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200">
                  <Book className="w-4 h-4" />
                  <span>Documentation</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200">
                  <Shield className="w-4 h-4" />
                  <span>Security</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200">
                  <Users className="w-4 h-4" />
                  <span>Support</span>
                </a>
              </li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-gray-800 transition-colors duration-200">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-sm text-gray-600 mb-4 md:mb-0">
              © 2024 PetChain. All rights reserved. Built with ❤️ for pets worldwide.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-600">
              <span>🔒 Secured by Blockchain</span>
              <span>🌍 Global Community</span>
              <span>💎 100% Transparent</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
