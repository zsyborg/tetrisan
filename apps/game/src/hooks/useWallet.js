import { useWallet } from '@solana/wallet-adapter-react';

/**
 * Custom hook to manage Solana wallet connection
 * Wraps @solana/wallet-adapter-react hooks for easier access
 */
export const useWalletConnection = () => {
  const { publicKey, connected, connecting, disconnecting, connect, disconnect, select, wallet } = useWallet();

  return {
    publicKey,
    connected,
    connecting,
    disconnecting,
    connect,
    disconnect,
    select,
    wallet,
    walletAddress: publicKey ? publicKey.toBase58() : null,
  };
};
