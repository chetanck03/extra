// Wallet Integration Test Utilities

export const testWalletConnection = () => {
  console.log('🔍 Testing Wallet Integration...');
  
  // Check if Web3 is available
  if (typeof window.ethereum !== 'undefined') {
    console.log('✅ MetaMask detected');
  } else {
    console.log('❌ MetaMask not detected');
  }
  
  // Check Redux store structure
  const store = require('../redux/store').default;
  const state = store.getState();
  
  if (state.wallet) {
    console.log('✅ Wallet reducer properly integrated');
    console.log('📊 Initial wallet state:', state.wallet);
  } else {
    console.log('❌ Wallet reducer not found in store');
  }
  
  // Check if wagmi config is loaded
  try {
    const config = require('../config/wagmi').config;
    console.log('✅ Wagmi configuration loaded');
    console.log('🌐 Supported chains:', config.chains.map(c => c.name));
  } catch (error) {
    console.log('❌ Wagmi configuration error:', error.message);
  }
};

export const logTransactionStates = () => {
  console.log('📋 Transaction State Reference:');
  console.log('- isLoading: Preparing transaction (show spinner)');
  console.log('- isPending: Waiting for confirmation (show pending UI)');
  console.log('- result: Transaction successful (show success message)');
  console.log('- error: Transaction failed (show error message)');
};

// Network information helper
export const getNetworkInfo = (chainId) => {
  const networks = {
    1: { name: 'Ethereum', explorer: 'https://etherscan.io' },
    137: { name: 'Polygon', explorer: 'https://polygonscan.com' },
    42161: { name: 'Arbitrum', explorer: 'https://arbiscan.io' },
    8453: { name: 'Base', explorer: 'https://basescan.org' }
  };
  
  return networks[chainId] || { name: `Chain ${chainId}`, explorer: '#' };
};

// Run tests in development
if (process.env.NODE_ENV === 'development') {
  // Delay to ensure components are loaded
  setTimeout(() => {
    testWalletConnection();
    logTransactionStates();
  }, 2000);
}