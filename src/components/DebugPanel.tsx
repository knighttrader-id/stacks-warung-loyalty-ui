'use client';

import React, { useState } from 'react';
import { useWallet } from '../contexts/WalletContext';
import { getContractConfig } from '../config/contracts';

const DebugPanel: React.FC = () => {
  const { network, userData, isConnected } = useWallet();
  const [isOpen, setIsOpen] = useState(false);
  const contractConfig = getContractConfig(network.chainId === 1);

  if (process.env.NODE_ENV === 'production') {
    return null; // Don't show in production
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-700 transition-colors"
      >
        🐛 Debug {isOpen ? '▼' : '▲'}
      </button>
      
      {isOpen && (
        <div className="absolute bottom-12 right-0 w-96 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl p-4 max-h-96 overflow-y-auto">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Debug Information
          </h3>
          
          <div className="space-y-3 text-sm">
            <div>
              <strong className="text-gray-700 dark:text-gray-300">Connection Status:</strong>
              <p className="text-gray-600 dark:text-gray-400">
                {isConnected ? '✅ Connected' : '❌ Not Connected'}
              </p>
            </div>

            <div>
              <strong className="text-gray-700 dark:text-gray-300">Network:</strong>
              <p className="text-gray-600 dark:text-gray-400">
                {network.chainId === 1 ? 'Mainnet' : 'Testnet'} (Chain ID: {network.chainId})
              </p>
            </div>

            <div>
              <strong className="text-gray-700 dark:text-gray-300">API Base URL:</strong>
              <p className="text-gray-600 dark:text-gray-400 break-all">
                {network.client.baseUrl}
              </p>
            </div>

            <div>
              <strong className="text-gray-700 dark:text-gray-300">Contract Address:</strong>
              <p className="text-gray-600 dark:text-gray-400 break-all">
                {contractConfig.address}
              </p>
            </div>

            <div>
              <strong className="text-gray-700 dark:text-gray-300">Contract Name:</strong>
              <p className="text-gray-600 dark:text-gray-400">
                {contractConfig.name}
              </p>
            </div>

            {userData && (
              <div>
                <strong className="text-gray-700 dark:text-gray-300">User Address:</strong>
                <p className="text-gray-600 dark:text-gray-400 break-all">
                  {userData.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet']}
                </p>
              </div>
            )}

            <div>
              <strong className="text-gray-700 dark:text-gray-300">Test API Call:</strong>
              <button
                onClick={async () => {
                  const testUrl = `${network.client.baseUrl}/v2/contracts/call-read/${contractConfig.address}/${contractConfig.name}/get-name`;
                  console.log('Testing API call:', testUrl);
                  
                  try {
                    const response = await fetch(testUrl, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        sender: userData?.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'] || contractConfig.address,
                        arguments: []
                      })
                    });
                    
                    console.log('Response status:', response.status);
                    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
                    
                    const text = await response.text();
                    console.log('Response text:', text);
                    
                    try {
                      const json = JSON.parse(text);
                      console.log('Parsed JSON:', json);
                    } catch (e) {
                      console.error('Failed to parse JSON:', e);
                    }
                  } catch (error) {
                    console.error('API test failed:', error);
                  }
                }}
                className="px-2 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
              >
                Test Contract Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebugPanel;
