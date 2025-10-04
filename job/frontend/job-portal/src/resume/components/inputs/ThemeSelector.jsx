import React, { useState } from 'react';
import { X, Palette, Check } from 'lucide-react';
import Modal from '../Modal';

// Predefined color palettes
const COLOR_PALETTES = [
  {
    id: 'aqua',
    name: 'Aqua Blue',
    colors: ["#EBFDFF", "#A1F4FD", "#CEFAFE", "#00B8DB", "#4A5565"]
  },
  {
    id: 'emerald',
    name: 'Emerald Green',
    colors: ["#ECFDF5", "#A7F3D0", "#6EE7B7", "#10B981", "#374151"]
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    colors: ["#F3E8FF", "#C4B5FD", "#A78BFA", "#8B5CF6", "#374151"]
  },
  {
    id: 'orange',
    name: 'Sunset Orange',
    colors: ["#FFF7ED", "#FED7AA", "#FB923C", "#EA580C", "#374151"]
  },
  {
    id: 'rose',
    name: 'Rose Pink',
    colors: ["#FFF1F2", "#FECACA", "#F87171", "#EF4444", "#374151"]
  },
  {
    id: 'blue',
    name: 'Ocean Blue',
    colors: ["#EFF6FF", "#BFDBFE", "#93C5FD", "#3B82F6", "#374151"]
  },
  {
    id: 'indigo',
    name: 'Indigo Night',
    colors: ["#EEF2FF", "#C7D2FE", "#A5B4FC", "#6366F1", "#374151"]
  },
  {
    id: 'teal',
    name: 'Teal Fresh',
    colors: ["#F0FDFA", "#99F6E4", "#5EEAD4", "#14B8A6", "#374151"]
  },
  {
    id: 'amber',
    name: 'Golden Amber',
    colors: ["#FFFBEB", "#FDE68A", "#F59E0B", "#D97706", "#374151"]
  },
  {
    id: 'slate',
    name: 'Modern Slate',
    colors: ["#F8FAFC", "#E2E8F0", "#94A3B8", "#475569", "#1E293B"]
  }
];

// Available templates
const TEMPLATES = [
  {
    id: '01',
    name: 'Professional',
    description: 'Clean and modern layout with sidebar'
  },
  {
    id: '02',
    name: 'Modern',
    description: 'Contemporary horizontal layout with timeline'
  },
  {
    id: '03',
    name: 'Creative',
    description: 'Bold design with timeline and creative elements'
  }
];

const ColorPalette = ({ palette, isSelected, onClick }) => (
  <div
    className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${
      isSelected ? 'border-blue-500 shadow-lg' : 'border-gray-200 hover:border-gray-300'
    }`}
    onClick={onClick}
  >
    {isSelected && (
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
        <Check className="w-4 h-4 text-white" />
      </div>
    )}
    
    <div className="flex space-x-1 mb-3">
      {palette.colors.map((color, index) => (
        <div
          key={index}
          className="w-6 h-6 rounded-full border border-gray-200"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
    
    <p className="text-sm font-medium text-gray-700 text-center">
      {palette.name}
    </p>
  </div>
);

const TemplateCard = ({ template, isSelected, onClick }) => (
  <div
    className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all duration-200 ${
      template.disabled 
        ? 'border-gray-100 bg-gray-50 cursor-not-allowed opacity-60' 
        : isSelected 
          ? 'border-blue-500 shadow-lg hover:scale-105' 
          : 'border-gray-200 hover:border-gray-300 hover:scale-105'
    }`}
    onClick={template.disabled ? undefined : onClick}
  >
    {isSelected && !template.disabled && (
      <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
        <Check className="w-4 h-4 text-white" />
      </div>
    )}
    
    <div className="text-center">
      <h3 className="text-lg font-semibold text-gray-800 mb-1">
        {template.name}
      </h3>
      <p className="text-sm text-gray-600">
        {template.description}
      </p>
    </div>
  </div>
);

const ThemeSelector = ({ 
  isOpen, 
  onClose, 
  currentTheme = '01',
  currentColorPalette = 'aqua',
  onApply 
}) => {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);
  const [selectedPalette, setSelectedPalette] = useState(currentColorPalette);
  const [activeTab, setActiveTab] = useState('colors');

  const handleApply = () => {
    const selectedPaletteData = COLOR_PALETTES.find(p => p.id === selectedPalette);
    onApply({
      theme: selectedTheme,
      colorPalette: selectedPalette,
      colors: selectedPaletteData?.colors || COLOR_PALETTES[0].colors
    });
    onClose();
  };

  const handleReset = () => {
    setSelectedTheme(currentTheme);
    setSelectedPalette(currentColorPalette);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} hideHeader>
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Palette className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Customize Resume</h3>
              <p className="text-sm text-gray-600">Choose your template and color scheme</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          <button
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'colors'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
            onClick={() => setActiveTab('colors')}
          >
            Color Themes
          </button>
          <button
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors ${
              activeTab === 'templates'
                ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
            onClick={() => setActiveTab('templates')}
          >
            Templates
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'colors' && (
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                Choose Color Palette
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {COLOR_PALETTES.map((palette) => (
                  <ColorPalette
                    key={palette.id}
                    palette={palette}
                    isSelected={selectedPalette === palette.id}
                    onClick={() => setSelectedPalette(palette.id)}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'templates' && (
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                Choose Template
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {TEMPLATES.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    isSelected={selectedTheme === template.id}
                    onClick={() => setSelectedTheme(template.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
          >
            Reset to Current
          </button>
          
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Apply Changes
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ThemeSelector;
