import React from 'react';
import { useSendTransaction, useAccount } from 'wagmi';
import { parseEther } from 'viem';

const TransactionTest = () => {
  const { address, isConnected } = useAccount();
  const { sendTransaction, isPending, error } = useSendTransaction();

  const handleSimpleTransfer = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      console.log('Attempting transaction...');
      const result = await sendTransaction({
        to: address, // Send to self
        value: parseEther('0.001'), // 0.001 ETH
      });
      console.log('Transaction result:', result);
    } catch (err) {
      console.error('Transaction error:', err);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="fa fa-flask mr-2"></i>
          Transaction Test
        </h5>
      </div>
      <div className="card-body">
        <p className="text-muted">
          Simple test to verify MetaMask opens correctly
        </p>
        
        {!isConnected ? (
          <div className="alert alert-warning">
            Please connect your wallet first
          </div>
        ) : (
          <div>
            <button 
              className="btn btn-primary"
              onClick={handleSimpleTransfer}
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <span className="spinner-border spinner-border-sm mr-2"></span>
                  Sending...
                </>
              ) : (
                <>
                  <i className="fa fa-paper-plane mr-2"></i>
                  Send 0.001 ETH to Self
                </>
              )}
            </button>
            
            {error && (
              <div className="alert alert-danger mt-3">
                <strong>Error:</strong> {error.message}
              </div>
            )}
            
            <div className="mt-3">
              <small className="text-muted">
                This will send 0.001 ETH to your own address as a test
              </small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionTest;