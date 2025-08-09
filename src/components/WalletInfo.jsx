import React from 'react';
import { useWallet } from '../hooks/useWallet';

const WalletInfo = () => {
  const { isConnected, address, chainName, chainId } = useWallet();

  if (!isConnected) {
    return (
      <div className="card">
        <div className="card-body text-center">
          <i className="fa fa-wallet fa-3x text-muted mb-3"></i>
          <h5 className="card-title">Wallet Not Connected</h5>
          <p className="card-text text-muted">
            Connect your wallet to interact with blockchain features
          </p>
        </div>
      </div>
    );
  }

  const formatAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title d-flex align-items-center">
          <i className="fa fa-wallet text-success mr-2"></i>
          Wallet Connected
        </h5>
        
        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label small text-muted">Address</label>
              <div className="d-flex align-items-center">
                <code className="bg-light p-2 rounded flex-grow-1">
                  {formatAddress(address)}
                </code>
                <button 
                  className="btn btn-sm btn-outline-secondary ml-2"
                  onClick={() => navigator.clipboard.writeText(address)}
                  title="Copy address"
                >
                  <i className="fa fa-copy"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="mb-3">
              <label className="form-label small text-muted">Network</label>
              <div className="d-flex align-items-center">
                <span className="badge badge-primary p-2">
                  {chainName} (ID: {chainId})
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                <i className="fa fa-circle text-success mr-1"></i>
                Connected and ready for transactions
              </small>
              <a 
                href={`https://etherscan.io/address/${address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline-primary"
              >
                View on Explorer <i className="fa fa-external-link-alt"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WalletInfo;