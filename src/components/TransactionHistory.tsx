'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { getContractConfig } from '../config/contracts';
import { safeApiCall } from '../utils/api';

interface Transaction {
  tx_id: string;
  tx_type: string;
  tx_status: string;
  block_height: number;
  burn_block_time: number;
  canonical: boolean;
  microblock_canonical: boolean;
  contract_call?: {
    contract_id: string;
    function_name: string;
    function_args: unknown[];
  };
}

const TransactionHistory: React.FC = () => {
  const { isConnected, userData, network } = useWallet();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = useCallback(async () => {
    if (!isConnected || !userData) return;

    setLoading(true);
    setError(null);

    try {
      const userAddress = userData.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'];
      
      const result = await safeApiCall(
        `${network.client.baseUrl}/extended/v1/address/${userAddress}/transactions?limit=50`
      );

      if (!result.success) {
        throw new Error(result.error || 'Failed to fetch transactions');
      }

      const data = result.data as { results: Transaction[] };
      
      const contractConfig = getContractConfig(network.chainId === 1);
      
      // Check if data has the expected structure
      if (!data || !Array.isArray(data.results)) {
        throw new Error('Invalid transaction data format');
      }
      
      // Filter for token-related transactions
      const tokenTransactions = data.results.filter((tx: Transaction) => 
        tx.contract_call?.contract_id === contractConfig.fullId ||
        tx.contract_call?.contract_id?.includes('warung-loyalty-token') ||
        tx.tx_type === 'token_transfer'
      );
      
      setTransactions(tokenTransactions);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to fetch transaction history');
    } finally {
      setLoading(false);
    }
  }, [isConnected, userData, network]);

  useEffect(() => {
    if (isConnected) {
      fetchTransactions();
    }
  }, [isConnected, network, fetchTransactions]);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTransactionIcon = (functionName?: string) => {
    switch (functionName) {
      case 'mint':
        return '⚡';
      case 'transfer':
        return '↗️';
      case 'burn':
        return '🔥';
      default:
        return '📄';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/20';
      case 'pending':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/20';
      case 'failed':
        return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
      default:
        return 'text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  if (!isConnected) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Transaction History
          </h3>
          <button
            onClick={fetchTransactions}
            disabled={loading}
            className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>
      </div>

      <div className="p-6">
        {loading && transactions.length === 0 ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-8">
            <svg className="w-12 h-12 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
            <button
              onClick={fetchTransactions}
              className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-md transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-8">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-600 dark:text-gray-400">No transactions found</p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
              Your token transactions will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {transactions.map((tx) => (
              <div
                key={tx.tx_id}
                className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center text-lg">
                    {getTransactionIcon(tx.contract_call?.function_name)}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                      {tx.contract_call?.function_name || tx.tx_type.replace('_', ' ')}
                    </p>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(tx.tx_status)}`}>
                      {tx.tx_status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    TX: {tx.tx_id}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    {formatDate(tx.burn_block_time)} • Block {tx.block_height}
                  </p>
                </div>
                
                <div className="flex-shrink-0">
                  <a
                    href={`${network.chainId === 1 ? 'https://explorer.stacks.co' : 'https://explorer.stacks.co/?chain=testnet'}/txid/${tx.tx_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-600 hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
                    title="View on explorer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
