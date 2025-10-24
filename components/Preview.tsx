
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { PhotoIcon } from './icons/PhotoIcon';

interface PreviewProps {
  imageBase64: string | null;
  isLoading: boolean;
  onDownload: () => void;
  hasOriginalImage: boolean;
}

const LoadingSkeleton: React.FC = () => (
    <div className="aspect-square w-full bg-gray-200 rounded-lg animate-pulse flex items-center justify-center">
      <div className="text-center text-gray-500">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="mt-2 text-sm font-medium">Generating your vision...</p>
        <p className="text-xs">This may take a moment.</p>
      </div>
    </div>
);

const EmptyState: React.FC<{hasOriginalImage: boolean}> = ({hasOriginalImage}) => (
    <div className="aspect-square w-full border-2 border-dashed border-gray-300 rounded-lg flex flex-col justify-center items-center text-center text-gray-500 p-4">
        <PhotoIcon className="w-12 h-12 mx-auto mb-2 text-gray-400"/>
        <p className="font-medium">Your creation will appear here</p>
        {!hasOriginalImage && <p className="text-xs mt-1">Upload an image to get started</p>}
    </div>
);

export const Preview: React.FC<PreviewProps> = ({ imageBase64, isLoading, onDownload, hasOriginalImage }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-700">3. Result</h2>
      <div className="relative">
        {isLoading ? (
          <LoadingSkeleton />
        ) : imageBase64 ? (
          <img src={`data:image/jpeg;base64,${imageBase64}`} alt="Generated magazine cover" className="object-contain w-full h-full rounded-lg shadow-md" />
        ) : (
          <EmptyState hasOriginalImage={hasOriginalImage}/>
        )}
      </div>
      {imageBase64 && !isLoading && (
        <button
          onClick={onDownload}
          className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
            <DownloadIcon className="w-5 h-5 mr-2"/>
            Download
        </button>
      )}
    </div>
  );
};
