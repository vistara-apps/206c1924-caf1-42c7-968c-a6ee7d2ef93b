import { Guide, InteractionRecord, User } from './types';

export const mockUser: User = {
  userId: 'user_123',
  preferredLanguage: 'en',
  state: 'CA',
  trustedContacts: [
    {
      id: 'contact_1',
      name: 'Emergency Contact',
      phone: '+1234567890',
      email: 'emergency@example.com',
    },
  ],
  purchasedGuides: ['guide_ca_traffic_en'],
};

export const mockGuides: Guide[] = [
  {
    guideId: 'guide_ca_traffic_en',
    state: 'CA',
    language: 'en',
    category: 'traffic-stop',
    isPremium: false,
    version: '1.0',
    content: {
      title: 'California Traffic Stop Rights',
      summary: 'Essential rights and procedures during traffic stops in California',
      rights: [
        'You have the right to remain silent',
        'You have the right to refuse consent to search your vehicle',
        'You have the right to ask if you are free to leave',
        'You have the right to record the interaction',
      ],
      dos: [
        'Keep your hands visible',
        'Provide license, registration, and insurance when asked',
        'Stay calm and polite',
        'Ask "Am I free to leave?" if not under arrest',
      ],
      donts: [
        "Don't argue or resist, even if you believe the stop is unfair",
        "Don't consent to searches",
        "Don't answer questions beyond providing identification",
        "Don't make sudden movements",
      ],
      scripts: [
        {
          situation: 'Officer asks to search your car',
          response: 'I do not consent to any searches. I am exercising my constitutional rights.',
        },
        {
          situation: 'Officer asks where you are going',
          response: 'I am exercising my right to remain silent.',
        },
        {
          situation: 'Officer asks to see your phone',
          response: 'I do not consent to any searches of my personal property.',
        },
      ],
      emergencyInfo: 'If you feel unsafe, you can ask for a supervisor or call 911.',
    },
  },
  {
    guideId: 'guide_ca_home_en',
    state: 'CA',
    language: 'en',
    category: 'home-encounter',
    isPremium: true,
    price: 0.99,
    version: '1.0',
    content: {
      title: 'California Home Encounter Rights',
      summary: 'Your rights when police come to your home in California',
      rights: [
        'You have the right to not open your door',
        'You have the right to ask for a warrant',
        'You have the right to remain silent',
        'You have the right to refuse entry without a warrant',
      ],
      dos: [
        'Ask to see a warrant before opening the door',
        'Step outside and close the door behind you if you choose to speak',
        'Ask for badge numbers and names',
        'Record the interaction if possible',
      ],
      donts: [
        "Don't open the door unless they have a warrant",
        "Don't let them inside without a warrant",
        "Don't answer questions",
        "Don't consent to searches",
      ],
      scripts: [
        {
          situation: 'Police knock on your door',
          response: 'I am not opening the door. Do you have a warrant?',
        },
        {
          situation: 'Police ask to come inside',
          response: 'I do not consent to you entering my home. Do you have a warrant?',
        },
      ],
      emergencyInfo: 'If police enter without a warrant, clearly state you do not consent but do not physically resist.',
    },
  },
];

export const mockInteractions: InteractionRecord[] = [
  {
    recordId: 'record_1',
    userId: 'user_123',
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    duration: 180, // 3 minutes
    notes: 'Traffic stop on Highway 101',
    location: {
      latitude: 37.7749,
      longitude: -122.4194,
      address: 'Highway 101, San Francisco, CA',
    },
    alertSent: true,
  },
  {
    recordId: 'record_2',
    userId: 'user_123',
    timestamp: new Date(Date.now() - 604800000), // 1 week ago
    duration: 120, // 2 minutes
    notes: 'Police at apartment building',
    location: {
      latitude: 37.7849,
      longitude: -122.4094,
      address: '123 Main St, San Francisco, CA',
    },
    alertSent: false,
  },
];
