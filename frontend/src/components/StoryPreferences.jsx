import React from 'react';
// eslint-disable-next-line
import { Settings, Clock, Smile, Mic } from 'lucide-react';

function StoryPreferences({ preferences, onChange, disabled }) {
  const tones = [
    { value: 'formal', label: 'Formal', icon: '📰', desc: 'Professional, objective' },
    { value: 'casual', label: 'Casual', icon: '😊', desc: 'Conversational, accessible' },
    { value: 'enthusiastic', label: 'Enthusiastic', icon: '✨', desc: 'Engaging, dynamic' }
  ];

  const lengths = [
    { value: 'short', label: 'Short', icon: '⚡', time: '1-2 min' },
    { value: 'medium', label: 'Medium', icon: '📖', time: '3-5 min' },
    { value: 'long', label: 'Long', icon: '📚', time: '5+ min' }
  ];

  const voices = [
    { value: 'Sarah', label: 'Sarah', desc: 'US English' },
    { value: 'Michael', label: 'Michael', desc: 'UK English' },
    { value: 'Emma', label: 'Emma', desc: 'Australian English' },
    { value: 'James', label: 'James', desc: 'Canadian English' }
  ];

  return (
    <div className="space-y-6 mb-6">
      {/* Tone Selection */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
          <Smile className="w-4 h-4" />
          Tone & Style
        </label>
        <div className="grid grid-cols-3 gap-2">
          {tones.map((tone) => (
            <button
              key={tone.value}
              type="button"
              onClick={() => onChange({ ...preferences, tone: tone.value })}
              disabled={disabled}
              className={`p-3 rounded-lg border-2 transition-all ${
                preferences.tone === tone.value
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-2xl mb-1">{tone.icon}</div>
              <div className="text-xs font-semibold text-gray-800">{tone.label}</div>
              <div className="text-xs text-gray-500 mt-1">{tone.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Length Selection */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
          <Clock className="w-4 h-4" />
          Story Length
        </label>
        <div className="grid grid-cols-3 gap-2">
          {lengths.map((length) => (
            <button
              key={length.value}
              type="button"
              onClick={() => onChange({ ...preferences, length: length.value })}
              disabled={disabled}
              className={`p-3 rounded-lg border-2 transition-all ${
                preferences.length === length.value
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="text-2xl mb-1">{length.icon}</div>
              <div className="text-xs font-semibold text-gray-800">{length.label}</div>
              <div className="text-xs text-gray-500 mt-1">{length.time}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Voice Selection */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
          <Mic className="w-4 h-4" />
          Voice Selection
        </label>
        <div className="space-y-2">
          {voices.map((voice) => (
            <button
              key={voice.value}
              type="button"
              onClick={() => onChange({ ...preferences, voice: voice.value })}
              disabled={disabled}
              className={`w-full p-3 rounded-lg border-2 transition-all text-left ${
                preferences.voice === voice.value
                  ? 'border-primary-600 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              <div className="font-semibold text-gray-800">{voice.label}</div>
              <div className="text-xs text-gray-500">{voice.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StoryPreferences;
