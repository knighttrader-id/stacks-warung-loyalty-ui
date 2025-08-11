'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppConfig, UserSession, showConnect } from '@stacks/connect';
import { STACKS_MAINNET, STACKS_TESTNET } from '@stacks/network';

interface UserData {
  profile: {
    stxAddress: {
      mainnet: string;
      testnet: string;
    };
  };
  appPrivateKey: string;
}

interface WalletContextType {
  userSession: UserSession | null;
  userData: UserData | null;
  isConnected: boolean;
  network: typeof STACKS_MAINNET | typeof STACKS_TESTNET;
  connectWallet: () => void;
  disconnectWallet: () => void;
  switchNetwork: (network: 'mainnet' | 'testnet') => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [userSession, setUserSession] = useState<UserSession | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [network, setNetwork] = useState<typeof STACKS_MAINNET | typeof STACKS_TESTNET>(STACKS_TESTNET);

  useEffect(() => {
    const appConfig = new AppConfig(['store_write', 'publish_data']);
    const session = new UserSession({ appConfig });
    setUserSession(session);

    if (session.isSignInPending()) {
      session.handlePendingSignIn().then((userData) => {
        setUserData(userData as UserData);
        setIsConnected(true);
      });
    } else if (session.isUserSignedIn()) {
      setUserData(session.loadUserData() as UserData);
      setIsConnected(true);
    }
  }, []);

  const connectWallet = () => {
    if (!userSession) return;
    
    showConnect({
      appDetails: {
        name: 'Warung Loyalty Token',
        icon: '/favicon.ico',
      },
      redirectTo: '/',
      onFinish: () => {
        window.location.reload();
      },
      userSession,
    });
  };

  const disconnectWallet = () => {
    if (userSession) {
      userSession.signUserOut('/');
      setUserData(null);
      setIsConnected(false);
    }
  };

  const switchNetwork = (networkType: 'mainnet' | 'testnet') => {
    if (networkType === 'mainnet') {
      setNetwork(STACKS_MAINNET);
    } else {
      setNetwork(STACKS_TESTNET);
    }
  };

  return (
    <WalletContext.Provider
      value={{
        userSession,
        userData,
        isConnected,
        network,
        connectWallet,
        disconnectWallet,
        switchNetwork,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
