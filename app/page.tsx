'use client';

import { useEffect, useState } from 'react';
import { Award, Calendar, Users, Sparkles } from 'lucide-react';
import { ConnectWallet } from './components/ConnectWallet';
import { EventCard } from './components/EventCard';
import { BadgeCollection } from './components/BadgeCollection';
import { MintBadgeModal } from './components/MintBadgeModal';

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

export default function Home() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showMintModal, setShowMintModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'events' | 'collection'>('events');

  // Mock events data
  const events: Event[] = [
    {
      id: '1',
      name: 'Base Builder Summit 2024',
      description: 'Join us for the biggest Base builder event of the year',
      date: '2024-03-15',
      imageUrl: '/event-1.png',
      hostName: 'Base Team',
      attendees: 1250,
      isEligible: true,
      hasMinted: false,
    },
    {
      id: '2',
      name: 'Onchain Gaming Hackathon',
      description: 'Build the future of gaming on Base',
      date: '2024-03-20',
      imageUrl: '/event-2.png',
      hostName: 'Base Gaming',
      attendees: 850,
      isEligible: true,
      hasMinted: false,
    },
    {
      id: '3',
      name: 'DeFi Deep Dive Workshop',
      description: 'Learn advanced DeFi strategies on Base',
      date: '2024-03-25',
      imageUrl: '/event-3.png',
      hostName: 'Base DeFi',
      attendees: 620,
      isEligible: false,
      hasMinted: false,
    },
  ];

  const handleMintBadge = (event: Event) => {
    setSelectedEvent(event);
    setShowMintModal(true);
  };

  return (
    <main className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">EventBadge</h1>
              <p className="text-sm text-fg/60">Verifiable Attendance</p>
            </div>
          </div>
          <ConnectWallet />
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-surface bg-gradient-to-b from-surface/50 to-transparent">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powered by Base</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-fg mb-4">
            Attend an Event or Stream
          </h2>
          <p className="text-lg text-fg/70 max-w-2xl mx-auto mb-8">
            Earn free, verifiable NFT badges and community recognition. 
            Build your onchain identity with proof of attendance.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-surface/50 rounded-lg p-6 border border-surface">
              <div className="text-3xl font-bold text-primary mb-2">2,500+</div>
              <div className="text-sm text-fg/60">Badges Minted</div>
            </div>
            <div className="bg-surface/50 rounded-lg p-6 border border-surface">
              <div className="text-3xl font-bold text-primary mb-2">150+</div>
              <div className="text-sm text-fg/60">Events Hosted</div>
            </div>
            <div className="bg-surface/50 rounded-lg p-6 border border-surface">
              <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
              <div className="text-sm text-fg/60">Active Users</div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('events')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'events'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-fg/60 hover:text-fg'
              }`}
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span className="font-medium">Upcoming Events</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('collection')}
              className={`py-4 px-2 border-b-2 transition-colors ${
                activeTab === 'collection'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-fg/60 hover:text-fg'
              }`}
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span className="font-medium">My Badges</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6">
          {activeTab === 'events' ? (
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-fg mb-2">Upcoming Events</h3>
                  <p className="text-fg/60">Attend events and mint your badges</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onMint={handleMintBadge}
                  />
                ))}
              </div>
            </div>
          ) : (
            <BadgeCollection />
          )}
        </div>
      </section>

      {/* Mint Modal */}
      {showMintModal && selectedEvent && (
        <MintBadgeModal
          event={selectedEvent}
          onClose={() => {
            setShowMintModal(false);
            setSelectedEvent(null);
          }}
        />
      )}
    </main>
  );
}
