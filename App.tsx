
import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { EditorControls } from './components/EditorControls';
import { ComparisonView } from './components/ComparisonView';
import { processImage } from './services/geminiService';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageData: string) => {
    setOriginalImage(imageData);
    setProcessedImage(null);
    setError(null);
  };

  const handleProcessImage = async () => {
    if (!originalImage) return;

    setIsProcessing(true);
    setError(null);

    try {
      // The prompt specifically addresses the user's request for white background and grey shadows
      const prompt = `Remove the pink background and replace it with a clean, solid white background. 
      The shadows currently cast by the keychain are pinkish; change them to a neutral grey that matches 
      a white background perfectly. Do not touch or modify the keychain objects themselves. 
      Ensure the output looks like a professional studio product photo.`;

      const result = await processImage(originalImage, prompt);
      if (result) {
        setProcessedImage(result);
      } else {
        setError("Failed to process the image. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("An error occurred while connecting to the AI service.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setProcessedImage(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-5xl">
        {!originalImage ? (
          <div className="flex flex-col items-center justify-center h-full space-y-6 mt-12">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-gray-900">Clean Your Product Photos</h2>
              <p className="text-gray-500">Upload your image to remove tinted backgrounds and fix shadow colors instantly.</p>
            </div>
            <ImageUploader onUpload={handleImageUpload} />
          </div>
        ) : (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-2/3">
                <ComparisonView 
                  original={originalImage} 
                  processed={processedImage} 
                  isProcessing={isProcessing} 
                />
              </div>
              
              <div className="w-full md:w-1/3 sticky top-8">
                <EditorControls 
                  onProcess={handleProcessImage} 
                  onReset={handleReset}
                  isProcessing={isProcessing}
                  hasProcessed={!!processedImage}
                  error={error}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="py-6 text-center text-gray-400 text-sm border-t bg-white">
        © 2024 Merch Photo Studio • Powered by Gemini AI
      </footer>
    </div>
  );
};

export default App;
