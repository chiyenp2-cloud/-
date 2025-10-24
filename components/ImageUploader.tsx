
import React, { useRef, useState, useCallback } from 'react';
import { UploadIcon } from './icons';
import { UploadedFile } from '../types';

interface ImageUploaderProps {
  onFileSelect: (file: UploadedFile) => void;
  title: string;
  icon: React.ReactNode;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onFileSelect, title, icon }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const previewUrl = reader.result as string;
        setPreview(previewUrl);
        onFileSelect({ file, previewUrl });
      };
      reader.readAsDataURL(file);
    }
  }, [onFileSelect]);

  const handleContainerClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const pseudoEvent = { target: { files: [file] } } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleFileChange(pseudoEvent);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-gray-300 mb-2 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div
        className="relative w-full aspect-square bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl flex items-center justify-center text-gray-500 cursor-pointer hover:border-indigo-500 hover:text-indigo-400 transition-all duration-300 group"
        onClick={handleContainerClick}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        {preview ? (
          <img src={preview} alt="Preview" className="object-cover w-full h-full rounded-xl" />
        ) : (
          <div className="text-center">
            <UploadIcon className="mx-auto h-12 w-12" />
            <p className="mt-2 text-sm">Click or drag & drop to upload</p>
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl">
            <p className="text-white font-bold">{preview ? 'Change Image' : 'Select Image'}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
