import { useState } from 'react';
import HomePage from './pages/HomePage';
import GeneratorPage, { GeneratorOptions } from './pages/GeneratorPage';
import ResultPage from './pages/ResultPage';

type Page = 'home' | 'generator' | 'result';

const defaultOptions: GeneratorOptions = {
  colorPalette: 'pink-white',
  flowerAmount: 'medium',
  structure: 'circular',
  mood: 'daily',
};

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [generatorOptions, setGeneratorOptions] = useState<GeneratorOptions>(defaultOptions);

  const handleStart = () => {
    setCurrentPage('generator');
  };

  const handleGenerate = (options: GeneratorOptions) => {
    setGeneratorOptions(options);
    setCurrentPage('result');
  };

  const handleRegenerate = () => {
    setCurrentPage('generator');
  };

  const handleBack = () => {
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-[#F6F4F1]">
      {currentPage === 'home' && (
        <HomePage onStart={handleStart} />
      )}
      {currentPage === 'generator' && (
        <GeneratorPage
          onGenerate={handleGenerate}
          onBack={handleBack}
          options={generatorOptions}
          setOptions={setGeneratorOptions}
        />
      )}
      {currentPage === 'result' && (
        <ResultPage
          options={generatorOptions}
          onRegenerate={handleRegenerate}
          onBack={handleBack}
        />
      )}
    </div>
  );
}

export default App;
