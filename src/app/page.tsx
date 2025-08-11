'use client';

import WalletConnect from '../components/WalletConnect';
import TokenDashboard from '../components/TokenDashboard';
import TokenActions from '../components/TokenActions';
import TransactionHistory from '../components/TransactionHistory';
import ContractInfo from '../components/ContractInfo';
import { useWallet } from '../contexts/WalletContext';

export default function Home() {
  const { isConnected } = useWallet();

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to Warung Loyalty Token
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            A modern loyalty token system for your warung (small shop) built on the Stacks blockchain.
            Reward your customers, build loyalty, and grow your business with blockchain technology.
          </p>
          
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">SIP-010 Compliant</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Built following the standard fungible token protocol for maximum compatibility
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Secure & Transparent</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Powered by Stacks blockchain with full transparency and security
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Easy to Use</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Simple interface for minting, transferring, and managing loyalty tokens
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Wallet Connection */}
      <WalletConnect />

      {/* Contract Information - Always visible */}
      <ContractInfo />

      {/* Main Content - Only show when connected */}
      {isConnected && (
        <>
          {/* Token Dashboard */}
          <TokenDashboard />

          {/* Token Actions and Transaction History */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <TokenActions />
            <TransactionHistory />
          </div>

          {/* How it Works Section */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">How It Works</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  1
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Mint Tokens</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  As the shop owner, mint loyalty tokens to reward your customers for purchases and engagement
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  2
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Transfer & Earn</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Customers can transfer tokens between wallets and earn more through various shop activities
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  3
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Redeem Rewards</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Customers can burn tokens to redeem rewards, discounts, or special offers at your warung
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Call to Action for non-connected users */}
      {!isConnected && (
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-6 opacity-90">
            Connect your Stacks wallet to start managing your Warung Loyalty Tokens
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2 text-sm opacity-75">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Secure wallet connection
            </div>
            <div className="flex items-center gap-2 text-sm opacity-75">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Full transaction history
            </div>
            <div className="flex items-center gap-2 text-sm opacity-75">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Real-time token management
            </div>
          </div>
        </div>
      )}
    </div>
  );
}