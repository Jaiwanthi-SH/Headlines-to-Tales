import React, { useState } from 'react';
import { Link, Sparkles } from 'lucide-react';
import StoryPreferences from './StoryPreferences';

function ArticleInput({ onGenerate, loading }) {
  const [url, setUrl] = useState('');
  const [preferences, setPreferences] = useState({
    tone: 'casual',
    length: 'medium',
    voice: 'Sarah'
  });
  const [urlError, setUrlError] = useState('');

  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUrlError('');

    if (!url.trim()) {
      setUrlError('Please enter a URL');
      return;
    }

    if (!validateUrl(url)) {
      setUrlError('Please enter a valid URL');
      return;
    }

    onGenerate(url, preferences);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Link className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-800">Article Input</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            News Article URL
          </label>
          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setUrlError('');
            }}
            placeholder="https://www.example.com/article"
            className={`w-full px-4 py-3 border ${
              urlError ? 'border-red-500' : 'border-gray-300'
            } rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition`}
            disabled={loading}
          />
          {urlError && (
            <p className="text-red-500 text-sm mt-1">{urlError}</p>
          )}
          <p className="text-xs text-gray-500 mt-2">
            Paste any news article URL to get started
          </p>
        </div>

        <StoryPreferences 
          preferences={preferences}
          onChange={setPreferences}
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white py-4 rounded-lg font-semibold hover:from-primary-700 hover:to-purple-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          {loading ? 'Generating Story...' : 'Generate Story'}
        </button>
      </form>
    </div>
  );
}

export default ArticleInput;