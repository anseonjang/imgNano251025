
import React, { useCallback, useState } from 'react';
import type { ImageFile } from '../types';
import { UploadIcon } from './icons/UploadIcon';
import { RefreshIcon } from './icons/RefreshIcon';

interface ImageUploaderProps {
  onImageUpload: (file: ImageFile) => void;
  image: ImageFile | null;
  onRestore: () => void;
  hasEditedImage: boolean;
}

const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result.split(',')[1]);
            } else {
                reject(new Error("Failed to read blob as base64 string"));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, image, onRestore, hasEditedImage }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = useCallback(async (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0];
      const base64 = await blobToBase64(file);
      onImageUpload({ name: file.name, type: file.type, base64 });
    }
  }, [onImageUpload]);

  const onDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };
  const onDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-700">1. Upload Image</h2>
      <div className="relative">
        <label
          htmlFor="file-upload"
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          className={`
            aspect-square w-full border-2 border-dashed rounded-lg flex flex-col justify-center items-center 
            cursor-pointer transition-colors duration-200
            ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}
          `}
        >
          {image ? (
            <img src={`data:${image.type};base64,${image.base64}`} alt="Uploaded preview" className="object-contain w-full h-full rounded-lg" />
          ) : (
            <div className="text-center text-gray-500 p-4">
              <UploadIcon className="w-12 h-12 mx-auto mb-2 text-gray-400" />
              <p className="font-medium">Click to upload or drag & drop</p>
              <p className="text-xs">PNG, JPG, JPEG</p>
            </div>
          )}
        </label>
        <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".png,.jpg,.jpeg" onChange={(e) => handleFileChange(e.target.files)} />
      </div>
      {hasEditedImage && (
        <button
          onClick={onRestore}
          className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
        >
          <RefreshIcon className="w-5 h-5 mr-2" />
          Show Original
        </button>
      )}
    </div>
  );
};
