import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Bell, Settings } from 'lucide-react';

const Header = () => {
  const { isConnected } = useAccount();

  return (
    <header className="bg-white bg-opacity-10 backdrop-filter backdrop-blur-lg border-b border-white border-opacity-20">
      <div className="px-4 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-white">Base Token Forge</h1>
            {isConnected && (
              <span className="px-3 py-1 bg-green-500 bg-opacity-20 text-green-300 rounded-full text-sm font-medium">
                Base Sepolia
              </span>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            {isConnected && (
              <>
                <button className="p-2 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                </button>
                <button className="p-2 text-white hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;