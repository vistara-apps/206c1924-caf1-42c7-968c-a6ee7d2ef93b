'use client';

import { useState } from 'react';
import { Share2, Download, ExternalLink } from 'lucide-react';
import { InteractionRecord } from '@/lib/types';

interface ShareCardButtonProps {
  interaction: InteractionRecord;
  onGenerateCard: (interaction: InteractionRecord) => Promise<string>;
}

export function ShareCardButton({ interaction, onGenerateCard }: ShareCardButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [cardUrl, setCardUrl] = useState<string | null>(interaction.sharedCardUrl || null);

  const handleGenerateCard = async () => {
    setIsGenerating(true);
    try {
      const url = await onGenerateCard(interaction);
      setCardUrl(url);
    } catch (error) {
      console.error('Failed to generate share card:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShare = async () => {
    if (!cardUrl) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Police Interaction Record',
          text: 'Documentation of police interaction',
          url: cardUrl,
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(cardUrl);
        alert('Link copied to clipboard');
      } catch (error) {
        console.error('Error copying to clipboard:', error);
      }
    }
  };

  return (
    <div className="space-y-3">
      {!cardUrl ? (
        <button
          onClick={handleGenerateCard}
          disabled={isGenerating}
          className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
            isGenerating
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'btn-primary'
          }`}
        >
          <div className="flex items-center justify-center space-x-2">
            <Download size={20} />
            <span>
              {isGenerating ? 'Generating Card...' : 'Generate Share Card'}
            </span>
          </div>
        </button>
      ) : (
        <div className="space-y-2">
          <button
            onClick={handleShare}
            className="w-full btn-primary"
          >
            <div className="flex items-center justify-center space-x-2">
              <Share2 size={20} />
              <span>Share Card</span>
            </div>
          </button>
          
          <button
            onClick={() => window.open(cardUrl, '_blank')}
            className="w-full btn-secondary"
          >
            <div className="flex items-center justify-center space-x-2">
              <ExternalLink size={16} />
              <span>View Card</span>
            </div>
          </button>
        </div>
      )}

      <p className="text-xs text-text-secondary text-center">
        Creates a shareable summary of your interaction for legal documentation
      </p>
    </div>
  );
}
