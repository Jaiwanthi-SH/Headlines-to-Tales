import React, { useState, useEffect } from 'react';
import ArticleInput from './components/ArticleInput';
// eslint-disable-next-line
import StoryPreferences from './components/StoryPreferences';
import StoryDisplay from './components/StoryDisplay';
import RecentStories from './components/RecentStories';
import { Newspaper } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:5000/api';

function App() {
  const [currentStory, setCurrentStory] = useState(null);
  const [recentStories, setRecentStories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecentStories();
  }, []);

  const fetchRecentStories = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/stories`);
      if (response.data.success) {
        setRecentStories(response.data.stories);
      }
    } catch (err) {
      console.error('Failed to fetch recent stories:', err);
    }
  };

  const handleGenerateStory = async (url, preferences) => {
    setLoading(true);
    setError(null);
    setCurrentStory(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/generate-story`, {
        url,
        tone: preferences.tone,
        length: preferences.length,
        voice: preferences.voice
      });

      if (response.data.success) {
        setCurrentStory(response.data.story);
        fetchRecentStories(); // Refresh the list
      } else {
        setError(response.data.error || 'Failed to generate story');
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred while generating the story');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectStory = (story) => {
    setCurrentStory(story);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white p-3 rounded-full shadow-lg">
              <Newspaper className="w-10 h-10 text-primary-600" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-3">
            Headlines to Tales
          </h1>
          <p className="text-xl text-white/90">
            Transform news into engaging, personalized stories with AI-powered narration
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Input & Preferences */}
          <div className="lg:col-span-1 space-y-6">
            <ArticleInput onGenerate={handleGenerateStory} loading={loading} />
            <RecentStories 
              stories={recentStories} 
              onSelectStory={handleSelectStory}
              currentStoryId={currentStory?.id}
            />
          </div>

          {/* Right Panel - Story Display */}
          <div className="lg:col-span-2">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 fade-in">
                <p className="font-semibold">Error</p>
                <p>{error}</p>
              </div>
            )}

            {loading && (
              <div className="bg-white rounded-2xl shadow-xl p-12 text-center fade-in">
                <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mb-4"></div>
                <p className="text-xl text-gray-600">Crafting your story...</p>
                <p className="text-sm text-gray-500 mt-2">This may take a moment</p>
              </div>
            )}

            {!loading && !error && currentStory && (
              <StoryDisplay story={currentStory} apiBaseUrl={API_BASE_URL} />
            )}

            {!loading && !error && !currentStory && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl p-12 text-center text-white">
                <Newspaper className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <h3 className="text-2xl font-semibold mb-2">Ready to Begin</h3>
                <p className="text-lg opacity-90">
                  Enter a news article URL and customize your preferences to generate an engaging story
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-white/70">
          <p>Powered by OpenAI & ElevenLabs</p>
        </div>
      </div>
    </div>
  );
}

export default App;