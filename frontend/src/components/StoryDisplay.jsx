import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Download, Copy, Check, ExternalLink } from 'lucide-react';

function StoryDisplay({ story, apiBaseUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [copied, setCopied] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoaded = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', handleLoaded);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', handleLoaded);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [story]);


  const updateProgress = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e) => {
    const progressBar = e.currentTarget;
    const clickPosition = e.nativeEvent.offsetX;
    const progressBarWidth = progressBar.offsetWidth;
    const newTime = (clickPosition / progressBarWidth) * duration;
    
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(story.story_text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadAudio = () => {
    const link = document.createElement('a');
    link.href = `${apiBaseUrl}/audio/${story.audio_path}`;
    link.download = `story_${story.id}.mp3`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden fade-in">
      {/* Story Header */}
      <div className="bg-gradient-to-r from-primary-600 to-purple-600 p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">{story.original_title}</h2>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="bg-white/20 px-3 py-1 rounded-full">
            {story.tone.charAt(0).toUpperCase() + story.tone.slice(1)}
          </span>
          <span className="bg-white/20 px-3 py-1 rounded-full">
            {story.length.charAt(0).toUpperCase() + story.length.slice(1)}
          </span>
          <span className="bg-white/20 px-3 py-1 rounded-full">
            🎤 {story.voice}
          </span>
        </div>
      </div>

      {/* Audio Player */}
      <div className="bg-gray-50 p-6 border-b border-gray-200">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={togglePlayPause}
            className="w-12 h-12 flex items-center justify-center bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-all transform hover:scale-110"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
          </button>
          
          <div className="flex-1">
            <div 
              className="h-2 bg-gray-300 rounded-full cursor-pointer relative overflow-hidden"
              onClick={handleSeek}
            >
              <div
                className="h-full bg-primary-600 rounded-full transition-all"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <Volume2 className="w-5 h-5 text-gray-600" />
        </div>

        <audio
          ref={audioRef}
          src={`${apiBaseUrl}/audio/${story.audio_path}`}
          preload="metadata"
        />

        <div className="flex gap-2">
          <button
            onClick={handleDownloadAudio}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Download Audio
          </button>
          <button
            onClick={handleCopyText}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all text-sm font-medium"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied!' : 'Copy Text'}
          </button>
          
          <a
            href={story.article_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-all text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            Original
          </a>
        </div>
      </div>

      {/* Story Text */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Generated Story</h3>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
            {story.story_text}
          </p>
        </div>
      </div>
    </div>
  );
}

export default StoryDisplay;