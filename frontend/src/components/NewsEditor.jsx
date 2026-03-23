import React, { useState, useEffect, useRef } from 'react';
import { faker } from "@faker-js/faker";
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  sentence: () => faker.lorem?.sentence?.() || "Lorem ipsum dolor sit amet.",
  paragraph: () => faker.lorem?.paragraph?.() || "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  paragraphs: (count = 3) => faker.lorem?.paragraphs?.(count) || "Lorem ipsum dolor sit amet.",
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  words: (count = 5) => faker.lorem?.words?.(count) || "sample text",
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function NewsEditor({ onSubmit, initialValues }) {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [content, setContent] = useState(initialValues?.content || '');
  const [excerpt, setExcerpt] = useState(initialValues?.excerpt || '');
  const [tags, setTags] = useState(initialValues?.tags?.join(', ') || '');
  const [isPublished, setIsPublished] = useState(initialValues?.isPublished || false);
  const [wordCount, setWordCount] = useState(0);
  const textareaRef = useRef(null);

  useEffect(() => {
    setWordCount(content.trim().split(/\s+/).filter(Boolean).length);
  }, [content]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [content]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newsData = {
      id: initialValues?.id || fake.uuid(),
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim() || content.trim().substring(0, 200) + '...',
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      isPublished,
      createdAt: initialValues?.createdAt || fake.recentDate(),
      updatedAt: new Date().toISOString(),
      author: initialValues?.author || 'Admin',
    };
    onSubmit(newsData);
  };

  const insertFormat = (before, after = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);
    const newText = content.substring(0, start) + before + selectedText + after + content.substring(end);
    
    setContent(newText);
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length);
    }, 0);
  };

  const toolbarButtons = [
    { name: 'Bold', icon: 'Bold', action: () => insertFormat('**', '**') },
    { name: 'Italic', icon: 'Italic', action: () => insertFormat('*', '*') },
    { name: 'Heading', icon: 'Heading', action: () => insertFormat('## ', '') },
    { name: 'Link', icon: 'Link', action: () => insertFormat('[', '](url)') },
    { name: 'Quote', icon: 'Quote', action: () => insertFormat('> ', '') },
    { name: 'Code', icon: 'Code', action: () => insertFormat('`', '`') },
    { name: 'List', icon: 'List', action: () => insertFormat('- ', '') },
    { name: 'Numbered List', icon: 'ListOrdered', action: () => insertFormat('1. ', '') },
  ];

  return (
    <div className="min-h-screen bg-[#050506] text-white font-sans">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent">
              {initialValues ? 'Edit News Article' : 'Create News Article'}
            </h1>
            <p className="text-gray-400 text-lg">
              Share the latest updates with the community
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-[#222433]/50 backdrop-blur-xl rounded-2xl p-6 md:p-8 border border-[#5E6AD2]/20 shadow-[0_0_20px_rgba(94,106,210,0.1)]">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Article Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a compelling headline..."
                    className="w-full px-4 py-3 bg-[#050506] border border-[#5E6AD2]/30 rounded-2xl text-white placeholder-gray-500 focus:border-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/50 outline-none transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Excerpt (Optional)
                  </label>
                  <textarea
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Brief summary of your article..."
                    rows={2}
                    className="w-full px-4 py-3 bg-[#050506] border border-[#5E6AD2]/30 rounded-2xl text-white placeholder-gray-500 focus:border-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/50 outline-none transition-all duration-300 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="technology, update, community..."
                    className="w-full px-4 py-3 bg-[#050506] border border-[#5E6AD2]/30 rounded-2xl text-white placeholder-gray-500 focus:border-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/50 outline-none transition-all duration-300"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-300">
                      Article Content *
                    </label>
                    <span className="text-xs text-gray-500">
                      {wordCount} words
                    </span>
                  </div>
                  
                  <div className="bg-[#050506] rounded-2xl border border-[#5E6AD2]/30 overflow-hidden">
                    <div className="flex flex-wrap gap-1 p-3 border-b border-[#5E6AD2]/20">
                      {toolbarButtons.map((btn) => (
                        <button
                          key={btn.name}
                          type="button"
                          onClick={btn.action}
                          className="p-2 rounded-xl hover:bg-[#5E6AD2]/20 hover:text-[#5E6AD2] transition-all duration-300 group"
                          title={btn.name}
                        >
                          <Icon name={btn.icon} className="w-4 h-4" />
                        </button>
                      ))}
                    </div>
                    
                    <textarea
                      ref={textareaRef}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write your article content here...\n\nYou can use:\n**bold text**\n*italic text*\n## Headings\n> Quotes\n`code`\n- Lists\n[links](url)"
                      rows={20}
                      className="w-full px-4 py-4 bg-transparent text-white placeholder-gray-500 focus:outline-none resize-none leading-relaxed"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <label className="flex items-center space-x-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={isPublished}
                      onChange={(e) => setIsPublished(e.target.checked)}
                      className="w-5 h-5 bg-[#050506] border-2 border-[#5E6AD2]/50 rounded-lg text-[#5E6AD2] focus:ring-2 focus:ring-[#5E6AD2]/50 focus:ring-offset-0 focus:ring-offset-transparent"
                    />
                    <span className="text-gray-300 group-hover:text-white transition-colors duration-300">
                      Publish immediately
                    </span>
                  </label>
                  
                  <div className="flex items-center space-x-4">
                    <button
                      type="button"
                      className="px-6 py-3 text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      Save Draft
                    </button>
                    <button
                      type="submit"
                      className="px-8 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#7B8BFF] text-white font-medium rounded-2xl hover:shadow-[0_0_20px_rgba(94,106,210,0.4)] active:scale-95 transition-all duration-300"
                    >
                      {initialValues ? 'Update Article' : 'Publish Article'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#222433]/50 backdrop-blur-xl rounded-2xl p-6 border border-[#5E6AD2]/20 shadow-[0_0_20px_rgba(94,106,210,0.1)]">
              <h3 className="text-lg font-semibold text-white mb-4">Formatting Guide</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-400">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">**text**</code>
                    <span>Bold text</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">*text*</code>
                    <span>Italic text</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">## Heading</code>
                    <span>Heading</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">[text](url)</code>
                    <span>Link</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">`code`</code>
                    <span>Inline code</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">&gt; quote</code>
                    <span>Quote</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">- item</code>
                    <span>List item</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <code className="px-2 py-1 bg-[#050506] rounded-lg text-[#5E6AD2]">1. item</code>
                    <span>Numbered item</span>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}