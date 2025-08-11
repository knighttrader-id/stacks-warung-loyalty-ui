'use client';

import React, { useState } from 'react';
import { useWarungToken } from '../hooks/useWarungToken';
import { useWallet } from '../contexts/WalletContext';

const TokenActions: React.FC = () => {
  const { mintTokens, transferTokens, burnTokens, fetchTokenInfo, tokenInfo } = useWarungToken();
  const { isConnected, userData, network } = useWallet();
  
  // Form states
  const [activeTab, setActiveTab] = useState<'mint' | 'transfer' | 'burn'>('transfer');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Form data
  const [mintAmount, setMintAmount] = useState('');
  const [mintRecipient, setMintRecipient] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferRecipient, setTransferRecipient] = useState('');
  const [transferMemo, setTransferMemo] = useState('');
  const [burnAmount, setBurnAmount] = useState('');
  const [burnTarget, setBurnTarget] = useState('');

  if (!isConnected) {
    return null;
  }

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mintAmount || !mintRecipient) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const amount = Math.floor(parseFloat(mintAmount) * Math.pow(10, 6)); // Convert to micro-tokens
      const result = await mintTokens(amount, mintRecipient);
      
      setSuccess(`Mint transaction submitted! TX ID: ${result.txid}`);
      setMintAmount('');
      setMintRecipient('');
      
      // Refresh token info after a delay
      setTimeout(() => {
        fetchTokenInfo();
      }, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to mint tokens');
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount || !transferRecipient) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const amount = Math.floor(parseFloat(transferAmount) * Math.pow(10, 6)); // Convert to micro-tokens
      const result = await transferTokens(amount, transferRecipient, transferMemo || undefined);
      
      setSuccess(`Transfer transaction submitted! TX ID: ${result.txid}`);
      setTransferAmount('');
      setTransferRecipient('');
      setTransferMemo('');
      
      // Refresh token info after a delay
      setTimeout(() => {
        fetchTokenInfo();
      }, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to transfer tokens');
    } finally {
      setLoading(false);
    }
  };

  const handleBurn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!burnAmount) return;

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const amount = Math.floor(parseFloat(burnAmount) * Math.pow(10, 6)); // Convert to micro-tokens
      const target = burnTarget || undefined;
      const result = await burnTokens(amount, target);
      
      setSuccess(`Burn transaction submitted! TX ID: ${result.txid}`);
      setBurnAmount('');
      setBurnTarget('');
      
      // Refresh token info after a delay
      setTimeout(() => {
        fetchTokenInfo();
      }, 3000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to burn tokens');
    } finally {
      setLoading(false);
    }
  };

  const userAddress = userData?.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      {/* API Error Warning */}
      {tokenInfo?.hasErrors && (
        <div className="m-6 mb-0 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-yellow-600 dark:text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                API Connection Issues
              </h3>
              <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                Some contract data couldn&apos;t be loaded. Default values are being used.
              </p>
              {process.env.NODE_ENV === 'development' && tokenInfo.errorDetails && (
                <details className="mt-2">
                  <summary className="text-xs text-yellow-600 dark:text-yellow-400 cursor-pointer">
                    Error Details
                  </summary>
                  <ul className="text-xs text-yellow-600 dark:text-yellow-400 mt-1 list-disc list-inside">
                    {tokenInfo.errorDetails.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </details>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8 px-6 pt-6">
          {[
            { id: 'transfer', label: 'Transfer', icon: '↗️' },
            { id: 'mint', label: 'Mint', icon: '⚡' },
            { id: 'burn', label: 'Burn', icon: '🔥' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'mint' | 'transfer' | 'burn')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-orange-500 text-orange-600 dark:text-orange-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        {/* Status Messages */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p className="text-sm text-green-800 dark:text-green-200">{success}</p>
            </div>
          </div>
        )}

        {/* Transfer Form */}
        {activeTab === 'transfer' && (
          <form onSubmit={handleTransfer} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Amount
              </label>
              <input
                type="number"
                value={transferAmount}
                onChange={(e) => setTransferAmount(e.target.value)}
                placeholder="0.000000"
                step="0.000001"
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recipient Address
              </label>
              <input
                type="text"
                value={transferRecipient}
                onChange={(e) => setTransferRecipient(e.target.value)}
                placeholder="ST1ALICE..."
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Memo (Optional)
              </label>
              <input
                type="text"
                value={transferMemo}
                onChange={(e) => setTransferMemo(e.target.value)}
                placeholder="Payment for..."
                maxLength={34}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-medium rounded-md transition-colors"
            >
              {loading ? 'Processing...' : 'Transfer Tokens'}
            </button>
          </form>
        )}

        {/* Mint Form */}
        {activeTab === 'mint' && (
          <form onSubmit={handleMint} className="space-y-4">
            <div className="mb-4 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                ⚠️ Only the contract owner can mint tokens
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Amount to Mint
              </label>
              <input
                type="number"
                value={mintAmount}
                onChange={(e) => setMintAmount(e.target.value)}
                placeholder="0.000000"
                step="0.000001"
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Recipient Address
              </label>
              <input
                type="text"
                value={mintRecipient}
                onChange={(e) => setMintRecipient(e.target.value)}
                placeholder={userAddress || "ST1ALICE..."}
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setMintRecipient(userAddress || '')}
                className="mt-2 text-sm text-orange-600 hover:text-orange-700 dark:text-orange-400"
              >
                Use my address
              </button>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium rounded-md transition-colors"
            >
              {loading ? 'Processing...' : 'Mint Tokens'}
            </button>
          </form>
        )}

        {/* Burn Form */}
        {activeTab === 'burn' && (
          <form onSubmit={handleBurn} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Amount to Burn
              </label>
              <input
                type="number"
                value={burnAmount}
                onChange={(e) => setBurnAmount(e.target.value)}
                placeholder="0.000000"
                step="0.000001"
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Target Address (Leave empty to burn your own tokens)
              </label>
              <input
                type="text"
                value={burnTarget}
                onChange={(e) => setBurnTarget(e.target.value)}
                placeholder={userAddress || "ST1ALICE..."}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
              />
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                Note: You can only burn your own tokens or others&apos; tokens if you&apos;re the contract owner
              </p>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-medium rounded-md transition-colors"
            >
              {loading ? 'Processing...' : 'Burn Tokens'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TokenActions;
