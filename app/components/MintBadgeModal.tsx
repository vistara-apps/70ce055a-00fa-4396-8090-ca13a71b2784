'use client';

import { useState } from 'react';
import { X, Award, Loader2, CheckCircle2, ExternalLink } from 'lucide-react';

interface Event {
  id: string;
  name: string;
  description: string;
  date: string;
  imageUrl: string;
  hostName: string;
  attendees: number;
  isEligible: boolean;
  hasMinted: boolean;
}

interface MintBadgeModalProps {
  event: Event;
  onClose: () => void;
}

type MintStatus = 'idle' | 'minting' | 'success' | 'error';

export function MintBadgeModal({ event, onClose }: MintBadgeModalProps) {
  const [mintStatus, setMintStatus] = useState<MintStatus>('idle');
  const [txHash, setTxHash] = useState('');

  const handleMint = async () => {
    setMintStatus('minting');
    
    // Simulate minting transaction
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setMintStatus('success');
    setTxHash('0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-surface rounded-lg border border-primary/20 max-w-md w-full overflow-hidden shadow-[var(--shadow-card)]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface">
          <h2 className="text-xl font-bold text-fg">Mint Event Badge</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-bg transition-colors"
          >
            <X className="w-5 h-5 text-fg/60" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {mintStatus === 'idle' && (
            <>
              {/* Badge Preview */}
              <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-6 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border-2 border-primary/30">
                    <Award className="w-12 h-12 text-primary" />
                  </div>
                </div>
              </div>

              {/* Event Info */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-fg mb-2">{event.name}</h3>
                <p className="text-sm text-fg/60 mb-4">{event.description}</p>
                
                <div className="bg-bg rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-fg/60">Event Host</span>
                    <span className="text-fg font-medium">{event.hostName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-fg/60">Network</span>
                    <span className="text-fg font-medium">Base</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-fg/60">Gas Fee</span>
                    <span className="text-success font-medium">Free (Sponsored)</span>
                  </div>
                </div>
              </div>

              {/* Mint Button */}
              <button
                onClick={handleMint}
                className="w-full px-6 py-3 rounded-lg bg-primary hover:bg-accent text-white font-medium transition-colors shadow-[var(--shadow-button)]"
              >
                Mint Badge
              </button>
            </>
          )}

          {mintStatus === 'minting' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
              <h3 className="text-lg font-bold text-fg mb-2">Minting Your Badge</h3>
              <p className="text-sm text-fg/60">Please wait while we mint your badge onchain...</p>
            </div>
          )}

          {mintStatus === 'success' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-lg font-bold text-fg mb-2">Badge Minted Successfully!</h3>
              <p className="text-sm text-fg/60 mb-6">Your attendance badge has been minted to your wallet</p>
              
              <div className="bg-bg rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-fg/60">Transaction</span>
                  <a
                    href={`https://basescan.org/tx/${txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:text-accent transition-colors"
                  >
                    <span className="font-mono">{txHash.slice(0, 6)}...{txHash.slice(-4)}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-surface hover:bg-surface/80 text-fg border border-surface transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 px-4 py-2.5 rounded-lg bg-primary hover:bg-accent text-white font-medium transition-colors">
                  Share on Farcaster
                </button>
              </div>
            </div>
          )}

          {mintStatus === 'error' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-danger/20 flex items-center justify-center mx-auto mb-4">
                <X className="w-8 h-8 text-danger" />
              </div>
              <h3 className="text-lg font-bold text-fg mb-2">Minting Failed</h3>
              <p className="text-sm text-fg/60 mb-6">There was an error minting your badge. Please try again.</p>
              
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-surface hover:bg-surface/80 text-fg border border-surface transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMint}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-primary hover:bg-accent text-white font-medium transition-colors"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
