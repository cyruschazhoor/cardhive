import React from 'react';
import { CardTemplate, TemplateId, FontPairing, BorderStyle } from '../types';
import { TEMPLATES } from '../data/defaultCard';
import { Palette, Type, LayoutGrid, Check } from 'lucide-react';

interface TemplateSelectorProps {
  selectedTemplateId: TemplateId;
  onSelectTemplate: (template: CardTemplate) => void;
  accentColorHex: string;
  onAccentColorChange: (color: string) => void;
}

const ACCENT_PRESETS = [
  { name: 'Royal Blue', hex: '#2563eb' },
  { name: 'Emerald Green', hex: '#10b981' },
  { name: 'Classic Crimson', hex: '#991b1b' },
  { name: 'Slate Teal', hex: '#0f766e' },
  { name: 'Amber Gold', hex: '#f59e0b' },
  { name: 'Indigo Night', hex: '#4f46e5' },
  { name: 'Onyx Monochrome', hex: '#18181b' },
];

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  selectedTemplateId,
  onSelectTemplate,
  accentColorHex,
  onAccentColorChange,
}) => {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-[#E5E5E5] dark:border-zinc-800 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E5] dark:border-zinc-800">
        <div>
          <h3 className="font-black text-[#1A1A1A] dark:text-white text-xs uppercase tracking-[0.2em]">
            Typography & Layout Presets
          </h3>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0] mt-0.5">
            Select a high-impact typographic layout
          </p>
        </div>
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 bg-[#F8F9FA] dark:bg-zinc-800 text-[#1A1A1A] dark:text-zinc-200 border border-[#E5E5E5] dark:border-zinc-700 rounded-full">
          6 Templates
        </span>
      </div>

      {/* Preset Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {TEMPLATES.map((tmpl) => {
          const isSelected = tmpl.id === selectedTemplateId;
          return (
            <button
              key={tmpl.id}
              onClick={() => onSelectTemplate(tmpl)}
              className={`text-left p-4 rounded-xl border text-xs transition-all relative group flex flex-col justify-between min-h-[120px] ${
                isSelected
                  ? 'border-2 border-black dark:border-white bg-[#F8F9FA] dark:bg-zinc-800 shadow-sm'
                  : 'border-[#E5E5E5] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-black dark:hover:border-zinc-600'
              }`}
            >
              {isSelected && (
                <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}
              <div>
                <div className="font-black uppercase tracking-wider text-[#1A1A1A] dark:text-white text-xs mb-1.5 flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: tmpl.accentColorHex }}
                  />
                  {tmpl.name}
                </div>
                <p className="text-[#707070] dark:text-zinc-400 text-[11px] leading-relaxed line-clamp-2">
                  {tmpl.description}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#E5E5E5] dark:border-zinc-800 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-[#A0A0A0]">
                <span>{tmpl.fontPairing}</span>
                <span>{tmpl.layoutDensity}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Color Accent Picker */}
      <div className="pt-4 border-t border-[#E5E5E5] dark:border-zinc-800 space-y-3">
        <label className="block text-[10px] font-bold uppercase tracking-widest text-[#A0A0A0]">
          Primary Accent Highlight
        </label>
        <div className="flex flex-wrap items-center gap-2.5">
          {ACCENT_PRESETS.map((preset) => (
            <button
              key={preset.hex}
              onClick={() => onAccentColorChange(preset.hex)}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform ${
                accentColorHex.toLowerCase() === preset.hex.toLowerCase()
                  ? 'ring-2 ring-offset-2 ring-black dark:ring-white scale-110'
                  : 'hover:scale-105'
              }`}
              style={{ backgroundColor: preset.hex }}
              title={preset.name}
            >
              {accentColorHex.toLowerCase() === preset.hex.toLowerCase() && (
                <Check className="w-3.5 h-3.5 text-white drop-shadow-sm" />
              )}
            </button>
          ))}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[10px] font-mono font-bold text-[#1A1A1A] dark:text-zinc-300">{accentColorHex}</span>
            <input
              type="color"
              value={accentColorHex}
              onChange={(e) => onAccentColorChange(e.target.value)}
              className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
              title="Custom Hex Picker"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
