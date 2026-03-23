import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PaymentUpload({ qrImageUrl = 'https://images.pexels.com/photos/278430/pexels-photo-278430.jpeg', onUploadProof, uploads = [] }) {
  const [dragActive, setDragActive] = useState(false);
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (ev) => setPreview(ev.target.result);
    reader.readAsDataURL(selectedFile);
  };

  const handleUpload = () => {
    if (file) {
      onUploadProof(file);
      setFile(null);
      setPreview(null);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Outfit']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">Complete Your Payment</h1>
          <p className="text-gray-300 mb-12">Scan the QR code below with your payment app, then upload a screenshot of the confirmation.</p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#222433] rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(94,106,210,0.2)]">
              <h2 className="text-xl font-semibold mb-4">Payment QR Code</h2>
              <img
                src={qrImageUrl}
                alt="Payment QR Code"
                className="w-full h-auto rounded-2xl border border-[#5E6AD2]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/400x400/222433/eaeaea?text=QR+Code';
                }}
              />
              <p className="text-sm text-gray-400 mt-4">Amount: $99.00</p>
            </div>

            <div className="bg-[#222433] rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(94,106,210,0.2)]">
              <h2 className="text-xl font-semibold mb-4">Upload Proof</h2>
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                  dragActive ? 'border-[#5E6AD2] bg-[#1a1b26]' : 'border-gray-600'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                {preview ? (
                  <div className="space-y-4">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-48 object-cover rounded-2xl"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/600x400/222433/eaeaea?text=Preview';
                      }}
                    />
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={handleUpload}
                        className="px-6 py-2 bg-[#5E6AD2] text-white rounded-2xl hover:bg-[#4a54c0] active:scale-95 transition-all duration-300"
                      >
                        Submit Proof
                      </button>
                      <button
                        onClick={handleRemove}
                        className="px-6 py-2 bg-transparent border border-gray-600 text-gray-300 rounded-2xl hover:border-white hover:text-white active:scale-95 transition-all duration-300"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Icon name="UploadCloud" className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-gray-300 mb-2">Drag & drop your screenshot here</p>
                    <p className="text-sm text-gray-500 mb-4">or</p>
                    <label className="inline-block px-6 py-2 bg-[#5E6AD2] text-white rounded-2xl hover:bg-[#4a54c0] active:scale-95 transition-all duration-300 cursor-pointer">
                      Browse File
                      <input type="file" accept="image/*" onChange={handleChange} className="hidden" />
                    </label>
                  </>
                )}
              </div>
            </div>
          </div>

          {uploads.length > 0 && (
            <div className="mt-12">
              <h3 className="text-xl font-semibold mb-6">Recent Uploads</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {uploads.map((upload, idx) => (
                  <div key={idx} className="bg-[#222433] rounded-2xl p-4 shadow-[0_4px_16px_0_rgba(94,106,210,0.1)]">
                    <img
                      src={upload.url}
                      alt="Uploaded proof"
                      className="w-full h-32 object-cover rounded-2xl mb-3"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/400x300/222433/eaeaea?text=Proof';
                      }}
                    />
                    <p className="text-sm text-gray-400">{new Date(upload.timestamp).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}