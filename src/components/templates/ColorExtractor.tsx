// src/components/templates/ColorExtractor.tsx
import { useState, useRef } from "react";
import { useTranslation } from 'react-i18next';
import { Upload, Palette, RefreshCw, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ColorData {
  name: string;
  value: string;
  label: string;
}

interface ColorExtractorProps {
  onColorsExtracted?: (colors: ColorData[]) => void;
  currentColors?: ColorData[];
}

const ColorExtractor = ({ onColorsExtracted, currentColors }: ColorExtractorProps) => {
  const { t } = useTranslation();
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [extractedColors, setExtractedColors] = useState<ColorData[]>(currentColors || [
    { name: "Primary", value: "#6366F1", label: t('templates.primary') },
    { name: "Secondary", value: "#8B5CF6", label: t('templates.secondary') },
    { name: "Accent", value: "#10B981", label: t('templates.accent') },
    { name: "Background", value: "#FFFFFF", label: t('templates.background') },
    { name: "Text", value: "#1F2937", label: t('templates.text') }
  ]);
  const [isExtracting, setIsExtracting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setLogoFile(file);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setLogoPreview(result);
      extractColorsFromLogo(result);
    };
    reader.readAsDataURL(file);
  };

  const extractColorsFromLogo = async (logoUrl: string) => {
    setIsExtracting(true);
    try {
      // Simple color extraction - in production, use a library like ColorThief
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        // Get image data
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;

        // Simple dominant color extraction
        let r = 0, g = 0, b = 0;
        const sampleSize = pixels.length / 4;
        
        for (let i = 0; i < pixels.length; i += 4) {
          r += pixels[i];
          g += pixels[i + 1];
          b += pixels[i + 2];
        }

        r = Math.floor(r / sampleSize);
        g = Math.floor(g / sampleSize);
        b = Math.floor(b / sampleSize);

        const primaryColor = rgbToHex(r, g, b);
        const secondaryColor = adjustColor(primaryColor, 30);
        const accentColor = adjustColor(primaryColor, 60);

        const colors: ColorData[] = [
          { name: "Primary", value: primaryColor, label: t('templates.primary') },
          { name: "Secondary", value: secondaryColor, label: t('templates.secondary') },
          { name: "Accent", value: accentColor, label: t('templates.accent') },
          { name: "Background", value: "#FFFFFF", label: t('templates.background') },
          { name: "Text", value: getContrastColor(primaryColor), label: t('templates.text') }
        ];

        setExtractedColors(colors);
        onColorsExtracted?.(colors);
        setIsExtracting(false);
      };
      img.src = logoUrl;
    } catch (error) {
      console.error("Error extracting colors:", error);
      setIsExtracting(false);
    }
  };

  const rgbToHex = (r: number, g: number, b: number): string => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  const adjustColor = (hex: string, amount: number): string => {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amount));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
    return rgbToHex(r, g, b);
  };

  const getContrastColor = (hex: string): string => {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = (num >> 16) & 0xFF;
    const g = (num >> 8) & 0xFF;
    const b = num & 0xFF;
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#1F2937' : '#FFFFFF';
  };

  const handleColorChange = (index: number, newColor: string) => {
    const newColors = [...extractedColors];
    newColors[index].value = newColor;
    setExtractedColors(newColors);
    onColorsExtracted?.(newColors);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Label>{t('templates.uploadLogo')}</Label>
        <div className="flex items-center gap-4">
          {logoPreview ? (
            <div className="relative">
              <img 
                src={logoPreview} 
                alt="Logo preview" 
                className="w-24 h-24 rounded-lg object-cover border border-border"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center hover:bg-secondary"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div 
              className="w-24 h-24 rounded-lg border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-primary"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="w-8 h-8 text-muted-foreground" />
            </div>
          )}
          
          <div className="flex-1">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              disabled={isExtracting}
            >
              {isExtracting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  {t('templates.extractingColors')}
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  {t('common.upload')}
                </>
              )}
            </Button>
            <p className="text-sm text-muted-foreground mt-2">
              {t('templates.uploadLogoDesc')}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          <Label>{t('templates.colorPalette')}</Label>
        </div>
        
        <div className="grid grid-cols-5 gap-4">
          {extractedColors.map((color, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center gap-2">
                <div 
                  className="w-8 h-8 rounded-lg border border-border"
                  style={{ backgroundColor: color.value }}
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {color.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {color.label}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Input
                  type="color"
                  value={color.value}
                  onChange={(e) => handleColorChange(index, e.target.value)}
                  className="h-8 p-1"
                />
                <code className="text-xs text-muted-foreground">
                  {color.value}
                </code>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-border">
        <Button
          variant="outline"
          onClick={() => logoPreview && extractColorsFromLogo(logoPreview)}
          disabled={!logoPreview || isExtracting}
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          {t('templates.reExtract')}
        </Button>
        
        <Button
          variant="outline"
          onClick={() => {
            const defaultColors: ColorData[] = [
              { name: "Primary", value: "#6366F1", label: t('templates.primary') },
              { name: "Secondary", value: "#8B5CF6", label: t('templates.secondary') },
              { name: "Accent", value: "#10B981", label: t('templates.accent') },
              { name: "Background", value: "#FFFFFF", label: t('templates.background') },
              { name: "Text", value: "#1F2937", label: t('templates.text') }
            ];
            setExtractedColors(defaultColors);
            onColorsExtracted?.(defaultColors);
          }}
        >
          {t('templates.resetDefault')}
        </Button>
      </div>
    </div>
  );
};

export default ColorExtractor;