import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SoftwareCard({ title, description, images, video, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-[#050506] border border-[#222433] rounded-2xl overflow-hidden shadow-[0_0_0_1px_rgba(94,106,210,0.1),0_8px_24px_-6px_rgba(0,0,0,0.4),0_16px_48px_-12px_rgba(94,106,210,0.2)] hover:shadow-[0_0_0_1px_rgba(94,106,210,0.2),0_12px_32px_-8px_rgba(0,0,0,0.6),0_24px_64px_-16px_rgba(94,106,210,0.3)] transition-all duration-300"
    >
      <div className="relative h-48 md:h-56 overflow-hidden">
        {video ? (
          <video
            src={video}
            muted
            loop
            autoPlay
            playsInline
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <img
            src={images?.[0] || 'https://images.pexels.com/photos/6253568/pexels-photo-6253568.jpeg'}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Software';
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-60" />
      </div>

      <div className="p-6">
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 group-hover:text-[#5E6AD2] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#5E6AD2]">
            <Icon name="ExternalLink" className="w-4 h-4" />
            <span className="text-xs md:text-sm font-medium">View Details</span>
          </div>
          <div className="flex items-center gap-1">
            {images?.slice(0, 3).map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`preview-${idx}`}
                className="w-6 h-6 rounded-full border border-[#222433] object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/24x24/1a1a2e/eaeaea?text=+';
                }}
              />
            ))}
            {images?.length > 3 && (
              <span className="text-xs text-gray-400 ml-1">+{images.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}