import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SoftwareDetailMedia({ images = [], video }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const allMedia = [
    ...(video ? [{ type: 'video', src: video }] : []),
    ...images.map(src => ({ type: 'image', src }))
  ];

  const handlePrev = () => {
    setActiveIndex(prev => (prev - 1 + allMedia.length) % allMedia.length);
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % allMedia.length);
  };

  const handleThumbnailClick = (index) => {
    setActiveIndex(index);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="w-full bg-[#050506] rounded-2xl overflow-hidden shadow-[0_0_40px_-10px_#5E6AD2]">
      <div className="relative aspect-video bg-[#222433] rounded-2xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {allMedia[activeIndex]?.type === 'video' ? (
              <video
                src={allMedia[activeIndex].src}
                controls
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.poster = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Video';
                }}
              />
            ) : (
              <img
                src={allMedia[activeIndex]?.src || 'https://images.pexels.com/photos/240566/pexels-photo-240566.jpeg'}
                alt="Software media"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image';
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 backdrop-blur-sm rounded-full text-white hover:bg-black/50 transition-all duration-300 active:scale-95"
        >
          <Icon name="ChevronLeft" className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/30 backdrop-blur-sm rounded-full text-white hover:bg-black/50 transition-all duration-300 active:scale-95"
        >
          <Icon name="ChevronRight" className="w-6 h-6" />
        </button>

        <button
          onClick={toggleFullscreen}
          className="absolute top-4 right-4 p-2 bg-black/30 backdrop-blur-sm rounded-full text-white hover:bg-black/50 transition-all duration-300 active:scale-95"
        >
          <Icon name={isFullscreen ? "Minimize" : "Maximize"} className="w-5 h-5" />
        </button>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {allMedia.map((_, index) => (
            <button
              key={index}
              onClick={() => handleThumbnailClick(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-white scale-125'
                  : 'bg-white/40 hover:bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>

      {allMedia.length > 1 && (
        <div className="p-4 bg-[#050506]">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {allMedia.map((media, index) => (
              <button
                key={index}
                onClick={() => handleThumbnailClick(index)}
                className={`flex-shrink-0 relative rounded-lg overflow-hidden transition-all duration-300 ${
                  index === activeIndex
                    ? 'ring-2 ring-[#5E6AD2] scale-105'
                    : 'hover:scale-105 opacity-70 hover:opacity-100'
                }`}
              >
                {media.type === 'video' ? (
                  <div className="w-24 h-16 bg-[#222433] flex items-center justify-center">
                    <Icon name="Play" className="w-6 h-6 text-white" />
                  </div>
                ) : (
                  <img
                    src={media.src}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-24 h-16 object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/96x64/1a1a2e/eaeaea?text=Thumb';
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={toggleFullscreen}
          >
            <div className="relative max-w-6xl max-h-full">
              {allMedia[activeIndex]?.type === 'video' ? (
                <video
                  src={allMedia[activeIndex].src}
                  controls
                  autoPlay
                  className="max-w-full max-h-full rounded-2xl"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.poster = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Video';
                  }}
                />
              ) : (
                <img
                  src={allMedia[activeIndex]?.src || 'https://images.pexels.com/photos/240566/pexels-photo-240566.jpeg'}
                  alt="Fullscreen media"
                  className="max-w-full max-h-full rounded-2xl object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Image';
                  }}
                />
              )}
              <button
                onClick={toggleFullscreen}
                className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-all duration-300"
              >
                <Icon name="X" className="w-6 h-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}