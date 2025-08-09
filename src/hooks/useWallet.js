import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAccount, useChainId, useDisconnect } from 'wagmi';
import {
  walletConnectSuccess,
  walletDisconnect,
  networkChange,
  setUIMessage
} from '../redux/action/walletActions';

// Chain ID to name mapping
const CHAIN_NAMES = {
  1: 'Ethereum',
  137: 'Polygon',
  42161: 'Arbitrum',
  8453: 'Base'
};

export const useWallet = () => {
  const dispatch = useDispatch();
  const walletState = useSelector(state => state.wallet);
  
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { disconnect } = useDisconnect();

  // Sync wagmi state with Redux
  useEffect(() => {
    if (isConnected && address) {
      const chainName = CHAIN_NAMES[chainId] || `Chain ${chainId}`;
      dispatch(walletConnectSuccess(address, chainId));
      dispatch(networkChange(chainId, chainName));
      dispatch(setUIMessage(`Connected to ${chainName}`, 'success'));
    } else if (!isConnected && walletState.isConnected) {
      dispatch(walletDisconnect());
      dispatch(setUIMessage('Wallet disconnected', 'info'));
    }
  }, [isConnected, address, chainId, dispatch, walletState.isConnected]);

  // Handle network changes
  useEffect(() => {
    if (isConnected && chainId && chainId !== walletState.chainId) {
      const chainName = CHAIN_NAMES[chainId] || `Chain ${chainId}`;
      dispatch(networkChange(chainId, chainName));
      dispatch(setUIMessage(`Switched to ${chainName}`, 'info'));
    }
  }, [chainId, isConnected, dispatch, walletState.chainId]);

  const handleDisconnect = () => {
    disconnect();
    dispatch(walletDisconnect());
  };

  return {
    ...walletState,
    disconnect: handleDisconnect,
    chainName: CHAIN_NAMES[walletState.chainId] || `Chain ${walletState.chainId}`
  };
};