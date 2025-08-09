// Wallet Connection Actions
export const WALLET_CONNECT_REQUEST = 'WALLET_CONNECT_REQUEST';
export const WALLET_CONNECT_SUCCESS = 'WALLET_CONNECT_SUCCESS';
export const WALLET_CONNECT_FAILURE = 'WALLET_CONNECT_FAILURE';
export const WALLET_DISCONNECT = 'WALLET_DISCONNECT';

// Network Actions
export const NETWORK_CHANGE = 'NETWORK_CHANGE';

// Transaction Actions
export const TRANSACTION_START = 'TRANSACTION_START';
export const TRANSACTION_PENDING = 'TRANSACTION_PENDING';
export const TRANSACTION_SUCCESS = 'TRANSACTION_SUCCESS';
export const TRANSACTION_FAILURE = 'TRANSACTION_FAILURE';
export const TRANSACTION_RESET = 'TRANSACTION_RESET';

// UI State Actions
export const SET_UI_MESSAGE = 'SET_UI_MESSAGE';
export const CLEAR_UI_MESSAGE = 'CLEAR_UI_MESSAGE';

// Wallet Connection Action Creators
export const walletConnectRequest = () => ({
  type: WALLET_CONNECT_REQUEST
});

export const walletConnectSuccess = (address, chainId) => ({
  type: WALLET_CONNECT_SUCCESS,
  payload: { address, chainId }
});

export const walletConnectFailure = (error) => ({
  type: WALLET_CONNECT_FAILURE,
  payload: error
});

export const walletDisconnect = () => ({
  type: WALLET_DISCONNECT
});

// Network Action Creators
export const networkChange = (chainId, chainName) => ({
  type: NETWORK_CHANGE,
  payload: { chainId, chainName }
});

// Transaction Action Creators
export const transactionStart = (type, data = {}) => ({
  type: TRANSACTION_START,
  payload: { type, data, timestamp: Date.now() }
});

export const transactionPending = (hash, type) => ({
  type: TRANSACTION_PENDING,
  payload: { hash, type, timestamp: Date.now() }
});

export const transactionSuccess = (hash, type, result = {}) => ({
  type: TRANSACTION_SUCCESS,
  payload: { hash, type, result, timestamp: Date.now() }
});

export const transactionFailure = (error, type) => ({
  type: TRANSACTION_FAILURE,
  payload: { error, type, timestamp: Date.now() }
});

export const transactionReset = () => ({
  type: TRANSACTION_RESET
});

// UI Message Action Creators
export const setUIMessage = (message, type = 'info') => ({
  type: SET_UI_MESSAGE,
  payload: { message, type, timestamp: Date.now() }
});

export const clearUIMessage = () => ({
  type: CLEAR_UI_MESSAGE
});