import React, { useState, useEffect } from 'react';
import { faker } from "@faker-js/faker";
import * as Icons from 'lucide-react';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Sample Software",
  companyName: () => faker.company?.name?.() || "Acme Inc.",
  price: () => parseFloat(faker.commerce?.price?.() || "29.99"),
  sentence: () => faker.lorem?.sentence?.() || "Lorem ipsum dolor sit amet.",
  paragraph: () => faker.lorem?.paragraph?.() || "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 1000 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 1000),
  version: () => `v${faker.number?.int?.({ min: 1, max: 9 }) || 1}.${faker.number?.int?.({ min: 0, max: 20 }) || 0}.${faker.number?.int?.({ min: 0, max: 10 }) || 0}`,
  fileName: () => `${faker.lorem?.slug?.() || "software"}-${fake.uuid().slice(0, 8)}.zip`,
  fileSize: () => `${(Math.random() * 200 + 10).toFixed(1)} MB`,
  category: () => faker.commerce?.department?.() || "Utilities",
  tag: () => faker.lorem?.word?.() || "productivity",
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function SoftwareUploadForm({ onSubmit, initialValues = {} }) {
  const [formData, setFormData] = useState({
    name: initialValues.name || '',
    description: initialValues.description || '',
    version: initialValues.version || '',
    price: initialValues.price || '',
    category: initialValues.category || '',
    tags: initialValues.tags || [],
    company: initialValues.company || '',
    website: initialValues.website || '',
    supportEmail: initialValues.supportEmail || '',
    file: initialValues.file || null,
    images: initialValues.images || [],
    videos: initialValues.videos || [],
    featured: initialValues.featured || false,
    ...initialValues
  });

  const [dragOver, setDragOver] = useState({ file: false, image: false, video: false });
  const [uploadProgress, setUploadProgress] = useState({ file: 0, images: 0, videos: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialValues.id) {
      setFormData(prev => ({ ...prev, ...initialValues }));
    }
  }, [initialValues]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTagInput = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      e.preventDefault();
      const newTag = e.target.value.trim();
      if (!formData.tags.includes(newTag)) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, newTag]
        }));
      }
      e.target.value = '';
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleFileDrop = (type, e) => {
    e.preventDefault();
    setDragOver(prev => ({ ...prev, [type]: false }));
    
    const files = Array.from(e.dataTransfer.files);
    handleFiles(type, files);
  };

  const handleFileInput = (type, e) => {
    const files = Array.from(e.target.files);
    handleFiles(type, files);
  };

  const handleFiles = (type, files) => {
    if (type === 'file' && files.length > 0) {
      setFormData(prev => ({ ...prev, file: files[0] }));
      simulateUpload('file');
    } else if (type === 'image') {
      const newImages = files.map(file => ({
        id: fake.uuid(),
        file,
        preview: URL.createObjectURL(file),
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
      }));
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...newImages]
      }));
      simulateUpload('images');
    } else if (type === 'video') {
      const newVideos = files.map(file => ({
        id: fake.uuid(),
        file,
        preview: URL.createObjectURL(file),
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
      }));
      setFormData(prev => ({
        ...prev,
        videos: [...prev.videos, ...newVideos]
      }));
      simulateUpload('videos');
    }
  };

  const simulateUpload = (type) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setUploadProgress(prev => ({ ...prev, [type]: 0 }));
        }, 500);
      }
      setUploadProgress(prev => ({ ...prev, [type]: Math.min(progress, 100) }));
    }, 200);
  };

  const removeImage = (id) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== id)
    }));
  };

  const removeVideo = (id) => {
    setFormData(prev => ({
      ...prev,
      videos: prev.videos.filter(vid => vid.id !== id)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error('Submit error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white to-[#5E6AD2] bg-clip-text text-transparent mb-4">
              Upload Software
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Share your software with the world through our secure marketplace
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Software Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
                  placeholder="Enter software name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Version *
                </label>
                <input
                  type="text"
                  name="version"
                  value={formData.version}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
                  placeholder="e.g., v1.0.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Price ($) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white"
                >
                  <option value="">Select category</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Development">Development</option>
                  <option value="Design">Design</option>
                  <option value="Multimedia">Multimedia</option>
                  <option value="Security">Security</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company Name *
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
                  placeholder="Your company name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Website
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
                  placeholder="https://yoursite.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Support Email *
                </label>
                <input
                  type="email"
                  name="supportEmail"
                  value={formData.supportEmail}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
                  placeholder="support@company.com"
                />
              </div>

              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="w-5 h-5 bg-[#222433] border border-gray-700 rounded focus:ring-2 focus:ring-[#5E6AD2] text-[#5E6AD2]"
                />
                <label className="text-sm font-medium text-gray-300">
                  Featured Software
                </label>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={4}
              className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500 resize-none"
              placeholder="Describe your software, its features, and benefits..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Tags
            </label>
            <input
              type="text"
              onKeyDown={handleTagInput}
              className="w-full px-4 py-3 bg-[#222433] border border-gray-700 rounded-2xl focus:ring-2 focus:ring-[#5E6AD2] focus:border-transparent transition-all duration-300 text-white placeholder-gray-500"
              placeholder="Type a tag and press Enter"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#5E6AD2]/20 text-[#5E6AD2]"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="ml-2 hover:text-white transition-colors"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Software File *
              </label>
              <div
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  dragOver.file
                    ? 'border-[#5E6AD2] bg-[#5E6AD2]/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
                onDrop={(e) => handleFileDrop('file', e)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(prev => ({ ...prev, file: true }));
                }}
                onDragLeave={() => setDragOver(prev => ({ ...prev, file: false }))}
              >
                <input
                  type="file"
                  accept=".zip,.rar,.exe,.dmg,.pkg,.deb,.rpm,.tar.gz"
                  onChange={(e) => handleFileInput('file', e)}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Icon name="Upload" size={32} className="mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-400 mb-2">Drop file here or click to upload</p>
                  <p className="text-xs text-gray-500">ZIP, EXE, DMG, PKG (Max 500MB)</p>
                </label>
                {formData.file && (
                  <div className="mt-4 p-3 bg-[#222433] rounded-xl">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300 truncate">{formData.file.name}</span>
                      <button
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, file: null }))}
                        className="text-gray-400 hover:text-white"
                      >
                        <Icon name="X" size={16} />
                      </button>
                    </div>
                    {uploadProgress.file > 0 && uploadProgress.file < 100 && (
                      <div className="mt-2">
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-[#5E6AD2] h-2 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress.file}%` }}
                          />
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{uploadProgress.file.toFixed(0)}% uploaded</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Screenshots
              </label>
              <div
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  dragOver.image
                    ? 'border-[#5E6AD2] bg-[#5E6AD2]/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
                onDrop={(e) => handleFileDrop('image', e)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(prev => ({ ...prev, image: true }));
                }}
                onDragLeave={() => setDragOver(prev => ({ ...prev, image: false }))}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleFileInput('image', e)}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Icon name="Image" size={32} className="mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-400 mb-2">Drop images here or click to upload</p>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF (Max 10MB each)</p>
                </label>
              </div>
              {formData.images.length > 0 && (
                <div className="mt-4 space-y-2">
                  {formData.images.map((image) => (
                    <div key={image.id} className="flex items-center justify-between p-2 bg-[#222433] rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img
                          src={image.preview}
                          alt={image.name}
                          className="w-12 h-12 object-cover rounded-lg"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/48x48/222433/9ca3af?text=IMG';
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-300 truncate">{image.name}</p>
                          <p className="text-xs text-gray-500">{image.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeImage(image.id)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Icon name="X" size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Demo Videos
              </label>
              <div
                className={`border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                  dragOver.video
                    ? 'border-[#5E6AD2] bg-[#5E6AD2]/10'
                    : 'border-gray-700 hover:border-gray-600'
                }`}
                onDrop={(e) => handleFileDrop('video', e)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(prev => ({ ...prev, video: true }));
                }}
                onDragLeave={() => setDragOver(prev => ({ ...prev, video: false }))}
              >
                <input
                  type="file"
                  accept="video/*"
                  multiple
                  onChange={(e) => handleFileInput('video', e)}
                  className="hidden"
                  id="video-upload"
                />
                <label htmlFor="video-upload" className="cursor-pointer">
                  <Icon name="Video" size={32} className="mx-auto mb-3 text-gray-400" />
                  <p className="text-gray-400 mb-2">Drop videos here or click to upload</p>
                  <p className="text-xs text-gray-500">MP4, WebM, MOV (Max 100MB each)</p>
                </label>
              </div>
              {formData.videos.length > 0 && (
                <div className="mt-4 space-y-2">
                  {formData.videos.map((video) => (
                    <div key={video.id} className="flex items-center justify-between p-2 bg-[#222433] rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Icon name="PlayCircle" size={32} className="text-gray-400" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-300 truncate">{video.name}</p>
                          <p className="text-xs text-gray-500">{video.size}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeVideo(video.id)}
                        className="text-gray-400 hover:text-white"
                      >
                        <Icon name="X" size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-4 pt-8">
            <button
              type="button"
              className="px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-2xl transition-all duration-300 font-medium"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !formData.file || !formData.name || !formData.description}
              className="px-8 py-3 bg-[#5E6AD2] hover:bg-[#5E6AD2]/80 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-2xl transition-all duration-300 font-medium flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <Icon name="Loader2" size={20} className="animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Icon name="Upload" size={20} />
                  <span>Publish Software</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SoftwareUploadForm;