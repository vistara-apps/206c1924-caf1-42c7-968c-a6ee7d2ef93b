'use client';

import { useState, useEffect } from 'react';
import { Video, Square, Pause, Play } from 'lucide-react';
import { RecordingState } from '@/lib/types';
import { formatDuration } from '@/lib/utils';

interface RecordButtonProps {
  variant?: 'active' | 'inactive';
  onStartRecording: () => void;
  onStopRecording: () => void;
  onPauseRecording: () => void;
  onResumeRecording: () => void;
}

export function RecordButton({
  variant = 'inactive',
  onStartRecording,
  onStopRecording,
  onPauseRecording,
  onResumeRecording,
}: RecordButtonProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (recordingState === 'recording') {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [recordingState]);

  const handleStartRecording = () => {
    setRecordingState('recording');
    setDuration(0);
    onStartRecording();
  };

  const handleStopRecording = () => {
    setRecordingState('idle');
    setDuration(0);
    onStopRecording();
  };

  const handlePauseRecording = () => {
    setRecordingState('paused');
    onPauseRecording();
  };

  const handleResumeRecording = () => {
    setRecordingState('recording');
    onResumeRecording();
  };

  if (recordingState === 'idle') {
    return (
      <div className="text-center">
        <button
          onClick={handleStartRecording}
          className="w-20 h-20 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 mx-auto mb-4"
        >
          <Video size={32} />
        </button>
        <p className="text-sm text-text-secondary">Tap to start recording</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      {/* Recording Indicator */}
      <div className="flex items-center justify-center mb-4">
        <div className="recording-indicator mr-2"></div>
        <span className="text-red-500 font-medium">RECORDING</span>
      </div>

      {/* Duration */}
      <div className="text-2xl font-mono font-bold text-text-primary mb-4">
        {formatDuration(duration)}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center justify-center space-x-4">
        {recordingState === 'recording' ? (
          <button
            onClick={handlePauseRecording}
            className="w-12 h-12 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200"
          >
            <Pause size={20} />
          </button>
        ) : (
          <button
            onClick={handleResumeRecording}
            className="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200"
          >
            <Play size={20} />
          </button>
        )}

        <button
          onClick={handleStopRecording}
          className="w-16 h-16 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <Square size={24} />
        </button>
      </div>

      <p className="text-sm text-text-secondary mt-4">
        Recording your interaction for safety
      </p>
    </div>
  );
}
