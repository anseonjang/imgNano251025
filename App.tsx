
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ControlPanel } from './components/ControlPanel';
import { Preview } from './components/Preview';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { generateEditedImage } from './services/geminiService';
import type { MagazineStyle, ImageFile } from './types';
import { ArrowRightIcon } from './components/icons/ArrowRightIcon';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<MagazineStyle>('Vogue');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: ImageFile) => {
    setOriginalImage(file);
    setEditedImage(null);
    setError(null);
  };
  
  const handleRestore = () => {
      setEditedImage(null);
      setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage || !prompt) {
      setError('Please upload an image and enter a description of the desired changes.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const fullPrompt = `User request: "${prompt}". Edit the provided image according to this request. The final image should be styled like a high-fashion '${selectedStyle}' magazine cover. Keep the background and subject's features realistic while applying the changes.`;
      const result = await generateEditedImage(originalImage, fullPrompt);
      setEditedImage(result);
    } catch (e) {
      console.error(e);
      setError('Failed to generate the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt, selectedStyle]);

  const handleDownload = () => {
    if (!editedImage) return;

    const link = document.createElement('a');
    const date = new Date();
    const formattedDate = `${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}${date.getDate().toString().padStart(2, '0')}`;
    const filename = `FashionTone_${formattedDate}_${originalImage?.name.split('.')[0] || 'userimage'}.jpg`;
    
    link.href = `data:image/jpeg;base64,${editedImage}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3">
            <ImageUploader onImageUpload={handleImageUpload} image={originalImage} onRestore={handleRestore} hasEditedImage={!!editedImage} />
          </div>

          <div className="lg:col-span-6 flex flex-col space-y-6">
            <div className="flex items-center justify-center lg:hidden">
              <ArrowRightIcon className="w-8 h-8 text-gray-300 transform rotate-90" />
            </div>
            <ControlPanel
              prompt={prompt}
              setPrompt={setPrompt}
              selectedStyle={selectedStyle}
              setSelectedStyle={setSelectedStyle}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              disabled={!originalImage}
            />
            {error && <p className="text-red-500 text-center">{error}</p>}
          </div>
          
          <div className="lg:col-span-3">
            <div className="flex items-center justify-center lg:hidden">
               <ArrowRightIcon className="w-8 h-8 text-gray-300 transform rotate-90" />
            </div>
             <Preview imageBase64={editedImage} isLoading={isLoading} onDownload={handleDownload} hasOriginalImage={!!originalImage}/>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
