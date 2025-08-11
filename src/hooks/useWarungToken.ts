'use client';

import { useState, useEffect, useCallback } from 'react';
import { useWallet } from '../contexts/WalletContext';
import {
  makeContractCall,
  broadcastTransaction,
  AnchorMode,
  PostConditionMode,
} from '@stacks/transactions';
import { Cl } from '@stacks/transactions';
import { getContractConfig } from '../config/contracts';
import { safeApiCall } from '../utils/api';

export interface TokenInfo {
  name: string;
  symbol: string;
  decimals: number;
  totalSupply: number;
  balance: number;
  hasErrors?: boolean;
  errorDetails?: string[];
}

export const useWarungToken = () => {
  const { userSession, userData, isConnected, network } = useWallet();
  const [tokenInfo, setTokenInfo] = useState<TokenInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch token information
  const fetchTokenInfo = useCallback(async () => {
    if (!isConnected || !userData) return;

    setLoading(true);
    setError(null);

    try {
      const userAddress = userData.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'];
      const contractConfig = getContractConfig(network.chainId === 1);
      const apiUrl = network.client.baseUrl;
      
      // Get token metadata with safe API calls
      const [nameResult, symbolResult, decimalsResult, totalSupplyResult, balanceResult] = await Promise.all([
        safeApiCall(`${apiUrl}/v2/contracts/call-read/${contractConfig.address}/${contractConfig.name}/get-name`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: userAddress,
            arguments: []
          })
        }),
        safeApiCall(`${apiUrl}/v2/contracts/call-read/${contractConfig.address}/${contractConfig.name}/get-symbol`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: userAddress,
            arguments: []
          })
        }),
        safeApiCall(`${apiUrl}/v2/contracts/call-read/${contractConfig.address}/${contractConfig.name}/get-decimals`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: userAddress,
            arguments: []
          })
        }),
        safeApiCall(`${apiUrl}/v2/contracts/call-read/${contractConfig.address}/${contractConfig.name}/get-total-supply`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: userAddress,
            arguments: []
          })
        }),
        safeApiCall(`${apiUrl}/v2/contracts/call-read/${contractConfig.address}/${contractConfig.name}/get-balance`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: userAddress,
            arguments: [`0x${Cl.serialize(Cl.principal(userAddress))}`]
          })
        })
      ]);

      // Check if any API calls failed
      const failedCalls = [nameResult, symbolResult, decimalsResult, totalSupplyResult, balanceResult]
        .filter(result => !result.success);
      
      if (failedCalls.length > 0) {
        console.warn('Some API calls failed:', failedCalls.map(f => f.error));
        // Don't throw error, just use default values and continue
      }

      // Type the contract response data
      interface ContractResponse {
        result?: {
          value?: {
            value?: string;
          } | number;
        };
      }

      const nameData = nameResult.success ? (nameResult.data as ContractResponse) : null;
      const symbolData = symbolResult.success ? (symbolResult.data as ContractResponse) : null;
      const decimalsData = decimalsResult.success ? (decimalsResult.data as ContractResponse) : null;
      const totalSupplyData = totalSupplyResult.success ? (totalSupplyResult.data as ContractResponse) : null;
      const balanceData = balanceResult.success ? (balanceResult.data as ContractResponse) : null;

      // Parse the responses with better error handling
      let name = 'Warung Loyalty Token';
      let symbol = 'WLT';
      let decimals = 6;
      let totalSupply = 0;
      let balance = 0;

      try {
        if (nameData?.result?.value && typeof nameData.result.value === 'object' && 'value' in nameData.result.value && typeof nameData.result.value.value === 'string') {
          name = Buffer.from(nameData.result.value.value.slice(2), 'hex').toString();
        }
      } catch (e) {
        console.warn('Failed to parse token name:', e);
      }

      try {
        if (symbolData?.result?.value && typeof symbolData.result.value === 'object' && 'value' in symbolData.result.value && typeof symbolData.result.value.value === 'string') {
          symbol = Buffer.from(symbolData.result.value.value.slice(2), 'hex').toString();
        }
      } catch (e) {
        console.warn('Failed to parse token symbol:', e);
      }

      try {
        if (decimalsData?.result?.value !== undefined && typeof decimalsData.result.value === 'number') {
          decimals = Number(decimalsData.result.value);
        }
      } catch (e) {
        console.warn('Failed to parse token decimals:', e);
      }

      try {
        if (totalSupplyData?.result?.value !== undefined && typeof totalSupplyData.result.value === 'number') {
          totalSupply = Number(totalSupplyData.result.value);
        }
      } catch (e) {
        console.warn('Failed to parse total supply:', e);
      }

      try {
        if (balanceData?.result?.value !== undefined && typeof balanceData.result.value === 'number') {
          balance = Number(balanceData.result.value);
        }
      } catch (e) {
        console.warn('Failed to parse balance:', e);
      }

      setTokenInfo({
        name,
        symbol,
        decimals,
        totalSupply,
        balance,
        hasErrors: failedCalls.length > 0,
        errorDetails: failedCalls.map(f => f.error || 'Unknown error')
      });
    } catch (err) {
      setError('Failed to fetch token information');
      console.error('Error fetching token info:', err);
    } finally {
      setLoading(false);
    }
  }, [isConnected, userData, network]);

  // Mint tokens (owner only)
  const mintTokens = async (amount: number, recipient: string) => {
    if (!userSession || !userData) throw new Error('Wallet not connected');

    const contractConfig = getContractConfig(network.chainId === 1);
    const txOptions = {
      contractAddress: contractConfig.address,
      contractName: contractConfig.name,
      functionName: 'mint',
      functionArgs: [
        Cl.uint(amount),
        Cl.principal(recipient)
      ],
      senderKey: userData.appPrivateKey,
      network,
      anchorMode: AnchorMode.Any,
      postConditionMode: PostConditionMode.Allow,
    };

    const transaction = await makeContractCall(txOptions);
    const broadcastResponse = await broadcastTransaction({ transaction, network });
    return broadcastResponse;
  };

  // Transfer tokens
  const transferTokens = async (amount: number, recipient: string, memo?: string) => {
    if (!userSession || !userData) throw new Error('Wallet not connected');

    const userAddress = userData.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'];
    const contractConfig = getContractConfig(network.chainId === 1);

    const txOptions = {
      contractAddress: contractConfig.address,
      contractName: contractConfig.name,
      functionName: 'transfer',
      functionArgs: [
        Cl.uint(amount),
        Cl.principal(userAddress),
        Cl.principal(recipient),
        memo ? Cl.some(Cl.buffer(Buffer.from(memo))) : Cl.none()
      ],
      senderKey: userData.appPrivateKey,
      network,
      anchorMode: AnchorMode.Any,
      postConditionMode: PostConditionMode.Allow,
    };

    const transaction = await makeContractCall(txOptions);
    const broadcastResponse = await broadcastTransaction({ transaction, network });
    return broadcastResponse;
  };

  // Burn tokens
  const burnTokens = async (amount: number, target?: string) => {
    if (!userSession || !userData) throw new Error('Wallet not connected');

    const userAddress = userData.profile.stxAddress[network.chainId === 1 ? 'mainnet' : 'testnet'];
    const targetAddress = target || userAddress;
    const contractConfig = getContractConfig(network.chainId === 1);

    const txOptions = {
      contractAddress: contractConfig.address,
      contractName: contractConfig.name,
      functionName: 'burn',
      functionArgs: [
        Cl.uint(amount),
        Cl.principal(targetAddress)
      ],
      senderKey: userData.appPrivateKey,
      network,
      anchorMode: AnchorMode.Any,
      postConditionMode: PostConditionMode.Allow,
    };

    const transaction = await makeContractCall(txOptions);
    const broadcastResponse = await broadcastTransaction({ transaction, network });
    return broadcastResponse;
  };

  useEffect(() => {
    if (isConnected) {
      fetchTokenInfo();
    }
  }, [isConnected, network, fetchTokenInfo]);

  return {
    tokenInfo,
    loading,
    error,
    fetchTokenInfo,
    mintTokens,
    transferTokens,
    burnTokens,
  };
};
