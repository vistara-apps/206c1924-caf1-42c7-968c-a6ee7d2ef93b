'use client';

import { useState } from 'react';
import { AlertTriangle, Check } from 'lucide-react';
import { TrustedContact } from '@/lib/types';

interface AlertContactButtonProps {
  trustedContacts: TrustedContact[];
  onSendAlert: (contacts: TrustedContact[]) => Promise<void>;
  disabled?: boolean;
}

export function AlertContactButton({ 
  trustedContacts, 
  onSendAlert, 
  disabled = false 
}: AlertContactButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [alertSent, setAlertSent] = useState(false);

  const handleSendAlert = async () => {
    if (trustedContacts.length === 0 || disabled) return;

    setIsLoading(true);
    try {
      await onSendAlert(trustedContacts);
      setAlertSent(true);
      setTimeout(() => setAlertSent(false), 3000);
    } catch (error) {
      console.error('Failed to send alert:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (trustedContacts.length === 0) {
    return (
      <div className="text-center p-4">
        <p className="text-sm text-text-secondary mb-2">
          No trusted contacts configured
        </p>
        <p className="text-xs text-text-secondary">
          Add contacts in Settings to enable emergency alerts
        </p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <button
        onClick={handleSendAlert}
        disabled={disabled || isLoading || alertSent}
        className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
          alertSent
            ? 'bg-green-500 text-white'
            : disabled || isLoading
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-accent hover:bg-accent/90 text-white shadow-lg hover:shadow-xl'
        }`}
      >
        <div className="flex items-center justify-center space-x-2">
          {alertSent ? (
            <>
              <Check size={20} />
              <span>Alert Sent!</span>
            </>
          ) : (
            <>
              <AlertTriangle size={20} />
              <span>
                {isLoading ? 'Sending Alert...' : 'Alert Trusted Contacts'}
              </span>
            </>
          )}
        </div>
      </button>

      <div className="mt-3 text-xs text-text-secondary">
        Will notify {trustedContacts.length} contact{trustedContacts.length !== 1 ? 's' : ''} with your location
      </div>
    </div>
  );
}
