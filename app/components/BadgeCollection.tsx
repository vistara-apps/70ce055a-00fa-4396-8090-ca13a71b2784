'use client';

import { Award, ExternalLink, Share2 } from 'lucide-react';

interface Badge {
  id: string;
  eventName: string;
  mintDate: string;
  tokenId: string;
  imageUrl: string;
}

export function BadgeCollection() {
  // Mock badges data
  const badges: Badge[] = [
    {
      id: '1',
      eventName: 'Base Builder Summit 2023',
      mintDate: '2023-12-15',
      tokenId: '#1234',
      imageUrl: '/badge-1.png',
    },
    {
      id: '2',
      eventName: 'Onchain Gaming Expo',
      mintDate: '2023-11-20',
      tokenId: '#5678',
      imageUrl: '/badge-2.png',
    },
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (badges.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 rounded-full bg-surface/50 flex items-center justify-center mx-auto mb-4">
          <Award className="w-10 h-10 text-fg/40" />
        </div>
        <h3 className="text-xl font-bold text-fg mb-2">No Badges Yet</h3>
        <p className="text-fg/60 mb-6">Attend events to start collecting badges</p>
        <button className="px-6 py-2.5 rounded-lg bg-primary hover:bg-accent text-white font-medium transition-colors">
          Browse Events
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-fg mb-2">My Badge Collection</h3>
          <p className="text-fg/60">{badges.length} badges collected</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className="bg-surface rounded-lg border border-surface hover:border-primary/40 transition-all overflow-hidden group"
          >
            {/* Badge Image */}
            <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border-2 border-primary/30">
                  <Award className="w-16 h-16 text-primary" />
                </div>
              </div>
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-success/90 backdrop-blur-sm">
                <span className="text-xs font-medium text-white">{badge.tokenId}</span>
              </div>
            </div>

            {/* Badge Details */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-fg mb-2 group-hover:text-primary transition-colors">
                {badge.eventName}
              </h3>
              <p className="text-sm text-fg/60 mb-4">
                Minted on {formatDate(badge.mintDate)}
              </p>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Share</span>
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-surface hover:bg-surface/80 text-fg border border-surface transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
