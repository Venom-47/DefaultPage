import React, { useEffect, useRef, useState } from 'react';

function VideoCard({ title, channel, thumb, duration }) {
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [quickNote, setQuickNote] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (showInput && inputRef.current) inputRef.current.focus();
  }, [showInput]);

  const handleSave = () => {
    const trimmed = inputValue.trim();
    if (trimmed) setQuickNote(trimmed);
    setInputValue('');
    setShowInput(false);
  };

  const handleCancel = () => {
    setInputValue('');
    setShowInput(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  return (
    <div className="bg-card-light dark:bg-card-dark rounded-DEFAULT shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 min-h-64 flex flex-col">
      <div className="relative w-full h-40 bg-black group cursor-pointer">
        <img
          alt="Video Thumbnail"
          className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition"
          src={thumb}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-red-600 text-white rounded-full p-3 shadow-lg transform group-hover:scale-110 transition">
            <span className="material-icons-round text-3xl">play_arrow</span>
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-1 rounded">
          {duration}
        </div>
      </div>

      <div className="p-4 flex flex-col gap-1 flex-grow">
        <h3 className="font-semibold text-sm line-clamp-2 leading-tight">{title}</h3>

        {showInput ? (
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add a quick note..."
              className="flex-1 min-w-0 px-2 py-1 text-xs bg-gray-50 dark:bg-gray-700/60 border border-gray-200 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <button
              onClick={handleSave}
              className="p-1 rounded-md text-primary hover:bg-primary/10 transition flex items-center justify-center"
              aria-label="Save note"
            >
              <span className="material-icons-round text-sm">check</span>
            </button>
            <button
              onClick={handleCancel}
              className="p-1 rounded-md text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition flex items-center justify-center"
              aria-label="Cancel"
            >
              <span className="material-icons-round text-sm">close</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-gray-500 dark:text-gray-400">{channel}</p>
            <button
              onClick={() => setShowInput(true)}
              className="p-1 rounded-md text-primary hover:bg-primary/10 transition flex items-center justify-center"
              aria-label="Add note"
            >
              <span className="material-icons-round text-sm">add</span>
            </button>
          </div>
        )}

        {quickNote && !showInput && (
          <p className="text-xs text-primary truncate">{quickNote}</p>
        )}
      </div>
    </div>
  );
}

export default VideoCard;