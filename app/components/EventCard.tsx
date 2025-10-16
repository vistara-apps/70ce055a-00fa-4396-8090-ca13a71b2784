'use client';

import { Calendar, Users, CheckCircle2, Clock } from 'lucide-react';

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

interface EventCardProps {
  event: Event;
  onMint: (event: Event) => void;
}

export function EventCard({ event, onMint }: EventCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-surface rounded-lg border border-surface hover:border-primary/40 transition-all overflow-hidden group">
      {/* Event Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-primary/30">
            <Calendar className="w-12 h-12 text-primary" />
          </div>
        </div>
        {event.hasMinted && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-success/90 backdrop-blur-sm flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span className="text-xs font-medium text-white">Minted</span>
          </div>
        )}
        {!event.isEligible && !event.hasMinted && (
          <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-fg/10 backdrop-blur-sm flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-fg/60" />
            <span className="text-xs font-medium text-fg/60">Not Eligible</span>
          </div>
        )}
      </div>

      {/* Event Details */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-fg mb-1 group-hover:text-primary transition-colors">
              {event.name}
            </h3>
            <p className="text-sm text-fg/60 line-clamp-2">{event.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-4 text-sm text-fg/60">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{event.attendees.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-surface">
          <div className="text-sm">
            <span className="text-fg/60">Hosted by </span>
            <span className="text-fg font-medium">{event.hostName}</span>
          </div>
        </div>

        {/* Mint Button */}
        <button
          onClick={() => onMint(event)}
          disabled={!event.isEligible || event.hasMinted}
          className={`w-full mt-4 px-4 py-2.5 rounded-lg font-medium transition-all ${
            event.hasMinted
              ? 'bg-success/20 text-success cursor-not-allowed'
              : event.isEligible
              ? 'bg-primary hover:bg-accent text-white shadow-[var(--shadow-button)]'
              : 'bg-surface border border-surface text-fg/40 cursor-not-allowed'
          }`}
        >
          {event.hasMinted ? 'Badge Minted' : event.isEligible ? 'Mint Badge' : 'Not Eligible'}
        </button>
      </div>
    </div>
  );
}
