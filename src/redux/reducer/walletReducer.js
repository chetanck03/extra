import {
  WALLET_CONNECT_REQUEST,
  WALLET_CONNECT_SUCCESS,
  WALLET_CONNECT_FAILURE,
  WALLET_DISCONNECT,
  NETWORK_CHANGE,
  TRANSACTION_START,
  TRANSACTION_PENDING,
  TRANSACTION_SUCCESS,
  TRANSACTION_FAILURE,
  TRANSACTION_RESET,
  SET_UI_MESSAGE,
  CLEAR_UI_MESSAGE
} from '../action/walletActions';

const initialState = {
  // Wallet State
  isConnected: false,
  isConnecting: false,
  address: null,
  chainId: null,
  chainName: null,
  error: null,
  
  // Transaction State
  transaction: {
    isLoading: false,
    isPending: false,
    hash: null,
    type: null,
    error: null,
    result: null,
    timestamp: null
  },
  
  // UI State
  uiMessage: {
    message: null,
    type: 'info', // 'info', 'success', 'warning', 'error'
    timestamp: null
  }
};

const walletReducer = (state = initialState, action) => {
  switch (action.type) {
    case WALLET_CONNECT_REQUEST:
      return {
        ...state,
        isConnecting: true,
        error: null
      };
      
    case WALLET_CONNECT_SUCCESS:
      return {
        ...state,
        isConnected: true,
        isConnecting: false,
        address: action.payload.address,
        chainId: action.payload.chainId,
        error: null
      };
      
    case WALLET_CONNECT_FAILURE:
      return {
        ...state,
        isConnected: false,
        isConnecting: false,
        address: null,
        chainId: null,
        error: action.payload
      };
      
    case WALLET_DISCONNECT:
      return {
        ...state,
        isConnected: false,
        isConnecting: false,
        address: null,
        chainId: null,
        error: null
      };
      
    case NETWORK_CHANGE:
      return {
        ...state,
        chainId: action.payload.chainId,
        chainName: action.payload.chainName
      };
      
    case TRANSACTION_START:
      return {
        ...state,
        transaction: {
          ...state.transaction,
          isLoading: true,
          isPending: false,
          type: action.payload.type,
          error: null,
          result: null,
          timestamp: action.payload.timestamp
        }
      };
      
    case TRANSACTION_PENDING:
      return {
        ...state,
        transaction: {
          ...state.transaction,
          isLoading: false,
          isPending: true,
          hash: action.payload.hash,
          type: action.payload.type,
          timestamp: action.payload.timestamp
        }
      };
      
    case TRANSACTION_SUCCESS:
      return {
        ...state,
        transaction: {
          ...state.transaction,
          isLoading: false,
          isPending: false,
          hash: action.payload.hash,
          type: action.payload.type,
          result: action.payload.result,
          error: null,
          timestamp: action.payload.timestamp
        }
      };
      
    case TRANSACTION_FAILURE:
      return {
        ...state,
        transaction: {
          ...state.transaction,
          isLoading: false,
          isPending: false,
          error: action.payload.error,
          type: action.payload.type,
          timestamp: action.payload.timestamp
        }
      };
      
    case TRANSACTION_RESET:
      return {
        ...state,
        transaction: {
          isLoading: false,
          isPending: false,
          hash: null,
          type: null,
          error: null,
          result: null,
          timestamp: null
        }
      };
      
    case SET_UI_MESSAGE:
      return {
        ...state,
        uiMessage: {
          message: action.payload.message,
          type: action.payload.type,
          timestamp: action.payload.timestamp
        }
      };
      
    case CLEAR_UI_MESSAGE:
      return {
        ...state,
        uiMessage: {
          message: null,
          type: 'info',
          timestamp: null
        }
      };
      
    default:
      return state;
  }
};

export default walletReducer;