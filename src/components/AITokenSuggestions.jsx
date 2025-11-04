import React, { useState, useEffect } from 'react';
import { X, Sparkles, Loader2, Lightbulb } from 'lucide-react';

const AITokenSuggestions = ({ onClose, onApply }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock AI suggestions - in a real app, this would call OpenAI API
  const mockSuggestions = [
    {
      name: "EcoReward Token",
      symbol: "ECO",
      totalSupply: "10000000",
      category: "reward",
      description: "A reward token for environmental conservation activities. Users earn ECO tokens by participating in eco-friendly actions and can redeem them for green products and services."
    },
    {
      name: "GameFi Coin",
      symbol: "GFC",
      totalSupply: "50000000",
      category: "gaming",
      description: "The native token for a play-to-earn gaming ecosystem. Players earn GFC through gameplay achievements and can use it for in-game purchases and NFT trading."
    },
    {
      name: "Community Governance Token",
      symbol: "CGT",
      totalSupply: "1000000",
      category: "governance",
      description: "A governance token for decentralized community decision-making. Holders can vote on proposals and shape the future direction of the platform."
    },
    {
      name: "Creator Economy Token",
      symbol: "CREATE",
      totalSupply: "25000000",
      category: "utility",
      description: "Empowers content creators with a utility token for monetizing their work. Fans can tip creators and access exclusive content using CREATE tokens."
    }
  ];

  useEffect(() => {
    // Simulate AI generation delay
    const timer = setTimeout(() => {
      setSuggestions(mockSuggestions);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="glass-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-white border-opacity-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">AI Token Suggestions</h3>
                <p className="text-blue-200 text-sm">AI-powered token ideas based on current trends</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 text-blue-400 animate-spin mx-auto mb-4" />
                <p className="text-white">AI is generating token suggestions...</p>
                <p className="text-blue-200 text-sm mt-2">Analyzing market trends and tokenomics</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="bg-white bg-opacity-5 rounded-lg p-6 hover:bg-opacity-10 transition-all duration-300 border border-white border-opacity-10"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {suggestion.symbol.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{suggestion.name}</h4>
                        <p className="text-blue-200 text-sm">{suggestion.symbol}</p>
                      </div>
                    </div>
                    <div className="px-2 py-1 bg-purple-500 bg-opacity-20 text-purple-300 rounded-full text-xs font-medium capitalize">
                      {suggestion.category}
                    </div>
                  </div>

                  <p className="text-blue-100 text-sm mb-4 line-clamp-3">
                    {suggestion.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-blue-200 mb-4">
                    <span>Supply: {parseInt(suggestion.totalSupply).toLocaleString()}</span>
                    <span>Decimals: 18</span>
                  </div>

                  <button
                    onClick={() => onApply(suggestion)}
                    className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all"
                  >
                    Use This Suggestion
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 p-4 bg-blue-500 bg-opacity-10 rounded-lg border border-blue-400 border-opacity-20">
            <div className="flex items-start space-x-3">
              <Lightbulb className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <h4 className="text-blue-300 font-medium mb-1">Pro Tip</h4>
                <p className="text-blue-200 text-sm">
                  These AI suggestions are based on current market trends and successful token models. 
                  You can customize any suggestion to fit your specific use case and vision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITokenSuggestions;