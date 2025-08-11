// Contract configuration for different networks
export const CONTRACT_CONFIG = {
  testnet: {
    address: 'ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA',
    name: 'warung-loyalty-token-v2',
    fullId: 'ST3M6R2V839TT2JKDXWT8W8869VFZB3G9WS529TVA.warung-loyalty-token-v2'
  },
  mainnet: {
    address: '', // Add your mainnet contract address when deployed
    name: 'warung-loyalty-token-v2',
    fullId: '' // Will be set when mainnet address is available
  }
};

// Helper function to get contract config based on network
export const getContractConfig = (isMainnet: boolean) => {
  return isMainnet ? CONTRACT_CONFIG.mainnet : CONTRACT_CONFIG.testnet;
};

// Token metadata
export const TOKEN_METADATA = {
  name: 'Warung Loyalty Token',
  symbol: 'WLT',
  decimals: 6,
  description: 'A loyalty token system for your warung (small shop) built on Stacks blockchain'
};
