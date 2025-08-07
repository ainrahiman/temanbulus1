import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import PetGallery from './components/PetGallery'
import Dashboard from './components/Dashboard'
import SocialFeed from './components/SocialFeed'
import TransactionLedger from './components/TransactionLedger'
import Footer from './components/Footer'

type UserRole = 'donor' | 'caretaker' | 'viewer'

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard' | 'social' | 'ledger'>('home')
  const [userRole, setUserRole] = useState<UserRole>('viewer')
  const [isConnected, setIsConnected] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 font-inter">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5"></div>
      
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        userRole={userRole}
        setUserRole={setUserRole}
        isConnected={isConnected}
        setIsConnected={setIsConnected}
      />
      
      <main className="relative z-10">
        {currentView === 'home' && (
          <>
            <Hero />
            <PetGallery userRole={userRole} isConnected={isConnected} />
          </>
        )}
        
        {currentView === 'dashboard' && (
          <Dashboard userRole={userRole} isConnected={isConnected} />
        )}
        
        {currentView === 'social' && (
          <SocialFeed userRole={userRole} isConnected={isConnected} />
        )}
        
        {currentView === 'ledger' && (
          <TransactionLedger />
        )}
      </main>
      
      <Footer />
    </div>
  )
}

export default App
