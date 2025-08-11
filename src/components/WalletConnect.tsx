'use client';

import React from 'react';
import { useWallet } from '../contexts/WalletContext';

const WalletConnect: React.FC = () => {
  const { isConnected, userData, connectWallet, disconnectWallet, network, switchNetwork } = useWallet();

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  if (isConnected && userData) {
    const userAddress = userData.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'];
    
    return (
      <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <div>
            <p className="text-sm font-medium text-green-800 dark:text-green-200">
              Connected as {formatAddress(userAddress)}
            </p>
            <p className="text-xs text-green-600 dark:text-green-400">
              Network: {network.chainId === 1 ? 'Mainnet' : 'Testnet'}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2 ml-auto">
          <button
            onClick={() => switchNetwork(network.chainId === 1 ? 'testnet' : 'mainnet')}
            className="px-3 py-1 text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-md hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
          >
            Switch to {network.chainId === 1 ? 'Testnet' : 'Mainnet'}
          </button>
          <button
            onClick={disconnectWallet}
            className="px-3 py-1 text-xs bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-md hover:bg-red-200 dark:hover:bg-red-800 transition-colors"
          >
            Disconnect
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Connect Your Wallet
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Connect your Stacks wallet to interact with Warung Loyalty Tokens
        </p>
      </div>
      
      <button
        onClick={connectWallet}
        className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        Connect Wallet
      </button>
    </div>
  );
};

export default WalletConnect;
