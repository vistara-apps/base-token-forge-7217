import React, { useState } from 'react';
import { useTokenContext } from '../context/TokenContext';
import { Sparkles, Loader2, ArrowLeft, Zap } from 'lucide-react';
import AITokenSuggestions from './AITokenSuggestions';

const TokenCreator = ({ setActiveView }) => {
  const { createToken } = useTokenContext();
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    totalSupply: '',
    decimals: '18',
    description: '',
    category: 'utility'
  });
  const [isCreating, setIsCreating] = useState(false);
  const [showAISuggestions, setShowAISuggestions] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCreating(true);
    
    try {
      // Simulate token creation with AgentKit gasless transaction
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const newToken = {
        ...formData,
        totalSupply: parseInt(formData.totalSupply),
        id: Date.now(),
        status: 'deployed',
        holders: 1,
        marketCap: '0',
        contractAddress: `0x${Math.random().toString(16).substr(2, 40)}`,
        createdAt: new Date().toISOString()
      };
      
      createToken(newToken);
      setActiveView('dashboard');
    } catch (error) {
      console.error('Token creation failed:', error);
    } finally {
      setIsCreating(false);
    }
  };

  const applyAISuggestion = (suggestion) => {
    setFormData(prev => ({
      ...prev,
      ...suggestion
    }));
    setShowAISuggestions(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setActiveView('dashboard')}
            className="p-2 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-3xl font-bold text-white">Create New Token</h2>
            <p className="text-blue-100">Deploy your custom ERC20 token on Base Sepolia</p>
          </div>
        </div>
        
        <button
          onClick={() => setShowAISuggestions(true)}
          className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI Suggestions</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Token Creation Form */}
        <div className="lg:col-span-2">
          <div className="glass-card rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">Token Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., My Awesome Token"
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Symbol</label>
                  <input
                    type="text"
                    name="symbol"
                    value={formData.symbol}
                    onChange={handleInputChange}
                    placeholder="e.g., MAT"
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">Total Supply</label>
                  <input
                    type="number"
                    name="totalSupply"
                    value={formData.totalSupply}
                    onChange={handleInputChange}
                    placeholder="e.g., 1000000"
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">Decimals</label>
                  <select
                    name="decimals"
                    value={formData.decimals}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="18">18 (Standard)</option>
                    <option value="8">8</option>
                    <option value="6">6</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="utility">Utility Token</option>
                  <option value="governance">Governance Token</option>
                  <option value="reward">Reward Token</option>
                  <option value="meme">Meme Token</option>
                  <option value="gaming">Gaming Token</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your token's purpose and utility..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white bg-opacity-10 border border-white border-opacity-20 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isCreating}
                className="w-full cyber-button text-white py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isCreating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Creating Token...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    <span>Deploy Token (Gasless)</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Token Preview */}
        <div className="space-y-6">
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4">Token Preview</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">
                    {formData.symbol ? formData.symbol.charAt(0) : '?'}
                  </span>
                </div>
                <div>
                  <div className="text-white font-medium">
                    {formData.name || 'Token Name'}
                  </div>
                  <div className="text-blue-200 text-sm">
                    {formData.symbol || 'SYMBOL'}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-200">Total Supply:</span>
                  <span className="text-white">
                    {formData.totalSupply ? parseInt(formData.totalSupply).toLocaleString() : '0'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Decimals:</span>
                  <span className="text-white">{formData.decimals}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-200">Category:</span>
                  <span className="text-white capitalize">{formData.category}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6">
            <h3 className="text-white font-semibold mb-4">Gasless Deployment</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200">AgentKit Integration</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200">Zero Gas Fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200">Base Sepolia Network</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-blue-200">ERC20 Standard</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Suggestions Modal */}
      {showAISuggestions && (
        <AITokenSuggestions
          onClose={() => setShowAISuggestions(false)}
          onApply={applyAISuggestion}
        />
      )}
    </div>
  );
};

export default TokenCreator;