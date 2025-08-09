import { useDispatch, useSelector } from 'react-redux';
import { useWaitForTransactionReceipt, useWriteContract, useSendTransaction } from 'wagmi';
import {
  transactionStart,
  transactionPending,
  transactionSuccess,
  transactionFailure,
  transactionReset,
  setUIMessage
} from '../redux/action/walletActions';

export const useTransaction = () => {
  const dispatch = useDispatch();
  const transactionState = useSelector(state => state.wallet.transaction);
  
  const { writeContract, isPending: isWritePending } = useWriteContract();
  const { sendTransaction, isPending: isSendPending } = useSendTransaction();
  
  const { isLoading: isReceiptLoading, isSuccess: isReceiptSuccess } = useWaitForTransactionReceipt({
    hash: transactionState.hash,
  });

  const executeTransaction = async (transactionConfig, transactionType = 'transaction') => {
    try {
      dispatch(transactionStart(transactionType));
      dispatch(setUIMessage('Preparing transaction...', 'info'));
      
      let hash;
      
      // Check if it's a contract interaction or simple transfer
      if (transactionConfig.abi && transactionConfig.functionName) {
        // Contract interaction
        hash = await writeContract(transactionConfig);
      } else {
        // Simple ETH transfer
        hash = await sendTransaction({
          to: transactionConfig.to,
          value: transactionConfig.value,
          data: transactionConfig.data || '0x'
        });
      }
      
      dispatch(transactionPending(hash, transactionType));
      dispatch(setUIMessage('Transaction submitted! Check your wallet.', 'info'));
      
      return hash;
    } catch (error) {
      console.error('Transaction failed:', error);
      dispatch(transactionFailure(error.message, transactionType));
      dispatch(setUIMessage(`Transaction failed: ${error.message}`, 'error'));
      throw error;
    }
  };

  const resetTransaction = () => {
    dispatch(transactionReset());
  };

  // Handle transaction receipt
  if (isReceiptSuccess && transactionState.isPending) {
    dispatch(transactionSuccess(transactionState.hash, transactionState.type, { confirmed: true }));
    dispatch(setUIMessage('Transaction confirmed!', 'success'));
  }

  return {
    ...transactionState,
    isLoading: transactionState.isLoading || isWritePending || isSendPending || isReceiptLoading,
    executeTransaction,
    resetTransaction
  };
};