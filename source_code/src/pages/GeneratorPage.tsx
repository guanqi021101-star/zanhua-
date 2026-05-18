import { useState, useEffect, useMemo } from 'react';

export type ColorPalette = 'pink-white' | 'red-gold' | 'blue-white' | 'purple-pink' | 'multicolor' | 'peach-blossom' | 'spring-garden' | 'autumn-gold' | 'random' | 'custom';

// 视角类型
export type ViewAngle = 'front' | 'left45' | 'right45' | 'back';

// 视角配置
const viewAngleOptions: { value: ViewAngle; label: string; description: string }[] = [
  { value: 'front', label: '正面', description: '正面视角' },
  { value: 'left45', label: '左侧45°', description: '左侧45度' },
  { value: 'right45', label: '右侧45°', description: '右侧45度' },
  { value: 'back', label: '后方', description: '后方视角' },
];
export type FlowerAmount = 'small' | 'medium' | 'rich';
export type Structure = 'symmetrical' | 'circular' | 'side-focused' | 'layered';
export type Mood = 'daily' | 'traditional' | 'festive' | 'photo-friendly' | 'travel-memory';

export interface GeneratorOptions {
  colorPalette: ColorPalette;
  flowerAmount: FlowerAmount;
  structure: Structure;
  mood: Mood;
  customColors?: {
    primary: string;
    secondary: string;
    accent: string;
    highlight: string;
  };
}

interface GeneratorPageProps {
  onGenerate: (options: GeneratorOptions) => void;
  onBack: () => void;
  options: GeneratorOptions;
  setOptions: (options: GeneratorOptions) => void;
}

// 预定义颜色方案 - 每个方案包含4个颜色（主色、辅助色、点缀色、高光色）
const colorOptions: { value: ColorPalette; label: string; primary: string; secondary: string; accent: string; highlight: string }[] = [
  { value: 'random', label: '随机惊喜', primary: '#FF6B9D', secondary: '#C44DFF', accent: '#FFD93D', highlight: '#6BCB77' },
  { value: 'pink-white', label: '粉黄如霞', primary: '#F4A5B2', secondary: '#FFEAA7', accent: '#E8B4C4', highlight: '#FFD1DC' },
  { value: 'red-gold', label: '红金喜庆', primary: '#E74C3C', secondary: '#F1C40F', accent: '#FF6B6B', highlight: '#FF9F43' },
  { value: 'blue-white', label: '天蓝桃粉', primary: '#7EC8E3', secondary: '#FFB7C5', accent: '#87CEEB', highlight: '#B8E6F0' },
  { value: 'purple-pink', label: '紫粉浪漫', primary: '#B066D4', secondary: '#FFB6C1', accent: '#9B59B6', highlight: '#DDA0DD' },
  { value: 'multicolor', label: '五彩斑斓', primary: '#FF6B6B', secondary: '#7EC8E3', accent: '#F1C40F', highlight: '#66CDAA' },
  { value: 'peach-blossom', label: '桃花春色', primary: '#FFB7C5', secondary: '#FFA07A', accent: '#FF69B4', highlight: '#FFDAB9' },
  { value: 'spring-garden', label: '春意盎然', primary: '#66CDAA', secondary: '#F0E68C', accent: '#FF8C69', highlight: '#98FB98' },
  { value: 'autumn-gold', label: '金秋丰盈', primary: '#DAA520', secondary: '#FF8C00', accent: '#E8A838', highlight: '#FFD700' },
  { value: 'custom', label: '自定义', primary: '#F4A5B2', secondary: '#7EC8E3', accent: '#F1C40F', highlight: '#66CDAA' },
];

// 生成随机颜色的函数 - 生成和谐的随机色彩
function generateRandomColors(): { primary: string; secondary: string; accent: string; highlight: string } {
  const hue1 = Math.random() * 360;
  const hue2 = (hue1 + 60 + Math.random() * 60) % 360;
  const hue3 = (hue1 + 150 + Math.random() * 60) % 360;
  const hue4 = (hue1 + 210 + Math.random() * 60) % 360;
  
  const hslToHex = (h: number, s: number, l: number): string => {
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };
  
  return {
    primary: hslToHex(hue1, 0.7, 0.6),
    secondary: hslToHex(hue2, 0.65, 0.65),
    accent: hslToHex(hue3, 0.75, 0.55),
    highlight: hslToHex(hue4, 0.6, 0.7),
  };
}

const amountOptions: { value: FlowerAmount; label: string; description: string; count: number }[] = [
  { value: 'small', label: '简约', description: '清新雅致', count: 30 },
  { value: 'medium', label: '适中', description: '恰到好处', count: 50 },
  { value: 'rich', label: '繁茂', description: '绚烂夺目', count: 75 },
];

const structureOptions: { value: Structure; label: string; description: string }[] = [
  { value: 'symmetrical', label: '对称', description: '和谐端庄' },
  { value: 'circular', label: '环绕', description: '如环似月' },
  { value: 'side-focused', label: '偏侧', description: '不对称之美' },
  { value: 'layered', label: '层叠', description: '立体层次' },
];

const moodOptions: { value: Mood; label: string; description: string }[] = [
  { value: 'daily', label: '日常', description: '日常之美' },
  { value: 'traditional', label: '传统', description: '古典雅韵' },
  { value: 'festive', label: '喜庆', description: '欢庆时刻' },
  { value: 'photo-friendly', label: '上镜', description: '定格美好' },
  { value: 'travel-memory', label: '旅行纪念', description: '行走记忆' },
];

// 蟳埔簪花花材类型
export type FlowerType = 'suxin' | 'jasmine' | 'magnolia' | 'white-chrysanthemum' | 'yellow-chrysanthemum' | 'gardenia' | 'banana-shurb';

// 花材配置 - 蟳埔传统簪花代表花种
const flowerTypeOptions: { value: FlowerType; label: string; description: string; layer: 'inner' | 'outer'; petalType: string }[] = [
  { value: 'suxin', label: '素馨花', description: '小朵含苞，细密精致', layer: 'inner', petalType: 'small-bud' },
  { value: 'jasmine', label: '茉莉花', description: '小白花，芳香馥郁', layer: 'inner', petalType: 'star' },
  { value: 'white-chrysanthemum', label: '白菊', description: '放射状花瓣，清雅高洁', layer: 'inner', petalType: 'radial' },
  { value: 'yellow-chrysanthemum', label: '黄菊', description: '金黄灿烂，温暖明媚', layer: 'inner', petalType: 'radial' },
  { value: 'magnolia', label: '玉兰花', description: '花瓣细长，优雅端庄', layer: 'outer', petalType: 'elongated' },
  { value: 'gardenia', label: '栀子花', description: '层叠旋转，芳香馥郁', layer: 'outer', petalType: 'layered' },
  { value: 'banana-shurb', label: '含笑花', description: '小巧玲珑，温柔淡雅', layer: 'outer', petalType: 'cluster' },
];

// 蟳埔簪花SVG组件 - 每种花有独特的花瓣形态
function FlowerSVG({ x, y, size, color, flowerType = 'jasmine' }: { x: number; y: number; size: number; color: string; flowerType?: FlowerType }) {
  switch (flowerType) {
    case 'suxin':
      // 素馨花 - 小朵含苞状，细密精致
      return (
        <g>
          {/* 花苞状外层 */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={`outer-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.25}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.25}
              rx={size * 0.3}
              ry={size * 0.22}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.9}
            />
          ))}
          {/* 内层花苞 */}
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.12}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.12}
              rx={size * 0.2}
              ry={size * 0.15}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.95}
            />
          ))}
          {/* 花心 */}
          <circle cx={x} cy={y} r={size * 0.12} fill="#FFF8E7" opacity="0.85" />
        </g>
      );
      
    case 'jasmine':
      // 茉莉花 - 五瓣小白花，星星状
      return (
        <g>
          {/* 五瓣花 */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={i}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.35}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.35}
              rx={size * 0.4}
              ry={size * 0.28}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.92}
            />
          ))}
          {/* 花心 - 淡黄 */}
          <circle cx={x} cy={y} r={size * 0.18} fill="#FFEAA7" opacity="0.9" />
        </g>
      );
      
    case 'white-chrysanthemum':
      // 白菊 - 放射状花瓣，清雅
      return (
        <g>
          {/* 外层长花瓣 - 放射状 */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <ellipse
              key={`outer-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.5}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.5}
              rx={size * 0.55}
              ry={size * 0.15}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.85}
            />
          ))}
          {/* 内层短花瓣 */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.28}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.28}
              rx={size * 0.35}
              ry={size * 0.12}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.9}
            />
          ))}
          {/* 花心 */}
          <circle cx={x} cy={y} r={size * 0.15} fill="#F5F5DC" opacity="0.8" />
        </g>
      );
      
    case 'yellow-chrysanthemum':
      // 黄菊 - 放射状花瓣，金黄灿烂
      return (
        <g>
          {/* 外层长花瓣 - 放射状 */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <ellipse
              key={`outer-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.52}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.52}
              rx={size * 0.58}
              ry={size * 0.16}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.88}
            />
          ))}
          {/* 内层短花瓣 */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.3}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.3}
              rx={size * 0.38}
              ry={size * 0.13}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.92}
            />
          ))}
          {/* 花心 */}
          <circle cx={x} cy={y} r={size * 0.14} fill="#DAA520" opacity="0.85" />
        </g>
      );
      
    case 'magnolia':
      // 玉兰花 - 花瓣细长，优雅端庄
      return (
        <g>
          {/* 外层大花瓣 - 细长 */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={`outer-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.55}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.55}
              rx={size * 0.65}
              ry={size * 0.2}
              fill={color}
              transform={`rotate(${angle + 15}, ${x}, ${y})`}
              opacity={0.85}
            />
          ))}
          {/* 内层花瓣 */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.32}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.32}
              rx={size * 0.45}
              ry={size * 0.15}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.9}
            />
          ))}
          {/* 花心 */}
          <circle cx={x} cy={y} r={size * 0.12} fill="#FFD700" opacity="0.7" />
        </g>
      );
      
    case 'gardenia':
      // 栀子花 - 层叠旋转感
      return (
        <g>
          {/* 外层大花瓣 - 旋转层叠 */}
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((angle, i) => (
            <ellipse
              key={`outer-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.5}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.5}
              rx={size * 0.5}
              ry={size * 0.35}
              fill={color}
              transform={`rotate(${angle + 20}, ${x}, ${y})`}
              opacity={0.88}
            />
          ))}
          {/* 中层花瓣 */}
          {[0, 51, 102, 153, 204, 255, 306].map((angle, i) => (
            <ellipse
              key={`mid-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.32}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.32}
              rx={size * 0.38}
              ry={size * 0.28}
              fill={color}
              transform={`rotate(${angle + 10}, ${x}, ${y})`}
              opacity={0.92}
            />
          ))}
          {/* 内层花心 */}
          <circle cx={x} cy={y} r={size * 0.15} fill="#FFFACD" opacity="0.85" />
        </g>
      );
      
    case 'banana-shurb':
      // 含笑花 - 小巧簇生状
      return (
        <g>
          {/* 外层花瓣 - 包围状 */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={`outer-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.38}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.38}
              rx={size * 0.42}
              ry={size * 0.3}
              fill={color}
              transform={`rotate(${angle + 22}, ${x}, ${y})`}
              opacity={0.9}
            />
          ))}
          {/* 内层小花瓣 - 簇生 */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.18}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.18}
              rx={size * 0.25}
              ry={size * 0.18}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.95}
            />
          ))}
          {/* 花心 */}
          <circle cx={x} cy={y} r={size * 0.1} fill="#FFE4B5" opacity="0.88" />
        </g>
      );
      
    default:
      // 默认 - 茉莉花形态
      return (
        <g>
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={i}
              cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.35}
              cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.35}
              rx={size * 0.4}
              ry={size * 0.28}
              fill={color}
              transform={`rotate(${angle}, ${x}, ${y})`}
              opacity={0.92}
            />
          ))}
          <circle cx={x} cy={y} r={size * 0.18} fill="#FFEAA7" opacity="0.9" />
        </g>
      );
  }
}

function FlowerPreview({ options, randomTrigger }: { options: GeneratorOptions; randomTrigger: number }) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [viewAngle, setViewAngle] = useState<ViewAngle>('back');
  const [randomColors, setRandomColors] = useState(generateRandomColors);

  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 400);
    return () => clearTimeout(timer);
  }, [options]);

  // 每次选择/再次点击随机色palette时自动刷新颜色
  useEffect(() => {
    if (options.colorPalette === 'random') {
      setRandomColors(generateRandomColors());
    }
  }, [options.colorPalette, randomTrigger]);

  // 获取颜色方案
  const getColors = () => {
    if (options.colorPalette === 'custom' && options.customColors) {
      return {
        primary: options.customColors.primary,
        secondary: options.customColors.secondary,
        accent: options.customColors.accent,
        highlight: options.customColors.highlight,
      };
    }
    if (options.colorPalette === 'random') {
      return randomColors;
    }
    const palette = colorOptions.find(c => c.value === options.colorPalette);
    return palette 
      ? { primary: palette.primary, secondary: palette.secondary, accent: palette.accent, highlight: palette.highlight }
      : { primary: '#F4A5B2', secondary: '#FFEAA7', accent: '#E8B4C4', highlight: '#FFD1DC' };
  };

  const colors = getColors();
  const flowerCount = amountOptions.find(a => a.value === options.flowerAmount)?.count || 20;
  const structure = options.structure;

  // 根据视角生成花朵位置
  const generateFlowerPositions = () => {
    const positions: { x: number; y: number; size: number; color: string; flowerType: FlowerType; layer: number }[] = [];
    
    // 内层花材 - 小朵、含苞、细密
    const innerFlowers: FlowerType[] = ['suxin', 'jasmine', 'white-chrysanthemum', 'yellow-chrysanthemum'];
    // 外层花材 - 花型更明显、更大
    const outerFlowers: FlowerType[] = ['magnolia', 'gardenia', 'banana-shurb'];
    
    // 根据视角确定发髻位置和花朵分布
    let bunX: number, bunY: number;
    let flowerAngleRange: { start: number; end: number };
    let visibleFlowerRatio: number;
    
    switch (viewAngle) {
      case 'front':
        // 正面：花簪以头发为中心环绕，贴合头发顶部
        bunX = 50;
        bunY = 40;
        flowerAngleRange = { start: -Math.PI, end: Math.PI };
        visibleFlowerRatio = 0.6;
        break;
      case 'left45':
        // 左侧45度：人脸朝左，发包偏向右侧 - 花环绕整个发包
        bunX = 64;
        bunY = 52;
        flowerAngleRange = { start: -Math.PI, end: Math.PI };
        visibleFlowerRatio = 1.0;
        break;
      case 'right45':
        // 右侧45度：人物面朝右，发包偏左 - 花环绕整个发包
        bunX = 36;
        bunY = 52;
        flowerAngleRange = { start: -Math.PI, end: Math.PI };
        visibleFlowerRatio = 1.0;
        break;
      case 'back':
        // 后方：发髻在正后方，显示完整一圈 - 纵向拉长
        bunX = 50;
        bunY = 48;
        flowerAngleRange = { start: -Math.PI, end: Math.PI };
        visibleFlowerRatio = 1.8;
        break;
      default:
        bunX = 50;
        bunY = 48;
        flowerAngleRange = { start: -Math.PI, end: Math.PI };
        visibleFlowerRatio = 1.0;
    }
    
    // 计算实际显示的花朵数量
    const actualFlowerCount = Math.floor(flowerCount * visibleFlowerRatio);
    
    for (let i = 0; i < actualFlowerCount; i++) {
      // 根据视角分布花朵
      let angle: number;
      if (viewAngle === 'front') {
        // 正面：花朵环绕头发均匀分布
        angle = flowerAngleRange.start + (flowerAngleRange.end - flowerAngleRange.start) * (i / actualFlowerCount);
        angle += (Math.random() - 0.5) * 0.3;
      } else if (viewAngle === 'back') {
        // 后方：均匀分布一圈，增加层次
        angle = -Math.PI + (Math.PI * 2) * (i / actualFlowerCount);
        angle += (Math.random() - 0.5) * 0.2;
      } else {
        // 侧面视角：均匀分布整圈环绕发包
        angle = flowerAngleRange.start + (flowerAngleRange.end - flowerAngleRange.start) * (i / actualFlowerCount);
        angle += (Math.random() - 0.5) * 0.2;
      }
      
      let radius: number;
      let yOffset = 0;
      let flowerType: FlowerType;
      let flowerSize: number;

      // 根据结构类型确定半径范围 - 所有结构至少三层
      if (structure === 'layered') {
        const layer = i % 5; // 增加到5层（后方视角用）
        if (layer === 0) {
          radius = 10 + Math.random() * 3;
          flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 3 + Math.random() * 1.5;
        } else if (layer === 1) {
          radius = 16 + Math.random() * 3;
          flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 4.5 + Math.random() * 2;
        } else if (layer === 2) {
          radius = 22 + Math.random() * 3;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 5.5 + Math.random() * 2;
        } else if (layer === 3) {
          radius = 28 + Math.random() * 4;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 7 + Math.random() * 2.5;
        } else {
          radius = 34 + Math.random() * 5;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 8.5 + Math.random() * 3;
        }
        yOffset = (layer - 2) * 2.5;
      } else if (structure === 'circular') {
        const layer = i % 4;
        if (layer === 0) {
          radius = 12 + Math.random() * 3;
          flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 3.5 + Math.random() * 1.5;
        } else if (layer === 1) {
          radius = 19 + Math.random() * 3;
          flowerType = Math.random() > 0.5 ? innerFlowers[Math.floor(Math.random() * innerFlowers.length)] : outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 5 + Math.random() * 2;
        } else if (layer === 2) {
          radius = 26 + Math.random() * 4;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 6.5 + Math.random() * 2.5;
        } else {
          radius = 33 + Math.random() * 4;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 7.5 + Math.random() * 3;
        }
      } else if (structure === 'side-focused') {
        const layer = i % 4;
        const sideBias = Math.sin(angle) * 5;
        if (layer === 0) {
          radius = 12 + sideBias + Math.random() * 3;
          flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 3.5 + Math.random() * 1.5;
        } else if (layer === 1) {
          radius = 20 + sideBias + Math.random() * 4;
          flowerType = Math.random() > 0.4 ? outerFlowers[Math.floor(Math.random() * outerFlowers.length)] : innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 5.5 + Math.random() * 2;
        } else if (layer === 2) {
          radius = 28 + sideBias + Math.random() * 5;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 7 + Math.random() * 2.5;
        } else {
          radius = 35 + sideBias + Math.random() * 5;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 8 + Math.random() * 3;
        }
      } else {
        // 对称结构
        const layer = i % 4;
        if (layer === 0) {
          radius = 12 + Math.random() * 3;
          flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 3.5 + Math.random() * 1.5;
        } else if (layer === 1) {
          radius = 20 + Math.random() * 4;
          flowerType = Math.random() > 0.5 ? innerFlowers[Math.floor(Math.random() * innerFlowers.length)] : outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 5.5 + Math.random() * 2;
        } else if (layer === 2) {
          radius = 28 + Math.random() * 5;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 7 + Math.random() * 2.5;
        } else {
          radius = 35 + Math.random() * 5;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 8 + Math.random() * 3;
        }
      }

      // 根据花材类型和选定的颜色方案分配颜色（根据意境差异化分布）
      const colorRand = Math.random();
      let color: string;
      
      // 根据mood调整色彩分布比例，产生视觉差异
      let pThresh = 0.35, sThresh = 0.6, aThresh = 0.82;
      switch (options.mood) {
        case 'daily': // 日常：主色占主导，温和均匀
          pThresh = 0.45; sThresh = 0.7; aThresh = 0.88;
          break;
        case 'traditional': // 传统：辅助色和点缀色更多，主色克制
          pThresh = 0.25; sThresh = 0.55; aThresh = 0.8;
          break;
        case 'festive': // 喜庆：四色均匀分布，热闹
          pThresh = 0.28; sThresh = 0.5; aThresh = 0.72;
          break;
        case 'photo-friendly': // 上镜：高光色突出，辅助色较多
          pThresh = 0.3; sThresh = 0.5; aThresh = 0.7;
          break;
        case 'travel-memory': // 旅行：点缀色突出，主辅色少
          pThresh = 0.2; sThresh = 0.4; aThresh = 0.75;
          break;
      }
      
      if (colorRand < pThresh) {
        color = colors.primary;
      } else if (colorRand < sThresh) {
        color = colors.secondary;
      } else if (colorRand < aThresh) {
        color = colors.accent;
      } else {
        color = colors.highlight;
      }

      // 正面视角：花朵以头发为中心环绕分布
      if (viewAngle === 'front') {
        const flowerX = bunX + Math.cos(angle) * radius * 0.8;
        const flowerY = bunY + Math.sin(angle) * radius * 0.6 + yOffset;
        // 排除面部区域（五官位置）
        if (flowerY > 50 && flowerX > 38 && flowerX < 62) {
          continue;
        }
        // 只显示头发区域的花（不超过脸部下方）
        if (flowerY > 55) {
          continue;
        }
        positions.push({
          x: flowerX,
          y: flowerY,
          size: flowerSize,
          color,
          flowerType,
          layer: Math.floor(radius / 10),
        });
        continue;
      }

      // 纵向拉长（侧面和后方都使用1.0，不再偏扁）
      const yScale = 1.0;

      positions.push({
        x: bunX + Math.cos(angle) * radius,
        y: bunY + Math.sin(angle) * radius * yScale + yOffset,
        size: flowerSize,
        color,
        flowerType,
        layer: Math.floor(radius / 10),
      });
    }
    
    // 正面视角：复制后方花水平翻转放到人物最底层
    if (viewAngle === 'front') {
      const backFlowerCount = Math.floor(flowerCount * 0.5);
      for (let i = 0; i < backFlowerCount; i++) {
        const angle = -Math.PI + (Math.PI * 2) * (i / backFlowerCount) + (Math.random() - 0.5) * 0.3;
        const layer = i % 4;
        let radius: number;
        let flowerSize: number;
        let flowerType: FlowerType;
        if (layer === 0) {
          radius = 14 + Math.random() * 3;
          flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)];
          flowerSize = 3.5 + Math.random() * 1.5;
        } else if (layer === 1) {
          radius = 20 + Math.random() * 4;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 5 + Math.random() * 2;
        } else if (layer === 2) {
          radius = 26 + Math.random() * 4;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 6 + Math.random() * 2.5;
        } else {
          radius = 32 + Math.random() * 5;
          flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)];
          flowerSize = 7 + Math.random() * 3;
        }
        // 水平翻转（镜像x坐标）
        const rawX = bunX + Math.cos(angle) * radius * 0.8;
        const flowerX = bunX + (bunX - rawX); // 翻转
        const flowerY = bunY + Math.sin(angle) * radius * 0.7;
        // 只放在头部周围区域
        if (flowerY < 20 || flowerY > 70) continue;
        
        const colorRand2 = Math.random();
        let color2: string;
        if (colorRand2 < 0.35) color2 = colors.primary;
        else if (colorRand2 < 0.6) color2 = colors.secondary;
        else if (colorRand2 < 0.82) color2 = colors.accent;
        else color2 = colors.highlight;
        
        positions.unshift({
          x: flowerX,
          y: flowerY,
          size: flowerSize * 0.85,
          color: color2,
          flowerType,
          layer: -1, // 最底层
        });
      }
    }
    
    return positions;
  };

  const flowerPositions = generateFlowerPositions();

  // 根据视角添加深度效果
  const adjustedFlowerPositions = useMemo(() => {
    return flowerPositions.map(flower => {
      let opacity = 1;
      let scale = flower.size / 10;
      
      const relX = flower.x - 50;
      const distanceFromCenter = Math.abs(relX) / 30;
      scale = scale * (1 - distanceFromCenter * 0.15);
      
      return { 
        ...flower, 
        opacity, 
        scale,
        baseScale: scale
      };
    });
  }, [flowerPositions, viewAngle]);

  // 渲染不同视角的头部轮廓
  const renderHeadProfile = () => {
    switch (viewAngle) {
      case 'front':
        return (
          <g>
            {/* 正面：完整头部包含头发 */}
            {/* 脖子 */}
            <rect x="44" y="84" width="12" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            {/* 头部轮廓 */}
            <ellipse cx="50" cy="60" rx="22" ry="27" fill="#F5E6D3" opacity="0.8" />
            {/* 头发主体 - 覆盖头顶和两侧 */}
            <path d="M28 56 Q28 30 50 28 Q72 30 72 56" fill="#0D0D0D" opacity="0.95" />
            {/* 头发两侧延伸（鬓角） */}
            <path d="M28 56 Q27 62 28 70 Q30 72 32 70 Q31 64 32 56 Z" fill="#0D0D0D" opacity="0.92" />
            <path d="M72 56 Q73 62 72 70 Q70 72 68 70 Q69 64 68 56 Z" fill="#0D0D0D" opacity="0.92" />
            {/* 头发纹理 */}
            <path d="M35 36 Q42 33 50 32 Q58 33 65 36" stroke="#1A1A1A" strokeWidth="1" fill="none" opacity="0.4" />
            <path d="M32 43 Q40 39 50 38 Q60 39 68 43" stroke="#1A1A1A" strokeWidth="1" fill="none" opacity="0.3" />
            {/* 刘海 - 纯黑色 */}
            <path d="M33 52 Q38 43 50 41 Q62 43 67 52" fill="#0D0D0D" opacity="0.98" />
            <path d="M35 54 Q40 46 50 44 Q60 46 65 54" fill="#0D0D0D" opacity="0.9" />
            {/* 脸部 */}
            <ellipse cx="50" cy="66" rx="16" ry="18" fill="#FAEBD7" opacity="0.9" />
            {/* 左耳 - 在头发外侧 */}
            <ellipse cx="27" cy="66" rx="3.5" ry="5" fill="#D4B896" opacity="0.9" />
            {/* 右耳 - 在头发外侧 */}
            <ellipse cx="73" cy="66" rx="3.5" ry="5" fill="#D4B896" opacity="0.9" />
            {/* 闭眼 - 位置下移与刘海分离 */}
            <path d="M41 67 Q44.5 70 48 67" stroke="#3D3D3D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M52 67 Q55.5 70 59 67" stroke="#3D3D3D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* 鼻子 */}
            <path d="M49 72 Q50 74 51 72" stroke="#DEC4AD" strokeWidth="1" fill="none" opacity="0.8" />
            {/* 嘴巴 */}
            <path d="M45 77 Q50 80 55 77" stroke="#D4736A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            {/* 腮红 */}
            <circle cx="41" cy="75" r="3" fill="#FFB7C5" opacity="0.25" />
            <circle cx="59" cy="75" r="3" fill="#FFB7C5" opacity="0.25" />
          </g>
        );
        
      case 'left45':
        return (
          <g>
            {/* 左侧45度：人物面朝左，发包偏右 */}
            {/* 脖子 */}
            <rect x="34" y="84" width="11" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            {/* 头部 */}
            <ellipse cx="42" cy="60" rx="20" ry="26" fill="#F5E6D3" opacity="0.8" />
            {/* 脸部偏左 */}
            <ellipse cx="36" cy="64" rx="13" ry="16" fill="#FAEBD7" opacity="0.85" />
            {/* 头发主体 - 覆盖头顶 */}
            <path d="M24 56 Q25 42 35 38 Q44 35 50 37 Q58 40 62 50" fill="#0D0D0D" opacity="0.95" />
            {/* 刘海 - 往左上移动 */}
            <path d="M16 50 Q20 42 28 40 Q34 42 38 48" fill="#0D0D0D" opacity="0.95" />
            {/* 发包 */}
            <ellipse cx="64" cy="52" rx="16" ry="20" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="62" cy="50" rx="12" ry="16" fill="#2D2D2D" opacity="0.7" />
            <circle cx="61" cy="48" r="8" fill="#3A3A3A" opacity="0.5" />
            {/* 耳朵 - 在发包图层之上 */}
            <ellipse cx="50" cy="64" rx="3.5" ry="5.5" fill="#D4B896" opacity="0.95" />
            <ellipse cx="50" cy="64" rx="2" ry="3.5" fill="#C8A882" opacity="0.7" />
            {/* 鬓角 - 贴在耳朵左边 */}
            <path d="M46 56 Q45 62 46 70 Q48 72 50 70 Q49 64 50 56 Z" fill="#0D0D0D" opacity="0.92" />
            {/* 骨髻横穿 */}
            <line x1="46" y1="52" x2="80" y2="52" stroke="#F5DEB3" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
            <circle cx="46" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            <circle cx="80" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            {/* 闭眼 */}
            <path d="M30 64 Q33.5 66.5 37 64" stroke="#3D3D3D" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            {/* 嘴巴 */}
            <path d="M29 74 Q32.5 76.5 36 74" stroke="#D4736A" strokeWidth="1" fill="none" strokeLinecap="round" />
            {/* 鼻子侧面 */}
            <path d="M24 65 Q22.5 67 24 69" stroke="#DEC4AD" strokeWidth="1" fill="none" opacity="0.8" />
            {/* 红绳流苏 */}
            <path d="M62 62 Q62 70 60 77" stroke="#E74C3C" strokeWidth="1.5" fill="none" opacity="0.8" />
            <path d="M64 62 Q65 71 64 78" stroke="#E74C3C" strokeWidth="1.3" fill="none" opacity="0.7" />
            <path d="M60 62 Q59 69 57 76" stroke="#C0392B" strokeWidth="1" fill="none" opacity="0.6" />
          </g>
        );
        
      case 'right45':
        return (
          <g>
            {/* 右侧45度：人物面朝右，发包偏左 */}
            {/* 脖子 */}
            <rect x="55" y="84" width="11" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            {/* 头部 */}
            <ellipse cx="58" cy="60" rx="20" ry="26" fill="#F5E6D3" opacity="0.8" />
            {/* 脸部偏右 */}
            <ellipse cx="64" cy="64" rx="13" ry="16" fill="#FAEBD7" opacity="0.85" />
            {/* 头发主体 - 覆盖头顶 */}
            <path d="M76 56 Q75 42 65 38 Q56 35 50 37 Q42 40 38 50" fill="#0D0D0D" opacity="0.95" />
            {/* 刘海 - 往右上移动 */}
            <path d="M76 50 Q72 42 64 40 Q58 42 54 48" fill="#0D0D0D" opacity="0.95" />
            {/* 发包 */}
            <ellipse cx="36" cy="52" rx="16" ry="20" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="38" cy="50" rx="12" ry="16" fill="#2D2D2D" opacity="0.7" />
            <circle cx="39" cy="48" r="8" fill="#3A3A3A" opacity="0.5" />
            {/* 耳朵 - 在发包图层之上 */}
            <ellipse cx="50" cy="64" rx="3.5" ry="5.5" fill="#D4B896" opacity="0.95" />
            <ellipse cx="50" cy="64" rx="2" ry="3.5" fill="#C8A882" opacity="0.7" />
            {/* 鬓角 - 贴在耳朵右边 */}
            <path d="M54 56 Q55 62 54 70 Q52 72 50 70 Q51 64 50 56 Z" fill="#0D0D0D" opacity="0.92" />
            {/* 骨髻横穿 */}
            <line x1="20" y1="52" x2="54" y2="52" stroke="#F5DEB3" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
            <circle cx="20" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            <circle cx="54" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            {/* 闭眼 */}
            <path d="M63 64 Q66.5 66.5 70 64" stroke="#3D3D3D" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            {/* 嘴巴 */}
            <path d="M64 74 Q67.5 76.5 71 74" stroke="#D4736A" strokeWidth="1" fill="none" strokeLinecap="round" />
            {/* 鼻子侧面 */}
            <path d="M76 65 Q77.5 67 76 69" stroke="#DEC4AD" strokeWidth="1" fill="none" opacity="0.8" />
            {/* 红绳流苏 */}
            <path d="M38 62 Q38 70 40 77" stroke="#E74C3C" strokeWidth="1.5" fill="none" opacity="0.8" />
            <path d="M36 62 Q35 71 36 78" stroke="#E74C3C" strokeWidth="1.3" fill="none" opacity="0.7" />
            <path d="M40 62 Q41 69 43 76" stroke="#C0392B" strokeWidth="1" fill="none" opacity="0.6" />
          </g>
        );
        
      case 'back':
        return (
          <g>
            {/* 后方视角 - 发包纵向拉长 */}
            {/* 脖子 */}
            <rect x="44" y="88" width="12" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            {/* 头部 */}
            <ellipse cx="50" cy="62" rx="23" ry="26" fill="#F5E6D3" opacity="0.7" />
            {/* 两侧耳朵微露 */}
            <ellipse cx="26" cy="60" rx="3" ry="4.5" fill="#D4B896" opacity="0.7" />
            <ellipse cx="74" cy="60" rx="3" ry="4.5" fill="#D4B896" opacity="0.7" />
            {/* 后脑勺发区域 - 纵向拉长 */}
            <ellipse cx="50" cy="50" rx="26" ry="28" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="50" cy="48" rx="22" ry="24" fill="#2D2D2D" opacity="0.8" />
            <ellipse cx="50" cy="46" rx="18" ry="18" fill="#3A3A3A" opacity="0.7" />
            <ellipse cx="50" cy="44" rx="12" ry="12" fill="#2D2D2D" opacity="0.6" />
            {/* 骨髻横穿 */}
            <line x1="26" y1="48" x2="74" y2="48" stroke="#F5DEB3" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
            <circle cx="26" cy="48" r="2.2" fill="#F5DEB3" opacity="0.9" />
            <circle cx="74" cy="48" r="2.2" fill="#F5DEB3" opacity="0.9" />
            {/* 红绳流苏 */}
            <path d="M48 66 Q48 74 46 81" stroke="#E74C3C" strokeWidth="1.8" fill="none" opacity="0.85" />
            <path d="M50 66 Q50 75 50 82" stroke="#E74C3C" strokeWidth="1.8" fill="none" opacity="0.8" />
            <path d="M52 66 Q52 74 54 81" stroke="#C0392B" strokeWidth="1.5" fill="none" opacity="0.75" />
            <circle cx="46" cy="81" r="1.5" fill="#E74C3C" opacity="0.85" />
            <circle cx="50" cy="82" r="1.5" fill="#E74C3C" opacity="0.85" />
            <circle cx="54" cy="81" r="1.5" fill="#C0392B" opacity="0.8" />
            {/* 发际线碎发 */}
            <path d="M33 76 Q35 74 37 76" stroke="#1A1A1A" strokeWidth="0.7" fill="none" opacity="0.5" />
            <path d="M63 76 Q65 74 67 76" stroke="#1A1A1A" strokeWidth="0.7" fill="none" opacity="0.5" />
            {/* 头发纹理 */}
            <path d="M30 42 Q40 37 50 39 Q60 37 70 42" stroke="#2D2D2D" strokeWidth="1.5" fill="none" opacity="0.35" />
            <path d="M28 50 Q38 46 50 48 Q62 46 72 50" stroke="#2D2D2D" strokeWidth="1.5" fill="none" opacity="0.3" />
          </g>
        );
    }
  };

  return (
    <div className="relative w-full aspect-square max-w-md mx-auto">
      {/* Background */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white to-[#F0EDE8] shadow-inner" />
      
      {/* 头部轮廓 - 根据视角变化 */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {renderHeadProfile()}
      </svg>

      {/* Flowers around the bun - 簪花效果 */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        {adjustedFlowerPositions.map((flower, i) => (
          <g
            key={i}
            className={isAnimating ? 'animate-flower-bloom' : ''}
            style={{
              animationDelay: `${i * 0.015}s`,
              opacity: flower.opacity,
              transform: `scale(${flower.baseScale || 1})`,
              transformOrigin: `${flower.x}px ${flower.y}px`,
              transition: 'all 0.4s ease-out',
            }}
          >
            <FlowerSVG 
              x={flower.x} 
              y={flower.y} 
              size={flower.size} 
              color={flower.color}
              flowerType={flower.flowerType}
            />
          </g>
        ))}
        
        {/* Festive sparkles */}
        {options.mood === 'festive' && (
          <>
            {[...Array(8)].map((_, i) => (
              <circle
                key={`sparkle-${i}`}
                cx={40 + Math.random() * 30}
                cy={25 + Math.random() * 20}
                r="2"
                fill="#F1C40F"
                opacity="0.6"
                className="animate-pulse"
              />
            ))}
          </>
        )}
      </svg>

      {/* Mood indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <span className="text-xs text-[#636E72] font-light tracking-widest">
          {moodOptions.find(m => m.value === options.mood)?.label}
        </span>
      </div>

      {/* 视角切换控制器 */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg border border-[#E8E4E0]">
          <div className="flex items-center gap-1">
            {viewAngleOptions.map((angle) => (
              <button
                key={angle.value}
                onClick={() => setViewAngle(angle.value)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                  viewAngle === angle.value
                    ? 'bg-[#2D3436] text-white shadow-md'
                    : 'text-[#636E72] hover:bg-[#F6F4F1] hover:text-[#2D3436]'
                }`}
                title={angle.description}
              >
                {angle.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 随机颜色：无需额外按钮，点击选项即刷新 */}
    </div>
  );
}

export default function GeneratorPage({ onGenerate, onBack, options, setOptions }: GeneratorPageProps) {
  const [activeSection, setActiveSection] = useState<'color' | 'amount' | 'structure' | 'mood'>('color');
  const [randomTrigger, setRandomTrigger] = useState(0);
  const [customColors, setCustomColors] = useState({
    primary: '#F4A5B2',
    secondary: '#7EC8E3',
    accent: '#F1C40F',
    highlight: '#66CDAA',
  });

  const updateOption = <K extends keyof GeneratorOptions>(key: K, value: GeneratorOptions[K]) => {
    setOptions({ ...options, [key]: value });
  };

  const handleCustomColorChange = (type: 'primary' | 'secondary' | 'accent' | 'highlight', color: string) => {
    const newColors = { ...customColors, [type]: color };
    setCustomColors(newColors);
    setOptions({ 
      ...options, 
      colorPalette: 'custom',
      customColors: newColors 
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-6 px-8 flex items-center justify-between border-b border-[#E8E4E0]">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#636E72] hover:text-[#2D3436] transition-colors duration-300"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span className="font-light">返回</span>
        </button>
        <h1 className="font-serif text-xl text-[#2D3436]">创意工坊</h1>
        <div className="w-20" />
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row">
        {/* Controls Panel */}
        <div className="w-full lg:w-1/3 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#E8E4E0] overflow-y-auto max-h-[calc(100vh-80px)]">
          {/* 参数选择区装饰边框 */}
          <div className="relative">
            {/* 四角细线装饰 */}
            <div className="absolute -top-4 -left-4 w-6 h-6 border-l border-t border-[#2D3436]/15" />
            <div className="absolute -top-4 -right-4 w-6 h-6 border-r border-t border-[#2D3436]/15" />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 border-l border-b border-[#2D3436]/15" />
            <div className="absolute -bottom-4 -right-4 w-6 h-6 border-r border-b border-[#2D3436]/15" />
            
            {/* 闽南海边元素 - 发簪小装饰 */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <svg width="16" height="16" viewBox="0 0 24 24" className="text-[#FFB7C5]/50">
                <path d="M12 2L14 8L20 10L14 12L12 22L10 12L4 10L10 8L12 2Z" fill="currentColor" opacity="0.5"/>
              </svg>
            </div>
          <h2 className="font-serif text-2xl text-[#2D3436] mb-8">定制您的簪花</h2>

          {/* Color Palette */}
          <div className="mb-6">
            <button
              onClick={() => setActiveSection('color')}
              className="w-full flex items-center justify-between mb-3"
            >
              <span className="text-sm font-light tracking-wider uppercase text-[#636E72]">色彩选择</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className={`transition-transform duration-300 ${activeSection === 'color' ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            
            {activeSection === 'color' && (
              <div className="space-y-2 animate-fade-in">
                {colorOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      if (option.value === 'custom') {
                        updateOption('colorPalette', 'custom');
                        setOptions({ ...options, colorPalette: 'custom', customColors });
                      } else if (option.value === 'random') {
                        updateOption('colorPalette', 'random');
                        setRandomTrigger(prev => prev + 1);
                      } else {
                        updateOption('colorPalette', option.value);
                      }
                    }}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 flex items-center gap-3 ${
                      options.colorPalette === option.value
                        ? 'border-[#2D3436] bg-[#2D3436]/5'
                        : 'border-[#E8E4E0] hover:border-[#636E72]'
                    }`}
                  >
                    <div className="flex gap-1">
                      <div className="w-5 h-5 rounded-full" style={{ backgroundColor: option.primary }} />
                      <div className="w-5 h-5 rounded-full" style={{ backgroundColor: option.secondary }} />
                      <div className="w-5 h-5 rounded-full" style={{ backgroundColor: option.accent }} />
                      <div className="w-5 h-5 rounded-full" style={{ backgroundColor: option.highlight }} />
                    </div>
                    <span className="text-sm text-[#2D3436]">{option.label}</span>
                  </button>
                ))}
                
                {/* Custom Color Picker */}
                {options.colorPalette === 'custom' && (
                  <div className="mt-4 p-4 bg-[#FDFCFB] rounded-lg border border-[#E8E4E0] animate-fade-in">
                    <p className="text-xs text-[#636E72] mb-3">自定义颜色</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#4A5568] w-12">主色</span>
                        <input
                          type="color"
                          value={customColors.primary}
                          onChange={(e) => handleCustomColorChange('primary', e.target.value)}
                          className="w-8 h-8 rounded cursor-pointer"
                        />
                        <span className="text-xs text-[#636E72]">{customColors.primary}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#4A5568] w-12">辅助色</span>
                        <input
                          type="color"
                          value={customColors.secondary}
                          onChange={(e) => handleCustomColorChange('secondary', e.target.value)}
                          className="w-8 h-8 rounded cursor-pointer"
                        />
                        <span className="text-xs text-[#636E72]">{customColors.secondary}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#4A5568] w-12">点缀色</span>
                        <input
                          type="color"
                          value={customColors.accent}
                          onChange={(e) => handleCustomColorChange('accent', e.target.value)}
                          className="w-8 h-8 rounded cursor-pointer"
                        />
                        <span className="text-xs text-[#636E72]">{customColors.accent}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[#4A5568] w-12">高光色</span>
                        <input
                          type="color"
                          value={customColors.highlight}
                          onChange={(e) => handleCustomColorChange('highlight', e.target.value)}
                          className="w-8 h-8 rounded cursor-pointer"
                        />
                        <span className="text-xs text-[#636E72]">{customColors.highlight}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Flower Amount */}
          <div className="mb-6">
            <button
              onClick={() => setActiveSection('amount')}
              className="w-full flex items-center justify-between mb-3"
            >
              <span className="text-sm font-light tracking-wider uppercase text-[#636E72]">花量</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className={`transition-transform duration-300 ${activeSection === 'amount' ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            
            {activeSection === 'amount' && (
              <div className="space-y-2 animate-fade-in">
                {amountOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateOption('flowerAmount', option.value)}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 ${
                      options.flowerAmount === option.value
                        ? 'border-[#2D3436] bg-[#2D3436]/5'
                        : 'border-[#E8E4E0] hover:border-[#636E72]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#2D3436]">{option.label}</span>
                      <span className="text-xs text-[#636E72]">{option.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Structure */}
          <div className="mb-6">
            <button
              onClick={() => setActiveSection('structure')}
              className="w-full flex items-center justify-between mb-3"
            >
              <span className="text-sm font-light tracking-wider uppercase text-[#636E72]">结构</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className={`transition-transform duration-300 ${activeSection === 'structure' ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            
            {activeSection === 'structure' && (
              <div className="space-y-2 animate-fade-in">
                {structureOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateOption('structure', option.value)}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 ${
                      options.structure === option.value
                        ? 'border-[#2D3436] bg-[#2D3436]/5'
                        : 'border-[#E8E4E0] hover:border-[#636E72]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#2D3436]">{option.label}</span>
                      <span className="text-xs text-[#636E72]">{option.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mood */}
          <div className="mb-8">
            <button
              onClick={() => setActiveSection('mood')}
              className="w-full flex items-center justify-between mb-3"
            >
              <span className="text-sm font-light tracking-wider uppercase text-[#636E72]">意境</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className={`transition-transform duration-300 ${activeSection === 'mood' ? 'rotate-180' : ''}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            
            {activeSection === 'mood' && (
              <div className="space-y-2 animate-fade-in">
                {moodOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateOption('mood', option.value)}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 ${
                      options.mood === option.value
                        ? 'border-[#2D3436] bg-[#2D3436]/5'
                        : 'border-[#E8E4E0] hover:border-[#636E72]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-[#2D3436]">{option.label}</span>
                      <span className="text-xs text-[#636E72]">{option.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Generate Button */}
          <button
            onClick={() => onGenerate(options)}
            className="w-full py-4 bg-[#2D3436] text-[#F6F4F1] text-lg font-light tracking-wider rounded-full transition-all duration-500 hover:shadow-xl hover:shadow-[#2D3436]/20 hover:scale-[1.02]"
          >
            生成我的花卡
          </button>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="w-full lg:w-2/3 p-8 lg:p-12 flex items-center justify-center bg-gradient-to-br from-[#F6F4F1] to-[#EDE9E5]">
          <div className="w-full max-w-lg">
            <FlowerPreview options={options} randomTrigger={randomTrigger} />
          </div>
        </div>
      </main>
    </div>
  );
}

export { colorOptions, amountOptions, structureOptions, moodOptions, FlowerSVG };
