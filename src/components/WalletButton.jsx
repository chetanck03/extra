import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useWallet } from '../hooks/useWallet';

const WalletButton = ({ className = '' }) => {
  const { isConnected, address, chainName } = useWallet();

  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
        const ready = mounted && authenticationStatus !== 'loading';
        const connected =
          ready &&
          account &&
          chain &&
          (!authenticationStatus ||
            authenticationStatus === 'authenticated');

        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              'style': {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <button 
                    onClick={openConnectModal} 
                    type="button"
                    className={`btn btn-primary ${className}`}
                  >
                    <i className="fa fa-wallet mr-2"></i>
                    Connect Wallet
                  </button>
                );
              }

              if (chain.unsupported) {
                return (
                  <button 
                    onClick={openChainModal} 
                    type="button"
                    className={`btn btn-warning ${className}`}
                  >
                    <i className="fa fa-exclamation-triangle mr-2"></i>
                    Wrong Network
                  </button>
                );
              }

              return (
                <div className="d-flex align-items-center">
                  <button
                    onClick={openChainModal}
                    className={`btn btn-outline-secondary mr-2 ${className}`}
                    type="button"
                  >
                    {chain.hasIcon && chain.iconUrl ? (
                      <div
                        style={{
                          background: chain.iconBackground || '#000',
                          width: 16,
                          height: 16,
                          borderRadius: '50%',
                          overflow: 'hidden',
                          marginRight: 8,
                          display: 'inline-block',
                          verticalAlign: 'middle'
                        }}
                      >
                        <img
                          alt={chain.name ?? 'Chain icon'}
                          src={chain.iconUrl}
                          style={{ 
                            width: '100%', 
                            height: '100%',
                            objectFit: 'cover'
                          }}
                          onError={(e) => {
                            console.log('Icon failed to load:', chain.iconUrl);
                            e.target.style.display = 'none';
                          }}
                        />
                      </div>
                    ) : (
                      <i className="fa fa-circle mr-2" style={{color: '#007bff'}}></i>
                    )}
                    {chain.name}
                  </button>

                  <button 
                    onClick={openAccountModal} 
                    type="button"
                    className={`btn btn-success ${className}`}
                  >
                    <i className="fa fa-user mr-2"></i>
                    {account.displayName}
                    {account.displayBalance
                      ? ` (${account.displayBalance})`
                      : ''}
                  </button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
};

export default WalletButton;