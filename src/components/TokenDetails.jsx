import React from 'react';
import { ArrowLeft, Copy, ExternalLink, TrendingUp, Users, Coins, Calendar } from 'lucide-react';

const TokenDetails = ({ token, setActiveView }) => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // In a real app, you'd show a toast notification here
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-slide-up">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setActiveView('dashboard')}
          className="p-2 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-2xl">{token.symbol.charAt(0)}</span>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white">{token.name}</h2>
            <p className="text-blue-200 text-lg">{token.symbol}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${
            token.status === 'deployed' 
              ? 'bg-green-500 bg-opacity-20 text-green-300'
              : 'bg-yellow-500 bg-opacity-20 text-yellow-300'
          }`}>
            {token.status}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Description</h3>
            <p className="text-blue-100 leading-relaxed">{token.description}</p>
          </div>

          {/* Contract Details */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Contract Details</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-white bg-opacity-5 rounded-lg">
                <span className="text-blue-200">Contract Address</span>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-mono text-sm">{token.contractAddress}</span>
                  <button
                    onClick={() => copyToClipboard(token.contractAddress)}
                    className="p-1 text-blue-400 hover:text-white transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-1 text-blue-400 hover:text-white transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white bg-opacity-5 rounded-lg">
                  <span className="text-blue-200 text-sm">Network</span>
                  <div className="text-white font-medium">Base Sepolia</div>
                </div>
                <div className="p-3 bg-white bg-opacity-5 rounded-lg">
                  <span className="text-blue-200 text-sm">Standard</span>
                  <div className="text-white font-medium">ERC-20</div>
                </div>
                <div className="p-3 bg-white bg-opacity-5 rounded-lg">
                  <span className="text-blue-200 text-sm">Decimals</span>
                  <div className="text-white font-medium">{token.decimals}</div>
                </div>
                <div className="p-3 bg-white bg-opacity-5 rounded-lg">
                  <span className="text-blue-200 text-sm">Category</span>
                  <div className="text-white font-medium capitalize">{token.category}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Recent Transactions</h3>
            <div className="space-y-3">
              {[
                { type: 'Deploy', hash: '0x1234...5678', time: '2 hours ago', amount: `${token.totalSupply.toLocaleString()} ${token.symbol}` },
                { type: 'Transfer', hash: '0x2345...6789', time: '1 hour ago', amount: `1,000 ${token.symbol}` },
                { type: 'Transfer', hash: '0x3456...7890', time: '30 min ago', amount: `500 ${token.symbol}` },
              ].map((tx, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white bg-opacity-5 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      tx.type === 'Deploy' ? 'bg-green-500 bg-opacity-20' : 'bg-blue-500 bg-opacity-20'
                    }`}>
                      <span className="text-xs font-medium text-white">{tx.type.charAt(0)}</span>
                    </div>
                    <div>
                      <div className="text-white font-medium">{tx.type}</div>
                      <div className="text-blue-200 text-sm">{tx.time}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-medium">{tx.amount}</div>
                    <div className="text-blue-200 text-sm font-mono">{tx.hash}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Stats */}
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Key Metrics</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-blue-200 flex items-center">
                  <Coins className="w-4 h-4 mr-2" />
                  Total Supply
                </span>
                <span className="text-white font-medium">{token.totalSupply.toLocaleString()}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-blue-200 flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  Holders
                </span>
                <span className="text-white font-medium">{token.holders}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-blue-200 flex items-center">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Market Cap
                </span>
                <span className="text-white font-medium">${token.marketCap}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-blue-200 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Created
                </span>
                <span className="text-white font-medium">{formatDate(token.createdAt)}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Actions</h3>
            <div className="space-y-3">
              <button className="w-full cyber-button text-white py-3 rounded-lg font-medium">
                Add to Wallet
              </button>
              <button className="w-full bg-white bg-opacity-10 text-white py-3 rounded-lg font-medium hover:bg-opacity-20 transition-colors">
                View on Explorer
              </button>
              <button className="w-full bg-white bg-opacity-10 text-white py-3 rounded-lg font-medium hover:bg-opacity-20 transition-colors">
                Share Token
              </button>
            </div>
          </div>

          {/* Deployment Info */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Deployment</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200 text-sm">Gasless Deployment</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200 text-sm">AgentKit Powered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200 text-sm">Base Sepolia Network</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200 text-sm">ERC-20 Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenDetails;