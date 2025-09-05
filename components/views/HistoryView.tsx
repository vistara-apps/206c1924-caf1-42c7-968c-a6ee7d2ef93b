'use client';

import { useState } from 'react';
import { Calendar, MapPin, Clock, Share2 } from 'lucide-react';
import { ShareCardButton } from '../ShareCardButton';
import { mockInteractions } from '@/lib/mock-data';
import { InteractionRecord } from '@/lib/types';
import { formatDate, formatDuration } from '@/lib/utils';

export function HistoryView() {
  const [selectedInteraction, setSelectedInteraction] = useState<InteractionRecord | null>(null);

  const handleGenerateCard = async (interaction: InteractionRecord): Promise<string> => {
    // Simulate card generation
    console.log('Generating share card for interaction:', interaction.recordId);
    
    // In a real app, this would:
    // 1. Generate content using OpenAI
    // 2. Upload to IPFS via Pinata
    // 3. Return the shareable URL
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    return `https://ipfs.io/ipfs/example-cid-${interaction.recordId}`;
  };

  if (selectedInteraction) {
    return (
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedInteraction(null)}
            className="text-primary hover:text-primary/80 transition-colors duration-200"
          >
            ← Back to History
          </button>
        </div>

        {/* Interaction Details */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-text-primary mb-4">
            Interaction Details
          </h2>

          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Calendar size={20} className="text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Date & Time</p>
                <p className="font-medium text-text-primary">
                  {formatDate(selectedInteraction.timestamp)}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Clock size={20} className="text-text-secondary" />
              <div>
                <p className="text-sm text-text-secondary">Duration</p>
                <p className="font-medium text-text-primary">
                  {formatDuration(selectedInteraction.duration)}
                </p>
              </div>
            </div>

            {selectedInteraction.location && (
              <div className="flex items-center space-x-3">
                <MapPin size={20} className="text-text-secondary" />
                <div>
                  <p className="text-sm text-text-secondary">Location</p>
                  <p className="font-medium text-text-primary">
                    {selectedInteraction.location.address || 
                     `${selectedInteraction.location.latitude}, ${selectedInteraction.location.longitude}`}
                  </p>
                </div>
              </div>
            )}

            {selectedInteraction.notes && (
              <div>
                <p className="text-sm text-text-secondary mb-2">Notes</p>
                <p className="text-text-primary bg-gray-50 p-3 rounded-lg">
                  {selectedInteraction.notes}
                </p>
              </div>
            )}

            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                selectedInteraction.alertSent ? 'bg-green-500' : 'bg-gray-300'
              }`}></div>
              <div>
                <p className="text-sm text-text-secondary">Emergency Alert</p>
                <p className="font-medium text-text-primary">
                  {selectedInteraction.alertSent ? 'Sent to trusted contacts' : 'Not sent'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Share Card */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Share Documentation
          </h3>
          <ShareCardButton
            interaction={selectedInteraction}
            onGenerateCard={handleGenerateCard}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Interaction History</h2>
        <p className="text-text-secondary">
          Your recorded police interactions and documentation
        </p>
      </div>

      {/* Interactions List */}
      <div className="space-y-4">
        {mockInteractions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-text-secondary mb-2">No interactions recorded</p>
            <p className="text-sm text-text-secondary">
              Your recorded interactions will appear here
            </p>
          </div>
        ) : (
          mockInteractions.map((interaction) => (
            <div
              key={interaction.recordId}
              onClick={() => setSelectedInteraction(interaction)}
              className="glass-card p-4 cursor-pointer hover:shadow-lg transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-medium text-text-primary">
                    {interaction.notes || 'Police Interaction'}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    {formatDate(interaction.timestamp)}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {interaction.alertSent && (
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  )}
                  {interaction.sharedCardUrl && (
                    <Share2 size={16} className="text-primary" />
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} className="text-text-secondary" />
                    <span className="text-text-secondary">
                      {formatDuration(interaction.duration)}
                    </span>
                  </div>
                  {interaction.location && (
                    <div className="flex items-center space-x-1">
                      <MapPin size={14} className="text-text-secondary" />
                      <span className="text-text-secondary">Location saved</span>
                    </div>
                  )}
                </div>
                <span className="text-primary font-medium">View Details →</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
