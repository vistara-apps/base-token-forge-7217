import React from 'react';
import { TrendingUp, Users, Coins } from 'lucide-react';

const TokenCard = ({ token, onClick, delay = 0 }) => {
  return (
    <div
      className="glass-card rounded-xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">{token.symbol.charAt(0)}</span>
          </div>
          <div>
            <h3 className="text-white font-semibold">{token.name}</h3>
            <p className="text-blue-200 text-sm">{token.symbol}</p>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
          token.status === 'deployed' 
            ? 'bg-green-500 bg-opacity-20 text-green-300'
            : 'bg-yellow-500 bg-opacity-20 text-yellow-300'
        }`}>
          {token.status}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-200 flex items-center">
            <Coins className="w-4 h-4 mr-1" />
            Total Supply
          </span>
          <span className="text-white font-medium">{token.totalSupply.toLocaleString()}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-200 flex items-center">
            <Users className="w-4 h-4 mr-1" />
            Holders
          </span>
          <span className="text-white font-medium">{token.holders}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-blue-200 flex items-center">
            <TrendingUp className="w-4 h-4 mr-1" />
            Market Cap
          </span>
          <span className="text-white font-medium">${token.marketCap}</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white border-opacity-20">
        <p className="text-blue-100 text-sm line-clamp-2">{token.description}</p>
      </div>
    </div>
  );
};

export default TokenCard;