import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Image as ImageIcon, 
  RefreshCw, 
  Download, 
  Type as FontIcon, 
  Sliders, 
  Palette, 
  Layout, 
  Undo, 
  ChevronRight, 
  Layers, 
  Check, 
  AlertCircle,
  Maximize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AIImageGeneratorProps {
  currentTitle: string;
  currentDescription: string;
  currentSiteName: string;
  currentUrl: string;
  onImageGenerated: (dataUrl: string, imageAlt: string) => void;
  uiLang: 'en' | 'bn';
}

interface ThemeConfig {
  name: string;
  startColor: string;
  endColor: string;
  textColor: string;
  descColor: string;
  badgeBg: string;
  badgeText: string;
  glowColor: string;
}

const PRESET_THEMES: ThemeConfig[] = [
  {
    name: "Quantum Violet",
    startColor: "#1e1b4b", // deep indigo
    endColor: "#4c1d95", // deep violet
    textColor: "#ffffff",
    descColor: "#d8b4fe", // light purple
    badgeBg: "#e9d5ff",
    badgeText: "#6b21a8",
    glowColor: "#a78bfa"
  },
  {
    name: "Sunset Flare",
    startColor: "#7c2d12", // deep rust
    endColor: "#f97316", // orange
    textColor: "#ffffff",
    descColor: "#ffedd5",
    badgeBg: "#ffedd5",
    badgeText: "#9a3412",
    glowColor: "#fdba74"
  },
  {
    name: "Midnight Aurora",
    startColor: "#022c22", // dark emerald
    endColor: "#0369a1", // sky blue
    textColor: "#ffffff",
    descColor: "#ccfbf1",
    badgeBg: "#ccfbf1",
    badgeText: "#115e59",
    glowColor: "#2dd4bf"
  },
  {
    name: "Cosmic Steel",
    startColor: "#0f172a", // slate 900
    endColor: "#334155", // slate 700
    textColor: "#ffffff",
    descColor: "#cbd5e1",
    badgeBg: "#f1f5f9",
    badgeText: "#0f172a",
    glowColor: "#94a3b8"
  },
  {
    name: "Cyberpunk Neon",
    startColor: "#180018", // very dark violet
    endColor: "#db2777", // deep pink
    textColor: "#ffffff",
    descColor: "#fbcfe8",
    badgeBg: "#fbcfe8",
    badgeText: "#9d174d",
    glowColor: "#f472b6"
  },
  {
    name: "Pure Ivory",
    startColor: "#f8fafc", // slate 50
    endColor: "#cbd5e1", // slate 300
    textColor: "#0f172a", // slate 900
    descColor: "#475569", // slate 600
    badgeBg: "#0f172a",
    badgeText: "#ffffff",
    glowColor: "#64748b"
  }
];

const PRESET_PROMPTS = [
  { label: '⚙️ Tech Grid', prompt: 'Modern futuristic blueprint grid, subtle glow particles, high-density networks' },
  { label: '🌅 Cozy Wave', prompt: 'Elegant warm minimalist gradient curves, abstract waves, fine noise texture' },
  { label: '🪐 Deep Nebula', prompt: 'Dark space cosmic stardust, hyperdense stars, cosmic nebulae' },
  { label: '🖥️ Work Desk', prompt: 'Clean flat visual workspace, computer blueprint silhouette, ambient studio shadow' },
  { label: '🧬 Cyber Structure', prompt: 'Isometric abstract geometry, glowing node lines, holographic light reflections' }
];

export const AIImageGenerator: React.FC<AIImageGeneratorProps> = ({
  currentTitle,
  currentDescription,
  currentSiteName,
  currentUrl,
  onImageGenerated,
  uiLang
}) => {
  // Input states
  const [backdropPrompt, setBackdropPrompt] = useState('Modern futuristic blueprint grid, subtle glow particles, high-density networks');
  const [backdropMode, setBackdropMode] = useState<'gradient' | 'image-seed'>('gradient');
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);
  const [overlayTitle, setOverlayTitle] = useState(currentTitle || 'Ultimate SEO & Sitemap Compiler');
  const [overlayDesc, setOverlayDesc] = useState(currentDescription || 'Optimize your workspace search visibility with auto-compiled metadata.');
  const [overlayBadge, setOverlayBadge] = useState(currentSiteName || 'Site Engine');
  
  // Customization controls
  const [fontFamily, setFontFamily] = useState<'sans' | 'serif' | 'mono' | 'tech'>('sans');
  const [layoutStyle, setLayoutStyle] = useState<'glass-card' | 'minimal-center' | 'bottom-strip'>('glass-card');
  const [backdropBlur, setBackdropBlur] = useState(4);
  const [tintIntensity, setTintIntensity] = useState(40); // text protect overlay opacity
  
  // Internal helper states
  const [isCompiling, setIsCompiling] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [imageLoaded, setImageLoaded] = useState(false);
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeTheme = PRESET_THEMES[selectedThemeIndex];

  // Sync inputs with outer modifications on mount / first time
  useEffect(() => {
    if (currentTitle) setOverlayTitle(currentTitle);
    if (currentDescription) setOverlayDesc(currentDescription);
    if (currentSiteName) setOverlayBadge(currentSiteName);
  }, [currentTitle, currentDescription, currentSiteName]);

  // Formulate absolute text metrics & sizes
  const handleAiCopilotDesign = async () => {
    setAiLoading(true);
    setAiError('');
    try {
      const response = await fetch("/api/gemini/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are an AI graphic design copilot. Analyze my current page details and recommend creative parameters to assemble the ultimate high-conversion social sharing card:
- Page Title: "${currentTitle || overlayTitle}"
- Page Description: "${currentDescription || overlayDesc}"
- Site Name: "${currentSiteName || overlayBadge}"
- Current URL: "${currentUrl || ''}"

Return ONLY a standard JSON block inside backticks (\`\`\`json ... \`\`\`) with the following fields:
1. 'backdropPrompt': a powerful, descriptive wallpaper backdrop prompt (e.g., "high speed networking highway with neon nodes")
2. 'themeIndex': a recommended theme index number between 0 and 5 based on these options:
   0 = Quantum Violet (cool tech/AI/saas)
   1 = Sunset Flare (energetic/creator/marketing)
   2 = Midnight Aurora (clean organic/developers)
   3 = Cosmic Steel (brutalist/finance/corporate)
   4 = Cyberpunk Neon (art/visual/gaming)
   5 = Pure Ivory (elegant light mode, luxury/editorial)
3. 'accentTitle': an optimized, punchy social headline (under 55 characters) designed to get massive clicks
4. 'accentDesc': a condensed key value hook (under 100 characters)
5. 'accentBadge': a refined tiny brand badge (under 15 characters)

Do not add any conversational text before or after the JSON.`,
          action: "suggest"
        }),
      });

      const data = await response.json();
      if (response.status !== 200 || !data.text) {
        throw new Error(data.error || "Could not retrieve suggestions from Gemini optimization backend.");
      }

      // Regex clean markdown JSON block
      const jsonRegex = /```json\s*([\s\S]*?)\s*```/;
      const match = jsonRegex.exec(data.text);
      let parsed = null;
      if (match && match[1]) {
        parsed = JSON.parse(match[1].trim());
      } else {
        // Backup fallback search in raw string
        const fallbackRegex = /({[\s\S]*})/;
        const fallbackMatch = fallbackRegex.exec(data.text);
        if (fallbackMatch) parsed = JSON.parse(fallbackMatch[1].trim());
      }

      if (parsed) {
        if (parsed.backdropPrompt) setBackdropPrompt(parsed.backdropPrompt);
        if (typeof parsed.themeIndex === 'number' && parsed.themeIndex >= 0 && parsed.themeIndex <= 5) {
          setSelectedThemeIndex(parsed.themeIndex);
        }
        if (parsed.accentTitle) setOverlayTitle(parsed.accentTitle);
        if (parsed.accentDesc) setOverlayDesc(parsed.accentDesc);
        if (parsed.accentBadge) setOverlayBadge(parsed.accentBadge);
      } else {
        throw new Error("Gemini returned suggestions, but block syntax was not parseable.");
      }
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'Error executing AI design session.');
    } finally {
      setAiLoading(false);
    }
  };

  // Wrap canvas rendering method
  const renderSocialCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsCompiling(true);

    const width = 1200;
    const height = 630;

    // Reset transform & clear
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Render flow based on backdrop mode
    if (backdropMode === 'gradient') {
      composeGradientBackdrop(ctx, width, height);
      composeTextOverlay(ctx, width, height, canvas);
    } else {
      // Load standard high-res stock seed image with keyword terms from prompt
      const imageKeyword = encodeURIComponent(
        backdropPrompt
          .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")
          .split(' ')
          .slice(0, 4)
          .join(',')
      );
      // Fallback seed
      const imgUrl = `https://picsum.photos/seed/${imageKeyword || 'social-card'}/1200/630?blur=${backdropBlur}`;
      
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = imgUrl;

      img.onload = () => {
        try {
          // Draw image
          ctx.drawImage(img, 0, 0, width, height);
          
          // Apply custom protecting gradient overlay tint
          const tintGrad = ctx.createLinearGradient(0, 0, width, 0);
          tintGrad.addColorStop(0, `rgba(15, 23, 42, ${tintIntensity / 100})`);
          tintGrad.addColorStop(1, `rgba(15, 23, 42, ${(tintIntensity * 0.7) / 100})`);
          ctx.fillStyle = tintGrad;
          ctx.fillRect(0, 0, width, height);

          composeTextOverlay(ctx, width, height, canvas);
        } catch (err) {
          console.warn("Canvas drawing was tainted or blocked by CORS during image onload. Reverting to gradient.", err);
          setBackdropMode('gradient');
          composeGradientBackdrop(ctx, width, height);
          composeTextOverlay(ctx, width, height, canvas);
        }
      };

      img.onerror = () => {
        // Fallback: draw gradient instead
        composeGradientBackdrop(ctx, width, height);
        composeTextOverlay(ctx, width, height, canvas);
      };
    }
  };

  const composeGradientBackdrop = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Renders the background base gradient
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, activeTheme.startColor);
    grad.addColorStop(1, activeTheme.endColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Render decorative cyber structures or grids of preset keywords
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';

    if (backdropPrompt.toLowerCase().includes('grid') || backdropPrompt.toLowerCase().includes('blue')) {
      // Cyber blueprint grid pattern
      ctx.strokeStyle = `${activeTheme.glowColor}22`; // extremely subtle transparent glow
      ctx.lineWidth = 1;
      const gridSize = 45;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw random nodes
      ctx.fillStyle = `${activeTheme.glowColor}66`;
      const pts = [
        {x: 150, y: 120}, {x: 450, y: 180}, {x: 850, y: 100},
        {x: 1050, y: 450}, {x: 750, y: 480}, {x: 230, y: 510}
      ];
      pts.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `${activeTheme.glowColor}aa`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
        ctx.stroke();
      });
    } else if (backdropPrompt.toLowerCase().includes('wave') || backdropPrompt.toLowerCase().includes('curv')) {
      // Abstract ambient wave bands
      ctx.fillStyle = `${activeTheme.glowColor}15`;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.4);
      ctx.bezierCurveTo(width * 0.3, height * 0.1, width * 0.7, height * 0.8, width, height * 0.5);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = `${activeTheme.glowColor}10`;
      ctx.beginPath();
      ctx.moveTo(0, height * 0.6);
      ctx.bezierCurveTo(width * 0.4, height * 0.9, width * 0.6, height * 0.2, width, height * 0.7);
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fill();
    } else {
      // Orbital bokeh halos
      const gradGlow = ctx.createRadialGradient(width * 0.8, height * 0.2, 50, width * 0.8, height * 0.2, 450);
      gradGlow.addColorStop(0, `${activeTheme.glowColor}40`);
      gradGlow.addColorStop(1, 'transparent');
      ctx.fillStyle = gradGlow;
      ctx.fillRect(0, 0, width, height);

      const gradGlowL = ctx.createRadialGradient(width * 0.15, height * 0.8, 10, width * 0.15, height * 0.8, 300);
      gradGlowL.addColorStop(0, `${activeTheme.glowColor}30`);
      gradGlowL.addColorStop(1, 'transparent');
      ctx.fillStyle = gradGlowL;
      ctx.fillRect(0, 0, width, height);
    }
  };

  const composeTextOverlay = (ctx: CanvasRenderingContext2D, width: number, height: number, canvas: HTMLCanvasElement) => {
    // Select styling font sets
    let fontSans = '"Inter", sans-serif';
    if (fontFamily === 'serif') fontSans = '"Playfair Display", "Times New Roman", serif';
    else if (fontFamily === 'mono') fontSans = '"JetBrains Mono", "Courier New", monospace';
    else if (fontFamily === 'tech') fontSans = '"Space Grotesk", "Outfit", sans-serif';

    // Renders visual templates (Glassmorphic Container, Centered Elegance, Bottom Strip Banner)
    if (layoutStyle === 'glass-card') {
      // Render Left Glass Card Plate
      const cardX = 80;
      const cardY = 80;
      const cardW = 600;
      const cardH = 470;
      const r = 24;

      // Card plate blend shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetX = 10;
      ctx.shadowOffsetY = 15;

      // Draw rounded card
      ctx.fillStyle = 'rgba(15, 23, 42, 0.62)'; // dark glass slate
      ctx.beginPath();
      ctx.moveTo(cardX + r, cardY);
      ctx.lineTo(cardX + cardW - r, cardY);
      ctx.quadraticCurveTo(cardX + cardW, cardY, cardX + cardW, cardY + r);
      ctx.lineTo(cardX + cardW, cardY + cardH - r);
      ctx.quadraticCurveTo(cardX + cardW, cardY + cardH, cardX + cardW - r, cardY + cardH);
      ctx.lineTo(cardX + r, cardY + cardH);
      ctx.quadraticCurveTo(cardX, cardY + cardH, cardX, cardY + cardH - r);
      ctx.lineTo(cardX, cardY + r);
      ctx.quadraticCurveTo(cardX, cardY, cardX + r, cardY);
      ctx.closePath();
      ctx.fill();

      // Border outline glow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inside layout positions
      const padX = 130;
      const textWidth = 500;

      // 1. Draw BRAND BADGE inside the glass card
      ctx.fillStyle = activeTheme.badgeBg;
      const badgeW = Math.max(120, ctx.measureText(overlayBadge.toUpperCase()).width + 30);
      const badgeH = 34;
      const badgeX = padX;
      const badgeY = 130;
      const br = 8;
      
      ctx.beginPath();
      ctx.moveTo(badgeX + br, badgeY);
      ctx.lineTo(badgeX + badgeW - br, badgeY);
      ctx.quadraticCurveTo(badgeX + badgeW, badgeY, badgeX + badgeW, badgeY + br);
      ctx.lineTo(badgeX + badgeW, badgeY + badgeH - br);
      ctx.quadraticCurveTo(badgeX + badgeW, badgeY + badgeH, badgeX + badgeW - br, badgeY + badgeH);
      ctx.lineTo(badgeX + br, badgeY + badgeH);
      ctx.quadraticCurveTo(badgeX, badgeY + badgeH, badgeX, badgeY + badgeH - br);
      ctx.lineTo(badgeX, badgeY + br);
      ctx.quadraticCurveTo(badgeX, badgeY, badgeX + br, badgeY);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = activeTheme.badgeText;
      ctx.font = `600 13px ${fontFamily === 'mono' ? '"JetBrains Mono"' : '"Inter"'}, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(overlayBadge.toUpperCase(), badgeX + badgeW / 2, badgeY + badgeH / 2);

      // 2. Draw MAIN HEADING TITLE
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = `bold 38px ${fontSans}`;
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
      
      const titleNextY = wrapText(ctx, overlayTitle, padX, 195, textWidth, 48);

      // 3. Draw CONDENSED SUBTITLE
      ctx.fillStyle = activeTheme.descColor;
      ctx.font = `normal 18px ${fontSans}`;
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.shadowColor = 'transparent';
      
      wrapText(ctx, overlayDesc, padX, Math.max(370, titleNextY + 12), textWidth, 26);

      // Decorative emblem (Sitemap Index Graph preview) on the right side
      ctx.strokeStyle = `${activeTheme.glowColor}50`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(950, 315, 140, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `${activeTheme.glowColor}bb`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(950, 315, 90, 0, Math.PI * 1.4);
      ctx.stroke();

      // Outer brand watermark
      ctx.fillStyle = `${activeTheme.textColor}22`;
      ctx.font = `italic bold 20px ${fontSans}`;
      ctx.textAlign = 'right';
      ctx.fillText('DEPLOYED & COMPRISING COMPLIANCE', 1120, 560);
    } 
    else if (layoutStyle === 'minimal-center') {
      // Centered layout block
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // 1. Badge Glow Indicator
      ctx.fillStyle = `${activeTheme.glowColor}25`;
      ctx.beginPath();
      ctx.arc(600, 140, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = activeTheme.glowColor;
      ctx.beginPath();
      ctx.arc(600, 140, 6, 0, Math.PI * 2);
      ctx.fill();

      // 2. Main Site Badge
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = `bold 18px ${fontSans}`;
      ctx.fillText(overlayBadge.toUpperCase(), 600, 195);

      // Thin separator line
      ctx.strokeStyle = `${activeTheme.glowColor}55`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(500, 220);
      ctx.lineTo(700, 220);
      ctx.stroke();

      // 3. Main Title
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = `bold 48px ${fontSans}`;
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;
      
      const centerTitleY = 285;
      wrapTextCenter(ctx, overlayTitle, 600, centerTitleY, 900, 58);

      // 4. Subtitle Description
      ctx.fillStyle = activeTheme.descColor;
      ctx.font = `normal 20px ${fontSans}`;
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.shadowColor = 'transparent';

      wrapTextCenter(ctx, overlayDesc, 600, 440, 850, 28);

      // Glowing framing borders corners
      ctx.strokeStyle = `${activeTheme.glowColor}cc`;
      ctx.lineWidth = 4;
      const borderPad = 40;
      const cl = 30; // corner line length
      
      // Top Left
      ctx.beginPath();
      ctx.moveTo(borderPad, borderPad + cl);
      ctx.lineTo(borderPad, borderPad);
      ctx.lineTo(borderPad + cl, borderPad);
      ctx.stroke();

      // Top Right
      ctx.beginPath();
      ctx.moveTo(width - borderPad, borderPad + cl);
      ctx.lineTo(width - borderPad, borderPad);
      ctx.lineTo(width - borderPad - cl, borderPad);
      ctx.stroke();

      // Bottom Left
      ctx.beginPath();
      ctx.moveTo(borderPad, height - borderPad - cl);
      ctx.lineTo(borderPad, height - borderPad);
      ctx.lineTo(borderPad + cl, height - borderPad);
      ctx.stroke();

      // Bottom Right
      ctx.beginPath();
      ctx.moveTo(width - borderPad, height - borderPad - cl);
      ctx.lineTo(width - borderPad, height - borderPad);
      ctx.lineTo(width - borderPad - cl, height - borderPad);
      ctx.stroke();
    } 
    else {
      // Bottom strip template
      // Draw background tint frame
      const framePad = 60;
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.strokeRect(framePad, framePad, width - framePad * 2, height - framePad * 2);

      // 1. Site Branding top-left
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = `bold 24px ${fontSans}`;
      ctx.fillText(overlayBadge, 100, 100);

      // Dot glow
      ctx.fillStyle = activeTheme.glowColor;
      ctx.beginPath();
      ctx.arc(100 + ctx.measureText(overlayBadge).width + 15, 114, 5, 0, Math.PI * 2);
      ctx.fill();

      // 2. Bold Heading Title
      ctx.fillStyle = activeTheme.textColor;
      ctx.font = `bold 44px ${fontSans}`;
      ctx.shadowColor = 'rgba(0,0,0,0.3)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      const bottomTitleNextY = wrapText(ctx, overlayTitle, 100, 170, 1000, 54);

      // 3. Mini Abstract
      ctx.fillStyle = activeTheme.descColor;
      ctx.font = `500 18px ${fontSans}`;
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.shadowColor = 'transparent';
      wrapText(ctx, overlayDesc, 100, bottomTitleNextY + 12, 1000, 26);

      // 4. Accent Strip Footer
      const stripH = 90;
      ctx.fillStyle = activeTheme.glowColor;
      ctx.fillRect(0, height - stripH, width, stripH);

      // Render domain credentials inside the footer strip
      const stripTextCol = activeTheme.badgeText || '#ffffff';
      ctx.fillStyle = stripTextCol;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.font = `bold 16px ${fontSans}`;
      ctx.fillText(`VERIFIED SECURE TARGET METER`, 100, height - stripH / 2);

      // Domain URL right aligned
      ctx.textAlign = 'right';
      ctx.font = `600 16px ${fontSans}`;
      ctx.fillText(currentUrl || 'SECURE WORKSPACE INTERLOCK', 1100, height - stripH / 2);
    }

    // Convert to Image Data URL safely
    try {
      const finalDataUrl = canvas.toDataURL('image/png');
      setGeneratedUrl(finalDataUrl);
      setIsCompiling(false);
    } catch (err) {
      console.warn("Canvas exporting threw a SecurityError (CORS). Automatically recovering via vector gradient backdrop.", err);
      // Immediately reset backdropMode and re-render standard vector gradient
      setBackdropMode('gradient');
      setIsCompiling(false);
    }
  };

  const wrapTextCenter = (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ) => {
    const words = text.split(' ');
    let line = '';
    const lines = [];

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        lines.push(line);
        line = words[n] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line);

    // Calculate Y offset to vertical align center
    const totalH = lines.length * lineHeight;
    let currentY = y - totalH / 2;

    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x, currentY);
      currentY += lineHeight;
    }
  };

  // Helper text lines wrapping for left aligned
  const wrapText = (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
  ): number => {
    const words = text.split(' ');
    let line = '';
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = ctx.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        ctx.fillText(line, x, currentY);
        line = words[n] + ' ';
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
    return currentY + lineHeight;
  };

  const applyToSocialCard = () => {
    if (generatedUrl) {
      onImageGenerated(generatedUrl, `${overlayTitle} - social card image outline`);
    }
  };

  // Re-run composition when visual properties change
  useEffect(() => {
    renderSocialCard();
  }, [selectedThemeIndex, fontStyleChangeCodeSync(), overlayTitle, overlayDesc, overlayBadge, backdropMode, backdropBlur, tintIntensity, layoutStyle]);

  function fontStyleChangeCodeSync() {
    return `${fontFamily}`;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4.5 h-4.5 text-emerald-600 animate-pulse" />
            <h4 id="ai-social-card-title" className="text-sm font-bold text-slate-800 uppercase tracking-tight">
              {uiLang === 'bn' ? 'এআই সামাজিক প্রিভিউ কার্ড জেনারেটর' : 'AI Social Card & Open Graph Designer'}
            </h4>
          </div>
          <p className="text-[11px] text-slate-450 font-sans">
            {uiLang === 'bn' 
              ? 'গুগল মেটা এবং সোশ্যাল ফিডের জন্য ১২০০x৬৩০ পিক্সেল প্রিভিউ কার্ডগুলি তৈরি করুন।' 
              : 'Construct pixel-perfect, cohesive 1200x630px social graphics on-the-fly.'}
          </p>
        </div>

        {/* AI Copilot Suggestion Trigger Button */}
        <button
          type="button"
          disabled={aiLoading}
          onClick={handleAiCopilotDesign}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold text-xs shadow-sm hover:from-emerald-700 hover:to-teal-700 cursor-pointer disabled:opacity-50 tracking-tight transition"
        >
          {aiLoading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
          )}
          <span>{uiLang === 'bn' ? 'এআই কো-পাইলট ডিজাইন' : '✨ Brand Copy with Gemini'}</span>
        </button>
      </div>

      {aiError && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs flex items-center gap-2">
          <AlertCircle className="w-4.5 h-4.5 text-rose-500 shrink-0" />
          <span>{aiError}</span>
        </div>
      )}

      {/* Primary Workspace Grid Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Side: Parameters Form Editor */}
        <div className="lg:col-span-4.5 space-y-3 px-0.5">
          {/* Section: Color Theme Selection */}
          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider flex items-center gap-1">
              <Palette className="w-3.5 h-3.5 text-slate-500" />
              <span>Color Themes</span>
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {PRESET_THEMES.map((theme, idx) => (
                <button
                  key={theme.name}
                  type="button"
                  onClick={() => setSelectedThemeIndex(idx)}
                  className={`group relative text-center p-2 border rounded-xl flex flex-col items-center justify-center cursor-pointer transition ${
                    selectedThemeIndex === idx 
                      ? 'border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50/20' 
                      : 'border-slate-200 bg-white hover:border-slate-350 hover:bg-slate-50'
                  }`}
                >
                  {/* Swatch Mini gradient preview */}
                  <div 
                    className="w-10 h-3 rounded-full border border-slate-900/10 mb-1"
                    style={{ background: `linear-gradient(135deg, ${theme.startColor}, ${theme.endColor})` }}
                  />
                  <span className="text-[9px] font-bold text-slate-700 group-hover:text-slate-900 truncate max-w-full">
                    {theme.name}
                  </span>
                  {selectedThemeIndex === idx && (
                    <div className="absolute top-0.5 right-0.5 bg-emerald-500 text-white p-0.5 rounded-full">
                      <Check className="w-1.5 h-1.5 stroke-[4px]" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section: Layout Template */}
          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-slate-450 uppercase tracking-wider flex items-center gap-1">
              <Layout className="w-3.5 h-3.5 text-slate-500" />
              <span>Card Layout Template</span>
            </span>
            <div className="grid grid-cols-3 gap-1.5 text-[10px]">
              {[
                { value: 'glass-card', label: 'Frosted Glass' },
                { value: 'minimal-center', label: 'Modern Center' },
                { value: 'bottom-strip', label: 'Accent Strip' }
              ].map(layout => (
                <button
                  key={layout.value}
                  type="button"
                  onClick={() => setLayoutStyle(layout.value as any)}
                  className={`py-1.5 px-2 border rounded-xl text-center font-bold cursor-pointer transition-all ${
                    layoutStyle === layout.value
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-white border-slate-200 text-slate-650 hover:bg-slate-50'
                  }`}
                >
                  {layout.label}
                </button>
              ))}
            </div>
          </div>

          {/* Overlay Text Inputs */}
          <div className="space-y-2.5">
            <span className="block text-[10px] font-bold text-slate-455 uppercase tracking-wider flex items-center gap-1">
              <FontIcon className="w-3.5 h-3.5 text-slate-500" />
              <span>Content Overlays</span>
            </span>

            <div className="space-y-1.5">
              <label className="block text-[9px] font-bold text-slate-450 uppercase">Site Badge Label</label>
              <input
                type="text"
                value={overlayBadge}
                onChange={(e) => setOverlayBadge(e.target.value)}
                maxLength={45}
                placeholder="Site Name Badge"
                className="w-full border border-slate-205 rounded-xl px-2.5 py-1 text-xs text-slate-850 focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[9px] font-bold text-slate-450 uppercase">Social Headline / Title</label>
              <input
                type="text"
                value={overlayTitle}
                onChange={(e) => setOverlayTitle(e.target.value)}
                maxLength={100}
                placeholder="Headline Title Overlay"
                className="w-full border border-slate-205 rounded-xl px-2.5 py-1 text-xs text-slate-850 focus:border-emerald-400 focus:outline-none font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[9px] font-bold text-slate-450 uppercase">Subtitle / Mini Description</label>
              <textarea
                value={overlayDesc}
                onChange={(e) => setOverlayDesc(e.target.value)}
                maxLength={200}
                rows={2}
                placeholder="Meta description outline copy"
                className="w-full border border-slate-205 rounded-xl px-2.5 py-1 text-xs text-slate-850 focus:border-emerald-400 focus:outline-none leading-relaxed font-sans"
              />
            </div>
          </div>

          {/* Options: Typography family */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Font Family</span>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 select-none text-[9px]">
                {(['sans', 'serif', 'mono', 'tech'] as const).map(f => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFontFamily(f)}
                    className={`px-2 py-0.5 rounded capitalize font-bold transition-all ${
                      fontFamily === f ? 'bg-white text-slate-800 shadow-2xs' : 'text-slate-450 hover:text-slate-700'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Backdrop source mode toggles */}
            <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
              <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Backdrop Mode</span>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 select-none text-[9px]">
                <button
                  type="button"
                  onClick={() => setBackdropMode('gradient')}
                  className={`px-2 py-0.5 rounded font-bold transition-all ${
                    backdropMode === 'gradient' ? 'bg-white text-slate-800 shadow-2xs' : 'text-slate-450 hover:text-slate-700'
                  }`}
                >
                  Vectors & Gradients
                </button>
                <button
                  type="button"
                  onClick={() => setBackdropMode('image-seed')}
                  className={`px-2 py-0.5 rounded font-bold transition-all ${
                    backdropMode === 'image-seed' ? 'bg-white text-slate-800 shadow-2xs' : 'text-slate-450 hover:text-slate-700'
                  }`}
                >
                  AI Image Backdrop
                </button>
              </div>
            </div>
          </div>

          {/* Backdrop mode dependent controls */}
          {backdropMode === 'image-seed' ? (
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
              <span className="font-bold text-[10px] text-slate-600 block">AI Image Prompt descriptor</span>
              <input
                type="text"
                value={backdropPrompt}
                onChange={(e) => setBackdropPrompt(e.target.value)}
                placeholder="High tech neon cyber grid patterns"
                className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-xs text-slate-800 focus:outline-none"
              />
              {/* Quick tags */}
              <div className="flex flex-wrap gap-1">
                {PRESET_PROMPTS.map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setBackdropPrompt(p.prompt)}
                    className="px-1.5 py-0.5 bg-white border border-slate-150 rounded text-[9px] text-slate-500 hover:border-slate-300 hover:text-slate-700 transition"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Sliders: Blur and protecting intensity */}
              <div className="grid grid-cols-2 gap-3.5 pt-1.5 text-[10px]">
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-bold text-slate-455 uppercase">
                    <span>Backdrop Blur</span>
                    <span className="font-mono">{backdropBlur}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={backdropBlur}
                    onChange={(e) => setBackdropBlur(Number(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg accent-emerald-600"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-bold text-slate-455 uppercase">
                    <span>Text Protect Tint</span>
                    <span className="font-mono">{tintIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="90"
                    value={tintIntensity}
                    onChange={(e) => setTintIntensity(Number(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg accent-emerald-600"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs">
              <span className="font-bold text-[9px] text-slate-500 uppercase block">Backdrop Geometric Decoration</span>
              <input
                type="text"
                value={backdropPrompt}
                onChange={(e) => setBackdropPrompt(e.target.value)}
                placeholder="Include 'grid' or 'wave' to render dynamic structures..."
                className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-800 focus:outline-none"
              />
              <p className="text-[9px] text-slate-400 italic">
                Tip: Enter "<strong>grid</strong>" for a tech nodes matrix, or "<strong>wave</strong>" for ambient flowing energy bands.
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Interactive 1200x630 Canvas Render Output Stage */}
        <div className="lg:col-span-7.5 flex flex-col justify-between space-y-4">
          
          {/* Header metric badge */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono">
            <span>Dimensions: <strong className="text-slate-700">1200 x 630 px</strong> (1.91:1 standard aspect)</span>
            {isCompiling ? (
              <span className="text-amber-500 animate-pulse flex items-center gap-1">
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Drawing Canvas...</span>
              </span>
            ) : (
              <span className="text-emerald-500 font-bold flex items-center gap-1">
                <Check className="w-3 h-3 stroke-[3px]" />
                <span>Pixel-Perfect Draft</span>
              </span>
            )}
          </div>

          {/* Scaled stage container frame */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-inner flex flex-col items-center justify-center relative min-h-[220px] md:min-h-[280px]">
             {/* Hidden real-scale Canvas used to generate image */}
             <canvas 
               ref={canvasRef} 
               width={1200} 
               height={630} 
               className="hidden"
             />

             {/* Live visible preview of generated URL */}
             {generatedUrl ? (
               <div className="w-full max-w-[500px] bg-slate-950 rounded-lg overflow-hidden border border-slate-700/60 shadow-2xl relative group">
                 <img
                   src={generatedUrl}
                   alt="Generative Open Graph Template"
                   className="w-full h-auto aspect-[1.91/1] object-contain transition-all"
                   referrerPolicy="no-referrer"
                 />
                 <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-200">
                   <div className="text-white text-center p-3">
                     <Maximize2 className="w-5 h-5 mx-auto mb-1 text-emerald-400" />
                     <span className="text-xs font-mono">Real 1200x630 Social Preview</span>
                   </div>
                 </div>
               </div>
             ) : (
               <div className="flex flex-col items-center text-slate-500 font-sans text-xs py-10">
                 <ImageIcon className="w-10 h-10 mb-2 animate-bounce text-slate-600" />
                 <span>Crafting visual render queue...</span>
               </div>
             )}
          </div>

          {/* Action Footer Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3.5 pt-2 border-t border-slate-100">
            {/* Download Card button */}
            {generatedUrl && (
              <a
                href={generatedUrl}
                download={`${overlayBadge.toLowerCase().replace(/[^a-z0-9]/g, '-')}-social-preview.png`}
                className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 bg-slate-100 text-slate-755 hover:bg-slate-200 hover:text-slate-900 rounded-xl font-bold text-xs cursor-pointer transition"
              >
                <Download className="w-4 h-4" />
                <span>Download PNG</span>
              </a>
            )}

            {/* Primary Action: APPLY CARD TO OPEN GRAPH URL */}
            <button
              type="button"
              onClick={applyToSocialCard}
              className="flex items-center justify-center gap-1.5 px-5 py-2.5 bg-sky-600 text-white rounded-xl font-bold text-xs shadow-md hover:bg-sky-700 hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 transition"
            >
              <Sparkles className="w-4 h-4 text-amber-200" />
              <span>Save & Set Social Preview Card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
