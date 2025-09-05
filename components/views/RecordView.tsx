'use client';

import { useState } from 'react';
import { RecordButton } from '../RecordButton';
import { AlertContactButton } from '../AlertContactButton';
import { MapPin, Clock } from 'lucide-react';
import { mockUser } from '@/lib/mock-data';
import { getCurrentLocation, formatDate } from '@/lib/utils';

export function RecordView() {
  const [isRecording, setIsRecording] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [recordingStartTime, setRecordingStartTime] = useState<Date | null>(null);

  const handleStartRecording = async () => {
    setIsRecording(true);
    setRecordingStartTime(new Date());
    
    // Get current location
    const location = await getCurrentLocation();
    if (location) {
      setCurrentLocation(location);
    }
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setRecordingStartTime(null);
  };

  const handlePauseRecording = () => {
    // Pause logic would go here
    console.log('Recording paused');
  };

  const handleResumeRecording = () => {
    // Resume logic would go here
    console.log('Recording resumed');
  };

  const handleSendAlert = async (contacts: any[]) => {
    // Simulate sending alert
    console.log('Sending alert to contacts:', contacts);
    
    // In a real app, this would send SMS/email alerts
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text-primary mb-2">Record Interaction</h2>
        <p className="text-text-secondary">
          Document your interaction for safety and legal protection
        </p>
      </div>

      {/* Recording Status */}
      {recordingStartTime && (
        <div className="glass-card p-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <Clock size={16} className="text-text-secondary" />
              <span className="text-text-secondary">Started:</span>
              <span className="text-text-primary font-medium">
                {formatDate(recordingStartTime)}
              </span>
            </div>
            {currentLocation && (
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-text-secondary" />
                <span className="text-text-secondary">Location saved</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Record Button */}
      <div className="flex justify-center py-8">
        <RecordButton
          variant={isRecording ? 'active' : 'inactive'}
          onStartRecording={handleStartRecording}
          onStopRecording={handleStopRecording}
          onPauseRecording={handlePauseRecording}
          onResumeRecording={handleResumeRecording}
        />
      </div>

      {/* Emergency Alert */}
      <div className="glass-card p-4">
        <h3 className="font-semibold text-text-primary mb-3">Emergency Alert</h3>
        <AlertContactButton
          trustedContacts={mockUser.trustedContacts}
          onSendAlert={handleSendAlert}
          disabled={!isRecording}
        />
      </div>

      {/* Safety Reminders */}
      <div className="glass-card p-4">
        <h3 className="font-semibold text-text-primary mb-3">Safety Reminders</h3>
        <ul className="space-y-2 text-sm text-text-secondary">
          <li>• Keep your hands visible at all times</li>
          <li>• Remain calm and speak clearly</li>
          <li>• State that you are recording for safety</li>
          <li>• Do not resist or argue, even if you disagree</li>
          <li>• Ask "Am I free to leave?" if not under arrest</li>
        </ul>
      </div>

      {/* Quick Scripts */}
      <div className="glass-card p-4">
        <h3 className="font-semibold text-text-primary mb-3">What to Say</h3>
        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-text-primary mb-1">
              "I am recording this interaction for my safety and legal protection."
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-text-primary mb-1">
              "I am exercising my right to remain silent."
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm font-medium text-text-primary mb-1">
              "I do not consent to any searches."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
