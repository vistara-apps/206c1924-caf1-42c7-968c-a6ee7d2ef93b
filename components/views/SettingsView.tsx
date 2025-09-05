'use client';

import { useState } from 'react';
import { User, Bell, Shield, Globe, Plus, Trash2 } from 'lucide-react';
import { LanguageSelector } from '../LanguageSelector';
import { StateSelector } from '../StateSelector';
import { mockUser } from '@/lib/mock-data';
import { TrustedContact } from '@/lib/types';
import { validatePhoneNumber, validateEmail } from '@/lib/utils';

export function SettingsView() {
  const [user, setUser] = useState(mockUser);
  const [showAddContact, setShowAddContact] = useState(false);
  const [newContact, setNewContact] = useState<Partial<TrustedContact>>({
    name: '',
    phone: '',
    email: '',
  });

  const handleLanguageChange = (language: 'en' | 'es') => {
    setUser(prev => ({ ...prev, preferredLanguage: language }));
  };

  const handleStateChange = (state: string) => {
    setUser(prev => ({ ...prev, state }));
  };

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      alert('Name and phone number are required');
      return;
    }

    if (!validatePhoneNumber(newContact.phone)) {
      alert('Please enter a valid phone number');
      return;
    }

    if (newContact.email && !validateEmail(newContact.email)) {
      alert('Please enter a valid email address');
      return;
    }

    const contact: TrustedContact = {
      id: `contact_${Date.now()}`,
      name: newContact.name,
      phone: newContact.phone,
      email: newContact.email,
    };

    setUser(prev => ({
      ...prev,
      trustedContacts: [...prev.trustedContacts, contact],
    }));

    setNewContact({ name: '', phone: '', email: '' });
    setShowAddContact(false);
  };

  const handleRemoveContact = (contactId: string) => {
    setUser(prev => ({
      ...prev,
      trustedContacts: prev.trustedContacts.filter(c => c.id !== contactId),
    }));
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-primary mb-2">Settings</h2>
        <p className="text-text-secondary">
          Customize your RightsCard experience
        </p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <User size={24} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Profile</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Preferred Language
            </label>
            <LanguageSelector
              selectedLanguage={user.preferredLanguage}
              onLanguageChange={handleLanguageChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              State
            </label>
            <StateSelector
              selectedState={user.state}
              onStateChange={handleStateChange}
            />
          </div>
        </div>
      </div>

      {/* Trusted Contacts */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Bell size={24} className="text-primary" />
            <h3 className="text-lg font-semibold text-text-primary">
              Trusted Contacts
            </h3>
          </div>
          <button
            onClick={() => setShowAddContact(true)}
            className="flex items-center space-x-2 text-primary hover:text-primary/80 transition-colors duration-200"
          >
            <Plus size={20} />
            <span>Add</span>
          </button>
        </div>

        <p className="text-sm text-text-secondary mb-4">
          These contacts will be notified during emergency situations
        </p>

        {/* Add Contact Form */}
        {showAddContact && (
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-medium text-text-primary mb-3">Add Trusted Contact</h4>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name *"
                value={newContact.name || ''}
                onChange={(e) => setNewContact(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                value={newContact.phone || ''}
                onChange={(e) => setNewContact(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={newContact.email || ''}
                onChange={(e) => setNewContact(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
              />
              <div className="flex space-x-2">
                <button
                  onClick={handleAddContact}
                  className="btn-primary flex-1"
                >
                  Add Contact
                </button>
                <button
                  onClick={() => setShowAddContact(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Contacts List */}
        <div className="space-y-3">
          {user.trustedContacts.length === 0 ? (
            <p className="text-text-secondary text-center py-4">
              No trusted contacts added yet
            </p>
          ) : (
            user.trustedContacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="font-medium text-text-primary">{contact.name}</p>
                  <p className="text-sm text-text-secondary">{contact.phone}</p>
                  {contact.email && (
                    <p className="text-sm text-text-secondary">{contact.email}</p>
                  )}
                </div>
                <button
                  onClick={() => handleRemoveContact(contact.id)}
                  className="text-red-500 hover:text-red-700 transition-colors duration-200"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Privacy & Security */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Shield size={24} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">
            Privacy & Security
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary">Auto-delete recordings</p>
              <p className="text-sm text-text-secondary">
                Automatically delete recordings after 30 days
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-text-primary">Location tracking</p>
              <p className="text-sm text-text-secondary">
                Save location data with recordings
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </div>

      {/* About */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Globe size={24} className="text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">About</h3>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Version</span>
            <span className="text-text-primary">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Last Updated</span>
            <span className="text-text-primary">Dec 2024</span>
          </div>
          <div className="pt-3 border-t border-gray-200">
            <p className="text-text-secondary">
              RightsCard helps you stay safe and informed during police interactions.
              Always prioritize your safety and follow local laws.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
