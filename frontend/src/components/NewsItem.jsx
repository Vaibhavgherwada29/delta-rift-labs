import React from 'react';
import { format } from 'date-fns';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function NewsItem({ title, body, createdAt }) {
  return (
    <article className="bg-[#222433] rounded-2xl p-6 md:p-8 shadow-[0_8px_32px_rgba(94,106,210,0.12)] hover:shadow-[0_12px_40px_rgba(94,106,210,0.18)] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#5E6AD2]/20 rounded-2xl flex items-center justify-center">
            <Icon name="Newspaper" className="w-5 h-5 text-[#5E6AD2]" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-white group-hover:text-[#5E6AD2] transition-colors duration-300">
              {title}
            </h2>
            <p className="text-sm text-gray-400">
              {format(new Date(createdAt), 'MMM dd, yyyy • h:mm a')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <Icon name="Clock" className="w-4 h-4" />
          <span className="text-sm">{format(new Date(createdAt), 'h:mm a')}</span>
        </div>
      </div>

      <div className="prose prose-invert max-w-none">
        <div className="text-gray-300 leading-relaxed whitespace-pre-wrap">
          {body}
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-gray-400 hover:text-[#5E6AD2] transition-colors duration-300">
            <Icon name="ThumbsUp" className="w-4 h-4" />
            <span className="text-sm">Like</span>
          </button>
          <button className="flex items-center gap-2 text-gray-400 hover:text-[#5E6AD2] transition-colors duration-300">
            <Icon name="MessageCircle" className="w-4 h-4" />
            <span className="text-sm">Comment</span>
          </button>
          <button className="flex items-center gap-2 text-gray-400 hover:text-[#5E6AD2] transition-colors duration-300">
            <Icon name="Share2" className="w-4 h-4" />
            <span className="text-sm">Share</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Eye" className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-500">1.2k views</span>
        </div>
      </div>
    </article>
  );
}