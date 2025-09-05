export interface User {
  userId: string;
  preferredLanguage: 'en' | 'es';
  state: string;
  trustedContacts: TrustedContact[];
  purchasedGuides: string[];
}

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export interface Guide {
  guideId: string;
  state: string;
  language: 'en' | 'es';
  content: GuideContent;
  version: string;
  category: 'traffic-stop' | 'home-encounter' | 'street-interaction' | 'arrest';
  isPremium: boolean;
  price?: number;
}

export interface GuideContent {
  title: string;
  summary: string;
  rights: string[];
  dos: string[];
  donts: string[];
  scripts: {
    situation: string;
    response: string;
  }[];
  emergencyInfo: string;
}

export interface InteractionRecord {
  recordId: string;
  userId: string;
  timestamp: Date;
  duration: number;
  audioUrl?: string;
  videoUrl?: string;
  notes: string;
  location?: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  sharedCardUrl?: string;
  alertSent: boolean;
}

export interface ShareCard {
  id: string;
  interactionId: string;
  content: string;
  ipfsCid?: string;
  createdAt: Date;
}

export type RecordingState = 'idle' | 'recording' | 'paused' | 'stopped';

export type AppView = 'home' | 'guides' | 'record' | 'history' | 'settings';
