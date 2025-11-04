import React from 'react';
import { useTokenContext } from '../context/TokenContext';
import { Plus, TrendingUp, Users, Coins, Zap } from 'lucide-react';
import TokenCard from './TokenCard';

const Dashboard = ({ setActiveView, setSelectedToken }) => {
  const { tokens, stats } = useTokenContext();

  const quickStats = [
    { label: 'Total Tokens Created', value: stats.totalTokens, icon: Coins, color: 'from-blue-400 to-blue-600' },
    { label: 'Total Supply', value: `${stats.totalSupply}M`, icon: TrendingUp, color: 'from-green-400 to-green-600' },
    { label: 'Active Users', value: stats.activeUsers, icon: Users, color: 'from-purple-400 to-purple-600' },
    { label: 'Gas Saved', value: `${stats.gasSaved} ETH`, icon: Zap, color: 'from-yellow-400 to-yellow-600' },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Welcome Section */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-4">Welcome to Token Forge</h2>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto">
          Create, deploy, and manage custom ERC20 tokens on Base Sepolia with AI-powered suggestions and gasless transactions.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-6 hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-blue-100 text-sm">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-xl p-8 hover:scale-105 transition-transform duration-300">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
              <Plus className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Create New Token</h3>
            <p className="text-blue-100 mb-6">Launch your custom ERC20 token with AI-powered suggestions</p>
            <button
              onClick={() => setActiveView('create')}
              className="cyber-button text-white px-6 py-3 rounded-lg font-semibold"
            >
              Start Creating
            </button>
          </div>
        </div>

        <div className="glass-card rounded-xl p-8 hover:scale-105 transition-transform duration-300">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Gasless Transactions</h3>
            <p className="text-blue-100 mb-6">Deploy and interact with tokens without paying gas fees</p>
            <button className="bg-white bg-opacity-20 text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-30 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Recent Tokens */}
      {tokens.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Your Recent Tokens</h3>
            <button
              onClick={() => setActiveView('portfolio')}
              className="text-blue-300 hover:text-white transition-colors"
            >
              View All
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tokens.slice(0, 6).map((token, index) => (
              <TokenCard
                key={token.id}
                token={token}
                onClick={() => {
                  setSelectedToken(token);
                  setActiveView('details');
                }}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      )}

      {/* Getting Started */}
      {tokens.length === 0 && (
        <div className="glass-card rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h3>
          <p className="text-blue-100 mb-6 max-w-md mx-auto">
            Create your first token and join the Base ecosystem. Our AI will help you design the perfect tokenomics.
          </p>
          <button
            onClick={() => setActiveView('create')}
            className="cyber-button text-white px-8 py-4 rounded-lg font-semibold text-lg"
          >
            Create Your First Token
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;