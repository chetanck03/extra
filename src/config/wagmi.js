import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { mainnet, polygon, arbitrum, base, sepolia } from 'wagmi/chains';
import { http } from 'wagmi';

export const config = getDefaultConfig({
  appName: 'Ecommerce DApp',
  projectId: process.env.REACT_APP_WALLET_CONNECT_PROJECT_ID || 'b04ebf40969402704ce7d85ee2bb2c42',
  chains: [sepolia, mainnet, polygon, arbitrum, base],
  transports: {
    [sepolia.id]: http(`https://eth-sepolia.g.alchemy.com/v2/${process.env.REACT_APP_ALCHEMY_API_KEY}`),
    [mainnet.id]: http(`https://eth-mainnet.g.alchemy.com/v2/${process.env.REACT_APP_ALCHEMY_API_KEY}`),
  },
  ssr: false,
});