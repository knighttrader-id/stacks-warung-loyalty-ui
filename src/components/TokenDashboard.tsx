'use client';

import React from 'react';
import { useWarungToken } from '../hooks/useWarungToken';
import { useWallet } from '../contexts/WalletContext';

const TokenDashboard: React.FC = () => {
  const { tokenInfo, loading, error, fetchTokenInfo } = useWarungToken();
  const { isConnected } = useWallet();

  if (!isConnected) {
    return null;
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
            <div className="animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="text-lg font-semibold text-red-800 dark:text-red-200">Error Loading Token Data</h3>
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
            <button
              onClick={fetchTokenInfo}
              className="mt-3 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-md transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!tokenInfo) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-6 text-center">
        <p className="text-gray-600 dark:text-gray-400">No token data available</p>
        <button
          onClick={fetchTokenInfo}
          className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md transition-colors"
        >
          Load Token Data
        </button>
      </div>
    );
  }

  const formatTokenAmount = (amount: number, decimals: number = 6) => {
    return (amount / Math.pow(10, decimals)).toLocaleString(undefined, {
      maximumFractionDigits: decimals,
      minimumFractionDigits: 0
    });
  };

  return (
    <div className="space-y-6">
      {/* Token Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Token Info */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{tokenInfo.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{tokenInfo.symbol}</p>
            </div>
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p>Decimals: {tokenInfo.decimals}</p>
          </div>
        </div>

        {/* Your Balance */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Your Balance</h3>
            <button
              onClick={fetchTokenInfo}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              title="Refresh balance"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatTokenAmount(tokenInfo.balance, tokenInfo.decimals)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tokenInfo.symbol}</p>
        </div>

        {/* Total Supply */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Total Supply</h3>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {formatTokenAmount(tokenInfo.totalSupply, tokenInfo.decimals)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{tokenInfo.symbol}</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Token Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your Ownership</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {tokenInfo.totalSupply > 0 
                ? ((tokenInfo.balance / tokenInfo.totalSupply) * 100).toFixed(4)
                : '0'
              }%
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Token Standard</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">SIP-010</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TokenDashboard;
