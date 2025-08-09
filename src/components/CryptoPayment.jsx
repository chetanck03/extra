import React, { useState } from 'react';
import { useTransaction } from '../hooks/useTransaction';
import { useWallet } from '../hooks/useWallet';
import { useSelector } from 'react-redux';
import { parseEther, parseUnits } from 'viem';

// Demo ERC20 token contract ABI (for loyalty tokens)
const ERC20_ABI = [
  {
    "inputs": [{ "internalType": "address", "name": "to", "type": "address" }, { "internalType": "uint256", "name": "amount", "type": "uint256" }],
    "name": "transfer",
    "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

// Demo contract address (replace with actual contract)
const LOYALTY_TOKEN_ADDRESS = '0x1234567890123456789012345678901234567890';

const CryptoPayment = () => {
  const { isConnected, address } = useWallet();
  const { isLoading, isPending, executeTransaction, resetTransaction } = useTransaction();
  const cartItems = useSelector(state => state.handleCart);
  const [paymentMethod, setPaymentMethod] = useState('eth');

  // Calculate total from cart
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.qty), 0);
  };

  const handleCryptoPayment = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    const total = calculateTotal();
    if (total === 0) {
      alert('Your cart is empty');
      return;
    }

    try {
      if (paymentMethod === 'eth') {
        // Simple ETH payment that will definitely trigger MetaMask
        await executeTransaction({
          to: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6', // Demo merchant address
          value: parseEther((total * 0.0001).toString()), // Convert to proper ETH amount
        }, 'payment');
      } else {
        // For demo, just do a simple ETH transfer instead of token
        await executeTransaction({
          to: '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6',
          value: parseEther((total * 0.0001).toString()),
        }, 'token_payment');
      }
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleRewardClaim = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    try {
      // Simple ETH transfer to simulate reward claim (this will definitely open MetaMask)
      await executeTransaction({
        to: address, // Send to self as demo reward
        value: parseEther('0.001'), // 0.001 ETH as demo reward
      }, 'reward_claim');
    } catch (error) {
      console.error('Reward claim failed:', error);
    }
  };

  const handleReset = () => {
    resetTransaction();
  };

  const total = calculateTotal();

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="mb-0">
          <i className="fa fa-credit-card mr-2"></i>
          Crypto Payment & Rewards
        </h5>
      </div>
      <div className="card-body">
        <p className="text-muted">
          Pay with cryptocurrency or claim loyalty rewards. Perfect for testing wallet transactions!
        </p>

        {!isConnected ? (
          <div className="alert alert-warning">
            <i className="fa fa-exclamation-triangle mr-2"></i>
            Please connect your wallet to use crypto payments
          </div>
        ) : (
          <div>
            {/* Cart Summary */}
            <div className="mb-4">
              <h6>Cart Summary</h6>
              {cartItems.length > 0 ? (
                <div>
                  <div className="bg-light p-3 rounded">
                    {cartItems.map((item, index) => (
                      <div key={index} className="d-flex justify-content-between">
                        <span>{item.title} x{item.qty}</span>
                        <span>${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))}
                    <hr />
                    <div className="d-flex justify-content-between font-weight-bold">
                      <span>Total:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="alert alert-info">
                  <i className="fa fa-shopping-cart mr-2"></i>
                  Your cart is empty. Add some products to test crypto payments!
                </div>
              )}
            </div>

            {/* Payment Method Selection */}
            {total > 0 && (
              <div className="mb-4">
                <h6>Payment Method</h6>
                <div className="form-group">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentMethod"
                      id="eth"
                      value="eth"
                      checked={paymentMethod === 'eth'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={isLoading || isPending}
                    />
                    <label className="form-check-label" htmlFor="eth">
                      <i className="fab fa-ethereum mr-2"></i>
                      Pay with ETH (~{(total * 0.0003).toFixed(4)} ETH)
                    </label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="paymentMethod"
                      id="token"
                      value="token"
                      checked={paymentMethod === 'token'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      disabled={isLoading || isPending}
                    />
                    <label className="form-check-label" htmlFor="token">
                      <i className="fa fa-coins mr-2"></i>
                      Pay with Loyalty Tokens ({total * 100} SHOP tokens)
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="d-flex gap-2 mb-3">
              {total > 0 && (
                <button
                  className="btn btn-success"
                  onClick={handleCryptoPayment}
                  disabled={isLoading || isPending}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm mr-2" role="status"></span>
                      Preparing Payment...
                    </>
                  ) : isPending ? (
                    <>
                      <span className="spinner-border spinner-border-sm mr-2" role="status"></span>
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <i className="fa fa-credit-card mr-2"></i>
                      Pay with Crypto
                    </>
                  )}
                </button>
              )}

              <button
                className="btn btn-primary"
                onClick={handleRewardClaim}
                disabled={isLoading || isPending}
              >
                {isLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm mr-2" role="status"></span>
                    Preparing...
                  </>
                ) : isPending ? (
                  <>
                    <span className="spinner-border spinner-border-sm mr-2" role="status"></span>
                    Claiming...
                  </>
                ) : (
                  <>
                    <i className="fa fa-gift mr-2"></i>
                    Claim 50 Reward Tokens
                  </>
                )}
              </button>

              {(isLoading || isPending) && (
                <button
                  className="btn btn-secondary"
                  onClick={handleReset}
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mt-3">
              <small className="text-muted">
                <i className="fa fa-info-circle mr-1"></i>
                This is a demo using test contract addresses.
                Perfect for testing wallet integration and transaction states!
              </small>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CryptoPayment;