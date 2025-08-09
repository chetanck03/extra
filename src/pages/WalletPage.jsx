import React from 'react';
import { Navbar, Footer } from '../components';
import WalletInfo from '../components/WalletInfo';
import CryptoPayment from '../components/CryptoPayment';
import TransactionStatus from '../components/TransactionStatus';
import TransactionTest from '../components/TransactionTest';

const WalletPage = () => {
  return (
    <>
      <Navbar />
      <div className="container my-3 py-3">
        <h1 className="text-center mb-5">Wallet Dashboard</h1>
        
        {/* Transaction Status - Always visible for feedback */}
        <div className="row mb-4">
          <div className="col-12">
            <TransactionStatus />
          </div>
        </div>

        <div className="row">
          {/* Wallet Information */}
          <div className="col-lg-4 mb-4">
            <WalletInfo />
          </div>

          {/* Crypto Payment Demo */}
          <div className="col-lg-4 mb-4">
            <CryptoPayment />
          </div>

          {/* Transaction Test */}
          <div className="col-lg-4 mb-4">
            <TransactionTest />
          </div>
        </div>

        {/* Additional Demo Features */}
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">
                  <i className="fa fa-cogs mr-2"></i>
                  Blockchain Integration Features
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-4">
                    <div className="text-center p-3">
                      <i className="fa fa-plug fa-2x text-primary mb-2"></i>
                      <h6>Wallet Connection</h6>
                      <p className="small text-muted">
                        Connect/disconnect MetaMask and other wallets with real-time status updates
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center p-3">
                      <i className="fa fa-network-wired fa-2x text-success mb-2"></i>
                      <h6>Network Detection</h6>
                      <p className="small text-muted">
                        Automatic detection of network changes (Ethereum, Polygon, etc.)
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-center p-3">
                      <i className="fa fa-sync-alt fa-2x text-info mb-2"></i>
                      <h6>UI State Sync</h6>
                      <p className="small text-muted">
                        Real-time UI updates during transaction lifecycle with loading states
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default WalletPage;