
import React, { useState, useCallback } from 'react';
import { UploadedFile } from './types';
import ImageUploader from './components/ImageUploader';
import { generateImage } from './services/geminiService';
import { SparklesIcon, PersonIcon, SceneIcon } from './components/icons';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<UploadedFile | null>(null);
  const [targetImage, setTargetImage] = useState<UploadedFile | null>(null);
  const [prompt, setPrompt] = useState<string>('Take the person from the first image and replace the person in the second image. Also, remove any text overlays from the second image. The final image should have the background of the second image, but with the person from the first image seamlessly integrated.');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!personImage || !targetImage) {
      setError('Please upload both a person image and a target scene image.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const result = await generateImage(personImage, targetImage, prompt);
      setGeneratedImage(result);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [personImage, targetImage, prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
            AI Image Fusion
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Swap faces and scenes with the power of Gemini.
          </p>
        </header>

        <main className="bg-gray-800/50 rounded-2xl shadow-2xl shadow-indigo-900/20 p-6 md:p-8 backdrop-blur-sm border border-gray-700">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Input Section */}
            <div className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <ImageUploader 
                  onFileSelect={setPersonImage} 
                  title="Source Person"
                  icon={<PersonIcon className="w-6 h-6 text-indigo-400"/>}
                />
                <ImageUploader 
                  onFileSelect={setTargetImage} 
                  title="Target Scene"
                  icon={<SceneIcon className="w-6 h-6 text-purple-400"/>}
                />
              </div>
              <div>
                <label htmlFor="prompt" className="block text-lg font-semibold text-gray-300 mb-2">
                  Edit Instruction (Prompt)
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 text-gray-200 h-36 resize-none"
                  placeholder="Describe the image transformation..."
                />
              </div>
              <button
                onClick={handleGenerate}
                disabled={!personImage || !targetImage || isLoading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-6 h-6" />
                    Generate Image
                  </>
                )}
              </button>
            </div>
            
            {/* Output Section */}
            <div className="w-full aspect-square bg-gray-900 border-2 border-dashed border-gray-700 rounded-xl flex items-center justify-center relative overflow-hidden mt-8 lg:mt-0">
              {isLoading && (
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10">
                  <SparklesIcon className="w-16 h-16 text-indigo-400 animate-pulse" />
                  <p className="mt-4 text-lg font-semibold text-gray-300">AI is creating magic...</p>
                </div>
              )}
              {error && (
                <div className="p-4 text-center text-red-400">
                  <h3 className="font-bold">Error</h3>
                  <p>{error}</p>
                </div>
              )}
              {!isLoading && !generatedImage && !error && (
                <div className="text-center text-gray-500">
                  <p>Your generated image will appear here.</p>
                </div>
              )}
              {generatedImage && (
                <img src={generatedImage} alt="Generated result" className="object-contain w-full h-full" />
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
