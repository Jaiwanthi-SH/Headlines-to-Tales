import React from 'react';
import { History, ChevronRight } from 'lucide-react';

function RecentStories({ stories, onSelectStory, currentStoryId }) {
  if (!stories || stories.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <History className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-semibold text-gray-800">Recent Stories</h2>
        </div>
        <p className="text-gray-500 text-sm text-center py-8">
          No stories yet. Generate your first story to see it here!
        </p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <History className="w-5 h-5 text-primary-600" />
        <h2 className="text-xl font-semibold text-gray-800">Recent Stories</h2>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {stories.map((story) => (
          <button
            key={story.id}
            onClick={() => onSelectStory(story)}
            className={`w-full text-left p-3 rounded-lg transition-all hover:bg-gray-50 border ${
              currentStoryId === story.id
                ? 'border-primary-600 bg-primary-50'
                : 'border-gray-200'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-800 text-sm truncate mb-1">
                  {story.original_title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="capitalize">{story.tone}</span>
                  <span>•</span>
                  <span className="capitalize">{story.length}</span>
                  <span>•</span>
                  <span>{formatDate(story.created_at)}</span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentStories;