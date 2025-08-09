import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearUIMessage } from '../redux/action/walletActions';

const TransactionStatus = () => {
  const dispatch = useDispatch();
  const { transaction, uiMessage } = useSelector(state => state.wallet);

  // Auto-clear success messages after 5 seconds
  useEffect(() => {
    if (uiMessage.message && uiMessage.type === 'success') {
      const timer = setTimeout(() => {
        dispatch(clearUIMessage());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [uiMessage, dispatch]);

  const getAlertClass = (type) => {
    switch (type) {
      case 'success': return 'alert-success';
      case 'error': return 'alert-danger';
      case 'warning': return 'alert-warning';
      default: return 'alert-info';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return 'fa-check-circle';
      case 'error': return 'fa-exclamation-circle';
      case 'warning': return 'fa-exclamation-triangle';
      default: return 'fa-info-circle';
    }
  };

  return (
    <div className="transaction-status">
      {/* Transaction Loading State */}
      {transaction.isLoading && (
        <div className="alert alert-info d-flex align-items-center" role="alert">
          <div className="spinner-border spinner-border-sm mr-3" role="status">
            <span className="sr-only">Loading...</span>
          </div>
          <div>
            <strong>Preparing Transaction</strong>
            <div className="small">Please confirm in your wallet...</div>
          </div>
        </div>
      )}

      {/* Transaction Pending State */}
      {transaction.isPending && (
        <div className="alert alert-warning d-flex align-items-center" role="alert">
          <div className="spinner-border spinner-border-sm mr-3" role="status">
            <span className="sr-only">Loading...</span>
          </div>
          <div>
            <strong>Transaction Pending</strong>
            <div className="small">
              Waiting for confirmation...
              {transaction.hash && (
                <div>
                  <a 
                    href={`https://etherscan.io/tx/${transaction.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none"
                  >
                    View on Etherscan <i className="fa fa-external-link-alt"></i>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Transaction Success State */}
      {transaction.result && !transaction.isPending && !transaction.isLoading && (
        <div className="alert alert-success d-flex align-items-center" role="alert">
          <i className="fa fa-check-circle mr-3"></i>
          <div>
            <strong>Transaction Successful!</strong>
            <div className="small">
              Your transaction has been confirmed.
              {transaction.hash && (
                <div>
                  <a 
                    href={`https://etherscan.io/tx/${transaction.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none"
                  >
                    View on Etherscan <i className="fa fa-external-link-alt"></i>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Transaction Error State */}
      {transaction.error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="fa fa-exclamation-circle mr-3"></i>
          <div>
            <strong>Transaction Failed</strong>
            <div className="small">{transaction.error}</div>
          </div>
        </div>
      )}

      {/* General UI Messages */}
      {uiMessage.message && (
        <div className={`alert ${getAlertClass(uiMessage.type)} alert-dismissible fade show`} role="alert">
          <i className={`fa ${getIcon(uiMessage.type)} mr-2`}></i>
          {uiMessage.message}
          <button 
            type="button" 
            className="close" 
            onClick={() => dispatch(clearUIMessage())}
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default TransactionStatus;