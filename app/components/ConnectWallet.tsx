'use client';

import { useState } from 'react';
import { Wallet } from 'lucide-react';

export function ConnectWallet() {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');

  const handleConnect = () => {
    // Mock wallet connection
    setIsConnected(true);
    setAddress('0x1234...5678');
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setAddress('');
  };

  if (isConnected) {
    return (
      <button
        onClick={handleDisconnect}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-primary/20 hover:border-primary/40 transition-colors"
      >
        <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
        <span className="text-sm font-medium text-fg">{address}</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary hover:bg-accent transition-colors shadow-[var(--shadow-button)]"
    >
      <Wallet className="w-5 h-5 text-white" />
      <span className="text-sm font-medium text-white">Connect Wallet</span>
    </button>
  );
}
