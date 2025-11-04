import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TokenCreator from './components/TokenCreator';
import TokenDetails from './components/TokenDetails';
import { TokenProvider } from './context/TokenContext';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedToken, setSelectedToken] = useState(null);
  const { isConnected } = useAccount();

  return (
    <TokenProvider>
      <div className="min-h-screen bg-cyber-gradient">
        {/* Animated background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400 rounded-full opacity-10 animate-float"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-cyan-400 rounded-full opacity-10 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-blue-300 rounded-full opacity-10 animate-float" style={{animationDelay: '4s'}}></div>
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row min-h-screen">
          {/* Sidebar */}
          <Sidebar activeView={activeView} setActiveView={setActiveView} />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            <Header />
            
            <main className="flex-1 p-4 lg:p-8">
              {!isConnected ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-6 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">Connect Your Wallet</h2>
                    <p className="text-blue-100 mb-6">Connect your wallet to start forging tokens on Base Sepolia</p>
                  </div>
                </div>
              ) : (
                <>
                  {activeView === 'dashboard' && (
                    <Dashboard 
                      setActiveView={setActiveView} 
                      setSelectedToken={setSelectedToken}
                    />
                  )}
                  {activeView === 'create' && (
                    <TokenCreator setActiveView={setActiveView} />
                  )}
                  {activeView === 'details' && selectedToken && (
                    <TokenDetails 
                      token={selectedToken} 
                      setActiveView={setActiveView}
                    />
                  )}
                </>
              )}
            </main>
          </div>
        </div>
      </div>
    </TokenProvider>
  );
}

export default App;