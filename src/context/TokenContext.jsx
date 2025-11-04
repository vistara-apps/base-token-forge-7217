import React, { createContext, useContext, useState } from 'react';

const TokenContext = createContext();

export const useTokenContext = () => {
  const context = useContext(TokenContext);
  if (!context) {
    throw new Error('useTokenContext must be used within a TokenProvider');
  }
  return context;
};

export const TokenProvider = ({ children }) => {
  const [tokens, setTokens] = useState([
    {
      id: 1,
      name: "Demo Utility Token",
      symbol: "DUT",
      totalSupply: 1000000,
      decimals: "18",
      description: "A demonstration utility token showcasing the Token Forge platform capabilities.",
      category: "utility",
      status: "deployed",
      holders: 42,
      marketCap: "15,000",
      contractAddress: "0x1234567890123456789012345678901234567890",
      createdAt: new Date(Date.now() - 86400000).toISOString() // 1 day ago
    },
    {
      id: 2,
      name: "Gaming Rewards Token",
      symbol: "GRT",
      totalSupply: 5000000,
      decimals: "18",
      description: "Reward token for gaming achievements and in-game purchases.",
      category: "gaming",
      status: "deployed",
      holders: 128,
      marketCap: "32,500",
      contractAddress: "0x2345678901234567890123456789012345678901",
      createdAt: new Date(Date.now() - 172800000).toISOString() // 2 days ago
    }
  ]);

  const [stats, setStats] = useState({
    totalTokens: 2,
    totalSupply: 6,
    activeUsers: 170,
    gasSaved: 0.45
  });

  const createToken = (newToken) => {
    setTokens(prev => [newToken, ...prev]);
    setStats(prev => ({
      ...prev,
      totalTokens: prev.totalTokens + 1,
      totalSupply: prev.totalSupply + (newToken.totalSupply / 1000000),
      gasSaved: prev.gasSaved + 0.02
    }));
  };

  const value = {
    tokens,
    stats,
    createToken
  };

  return (
    <TokenContext.Provider value={value}>
      {children}
    </TokenContext.Provider>
  );
};