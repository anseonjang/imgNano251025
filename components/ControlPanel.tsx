
import React from 'react';
import type { MagazineStyle } from '../types';
import { MAGAZINE_STYLES, PALETTES } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';

interface ControlPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  selectedStyle: MagazineStyle;
  setSelectedStyle: (style: MagazineStyle) => void;
  onGenerate: () => void;
  isLoading: boolean;
  disabled: boolean;
}

const Palette: React.FC<{ name: string; colors: string[]; onColorSelect: (color: string) => void; }> = ({ name, colors, onColorSelect }) => (
    <div>
        <h4 className="text-sm font-medium text-gray-500 mb-2">{name}</h4>
        <div className="flex space-x-2">
            {colors.map(color => (
                <button
                    key={color}
                    onClick={() => onColorSelect(`change the clothing color to ${color}`)}
                    className="w-8 h-8 rounded-full border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                />
            ))}
        </div>
    </div>
);


export const ControlPanel: React.FC<ControlPanelProps> = ({ prompt, setPrompt, selectedStyle, setSelectedStyle, onGenerate, isLoading, disabled }) => {
    
    const handleColorSelect = (colorPrompt: string) => {
        setPrompt(prev => prev ? `${prev}, and ${colorPrompt}`: `A photo of a person, ${colorPrompt}`);
    };
    
    return (
    <div className="space-y-6 p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
      <div>
        <h2 className="text-lg font-semibold text-gray-700">2. Describe Your Edit</h2>
        <textarea
          rows={4}
          className="mt-2 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
          placeholder="e.g., 'Change the dress to pastel blue' or 'Add a retro film filter'"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          disabled={disabled || isLoading}
        />
      </div>

      <div>
        <h3 className="text-base font-semibold text-gray-700 mb-3">Color Palettes (optional)</h3>
        <div className="grid grid-cols-2 gap-4">
            {Object.entries(PALETTES).map(([name, colors]) => (
                <Palette key={name} name={name} colors={colors} onColorSelect={handleColorSelect}/>
            ))}
        </div>
      </div>
      
      <div>
        <h3 className="text-base font-semibold text-gray-700 mb-3">Magazine Style</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {MAGAZINE_STYLES.map(style => (
                <button
                    key={style}
                    onClick={() => setSelectedStyle(style)}
                    disabled={disabled || isLoading}
                    className={`
                        px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
                        ${selectedStyle === style ? 'bg-indigo-600 text-white shadow' : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'}
                        disabled:opacity-50 disabled:cursor-not-allowed
                    `}
                >
                    {style}
                </button>
            ))}
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={disabled || isLoading || !prompt}
        className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed"
      >
        <SparklesIcon className="w-5 h-5 mr-2"/>
        {isLoading ? 'Generating...' : 'Generate Makeover'}
      </button>
    </div>
  );
};
