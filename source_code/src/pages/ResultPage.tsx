import { useState, useEffect } from 'react';
import type { GeneratorOptions, ColorPalette, FlowerAmount, Structure, Mood, ViewAngle, FlowerType } from './GeneratorPage';

interface ResultPageProps {
  options: GeneratorOptions;
  onRegenerate: () => void;
  onBack: () => void;
}

// 蟳埔簪花SVG组件 - 与创意工坊保持一致
function FlowerSVG({ x, y, size, color, flowerType = 'jasmine' }: { x: number; y: number; size: number; color: string; flowerType?: string }) {
  switch (flowerType) {
    case 'suxin':
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse key={`o-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.25} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.25} rx={size * 0.3} ry={size * 0.22} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.9} />
          ))}
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse key={`i-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.12} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.12} rx={size * 0.2} ry={size * 0.15} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.95} />
          ))}
          <circle cx={x} cy={y} r={size * 0.12} fill="#FFF8E7" opacity={0.85} />
        </g>
      );
    case 'jasmine':
      return (
        <g>
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse key={i} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.35} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.35} rx={size * 0.4} ry={size * 0.28} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.92} />
          ))}
          <circle cx={x} cy={y} r={size * 0.18} fill="#FFEAA7" opacity={0.9} />
        </g>
      );
    case 'white-chrysanthemum':
      return (
        <g>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <ellipse key={`o-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.5} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.5} rx={size * 0.55} ry={size * 0.15} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.85} />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse key={`i-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.28} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.28} rx={size * 0.35} ry={size * 0.12} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.9} />
          ))}
          <circle cx={x} cy={y} r={size * 0.15} fill="#F5F5DC" opacity={0.8} />
        </g>
      );
    case 'yellow-chrysanthemum':
      return (
        <g>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <ellipse key={`o-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.52} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.52} rx={size * 0.58} ry={size * 0.16} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.88} />
          ))}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse key={`i-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.3} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.3} rx={size * 0.38} ry={size * 0.13} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.92} />
          ))}
          <circle cx={x} cy={y} r={size * 0.14} fill="#DAA520" opacity={0.85} />
        </g>
      );
    case 'magnolia':
      return (
        <g>
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse key={`o-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.55} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.55} rx={size * 0.65} ry={size * 0.2} fill={color} transform={`rotate(${angle + 15}, ${x}, ${y})`} opacity={0.85} />
          ))}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse key={`i-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.32} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.32} rx={size * 0.45} ry={size * 0.15} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.9} />
          ))}
          <circle cx={x} cy={y} r={size * 0.12} fill="#FFD700" opacity={0.7} />
        </g>
      );
    case 'gardenia':
      return (
        <g>
          {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((angle, i) => (
            <ellipse key={`o-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.5} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.5} rx={size * 0.5} ry={size * 0.35} fill={color} transform={`rotate(${angle + 20}, ${x}, ${y})`} opacity={0.88} />
          ))}
          {[0, 51, 102, 153, 204, 255, 306].map((angle, i) => (
            <ellipse key={`m-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.32} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.32} rx={size * 0.38} ry={size * 0.28} fill={color} transform={`rotate(${angle + 10}, ${x}, ${y})`} opacity={0.92} />
          ))}
          <circle cx={x} cy={y} r={size * 0.15} fill="#FFFACD" opacity={0.85} />
        </g>
      );
    case 'banana-shurb':
      return (
        <g>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse key={`o-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.38} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.38} rx={size * 0.42} ry={size * 0.3} fill={color} transform={`rotate(${angle + 22}, ${x}, ${y})`} opacity={0.9} />
          ))}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse key={`i-${i}`} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.18} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.18} rx={size * 0.25} ry={size * 0.18} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.95} />
          ))}
          <circle cx={x} cy={y} r={size * 0.1} fill="#FFE4B5" opacity={0.88} />
        </g>
      );
    default:
      return (
        <g>
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse key={i} cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.35} cy={y + Math.sin((angle * Math.PI) / 180) * size * 0.35} rx={size * 0.4} ry={size * 0.28} fill={color} transform={`rotate(${angle}, ${x}, ${y})`} opacity={0.92} />
          ))}
          <circle cx={x} cy={y} r={size * 0.18} fill="#FFEAA7" opacity={0.9} />
        </g>
      );
  }
}

// Poetic titles based on combinations
const getPoeticTitle = (options: GeneratorOptions): string => {
  const { colorPalette, flowerAmount, structure, mood } = options;
  
  const titles: Record<string, string[]> = {
    'pink-white': ['静谧花开', '晨曦花语', '柔光绽放', '樱红低语'],
    'red-gold': ['福泽花开', '金耀流光', '喜相逢', '瑞气盈枝'],
    'blue-white': ['海风轻拂', '月下花田', '星辰花簇', '雾晨幽梦'],
    'purple-pink': ['暮光花园', '春之梦', '紫韵流芳', '夜华如许'],
    'multicolor': ['繁花似锦', '彩虹花冠', '万紫千红', '五彩斑斓'],
    'peach-blossom': ['桃花依旧', '春色满园', '灼灼其华', '桃之夭夭'],
    'spring-garden': ['春意盎然', '绿意葱茏', '生机勃勃', '芳草萋萋'],
    'autumn-gold': ['金秋丰盈', '硕果累累', '金色年华', '秋意浓浓'],
    'custom': ['创意无限', '独特色彩', '个性绽放', '专属之美'],
  };

  const amountTitles: Record<string, string> = {
    small: '简约',
    medium: '雅致',
    rich: '华美',
  };

  const structureTitles: Record<string, string> = {
    symmetrical: '和合',
    circular: '圆满',
    'side-focused': '逸趣',
    layered: '层叠',
  };

  const moodTitles: Record<string, string> = {
    daily: '日常',
    traditional: '传承',
    festive: '欢庆',
    'photo-friendly': '定帧',
    'travel-memory': '行记',
  };

  const baseTitles = titles[colorPalette] || titles['pink-white'];
  const index = (colorPalette.length + flowerAmount.length + structure.length + mood.length) % baseTitles.length;
  
  return `${amountTitles[flowerAmount]}${structureTitles[structure]}${moodTitles[mood]} · ${baseTitles[index]}`;
};

// Poetic messages based on mood and colors
const getPoeticMessage = (options: GeneratorOptions): string => {
  const { colorPalette, mood } = options;

  const messages: Record<Mood, Record<string, string>> = {
    daily: {
      'pink-white': '如晨曦中飘落的云朵，这些柔软的花瓣轻声诉说着宁静早晨的故事，日常生活中的每一刻都值得被温柔以待。',
      'red-gold': '如第一缕晨光般温暖，承载着美好的祝愿与传统的力量，让平凡的日子也闪闪发光。',
      'blue-white': '如清晨海面上的薄雾，清新而宁静，一种伴随您日常旅程的素雅之美。',
      'purple-pink': '如暮色中的梦境，为平凡的日常生活增添一抹诗意与浪漫。',
      'multicolor': '一座小小的花园，每一片花瓣都在提醒我们，美就在日常的细节之中。',
      'peach-blossom': '桃花依旧笑春风，平凡日子里的一抹粉色温柔。',
      'spring-garden': '春意盎然，生机勃勃，大自然的馈赠让每一天都充满希望。',
      'autumn-gold': '金秋的收获与温暖，平凡日子里的小确幸。',
      'custom': '独一无二的色彩，绽放属于您的日常之美。',
    },
    traditional: {
      'pink-white': '遵循古老的簪花传统，这些花朵承载着数百年来女性的优雅与文化传承。',
      'red-gold': '致敬神圣的仪式，每一朵花都在诉说着祖先的智慧与永恒的优雅。',
      'blue-white': '如古代大师的水墨画，致敬古典之美的精湛艺术。',
      'purple-pink': '皇家色彩与民间传统交织，将文化的故事编织进每一朵精心放置的花瓣。',
      'multicolor': '多元统一的庆典，反映着中华文化传统的丰富织锦。',
      'peach-blossom': '桃花依旧，传承千年不变的东方之美。',
      'spring-garden': '春回大地，万物生长，传统与自然和谐共生。',
      'autumn-gold': '金秋时节，硕果累累，丰收的喜悦代代相传。',
      'custom': '创新与传统交融，书写新的文化篇章。',
    },
    festive: {
      'pink-white': '欢乐如春花绽放，每一朵 radiant 的花瓣都是欢庆的舞蹈。',
      'red-gold': '幸福与吉祥交织，一顶适合最欢乐庆典的头饰。',
      'blue-white': '如凝固在时间里的烟花，奇幻的展示着节日的精神与惊喜。',
      'purple-pink': '色彩的嘉年华，每一朵花都为节日的交响乐增添音符。',
      'multicolor': '欢乐的盛宴，每一朵花都是节日欢庆的宏伟旋律中的音符。',
      'peach-blossom': '桃花盛开，喜庆盈门，欢乐的氛围如花般绽放。',
      'spring-garden': '春满人间，百花齐放，庆祝生命与希望。',
      'autumn-gold': '金秋庆典，硕果飘香，欢乐在丰收中延续。',
      'custom': '独特的色彩，个性的庆祝，您的节日您做主。',
    },
    'photo-friendly': {
      'pink-white': '为镜头而完美设计，一种将陪伴您多年记忆的永恒之美。',
      'red-gold': '优雅的宣言，专为定格珍贵时刻而设计。',
      'blue-white': '空灵而精致，一个为摄影而生的惊艳视觉。',
      'purple-pink': '艺术而独特，一顶将每张照片变成艺术品的头饰。',
      'multicolor': '魅力的万花筒，确保每张照片都讲述一个生动的故事。',
      'peach-blossom': '如桃花般娇嫩，定格您最美的瞬间。',
      'spring-garden': '春意融融，让每张照片都充满生机。',
      'autumn-gold': '金色光影，让回忆如秋日般温暖。',
      'custom': '您的专属色彩，让每张照片都、与众不同。',
    },
    'travel-memory': {
      'pink-white': '来自旅途的纪念品，承载着远方土地和新发现的记忆。',
      'red-gold': '捕捉在金色丝线中的流浪精神，提醒您远方的冒险。',
      'blue-white': '如您所见的大海与天空，一顶承载着探索精神的头饰。',
      'purple-pink': '从每一条地平线收集的梦想，每一朵花都是流浪者的护照印记。',
      'multicolor': '来自世界各地的瞬间集合，编织成一顶行走的记忆之冠。',
      'peach-blossom': '桃花源里的记忆，旅途中的温柔时光。',
      'spring-garden': '踏遍春色，记录每一段美好旅程。',
      'autumn-gold': '秋日的足迹，金色的回忆之旅。',
      'custom': '用您选择的色彩，书写独特的旅行故事。',
    },
  };

  return messages[mood][colorPalette] || messages[mood]['pink-white'];
};

// Cultural sections about Xunpu Zanhua
const culturalSections = [
  {
    title: '工序',
    icon: '✂️',
    content: '在蟳埔，簪花围是每个女孩的日常，但这看似简单的头饰背后，却藏着10道精细工序！先用茶油润发，接着梳理、分发、扎马尾，再编织成圆润如海螺的发髻，发髻需用象牙骨髻固定，力度要恰到好处。鱼骨梳斜插如帆，随后簪戴花串、边花和小花，最后点缀金钗等饰品，摇曳生姿。'
  },
  {
    title: '花材',
    icon: '🌺',
    content: '早期受环境限制，蟳埔女会用纸花、大葱花替代；如今随着社会发展，不仅鲜花选择日益丰富，还引入了颜色饱和度更高、更为环保耐用的绢花。所用花材也随着四季变化，春戴素馨、夏簪茉莉、秋饰山茶、冬缀菊花，形成"头戴四季花园"的独特风貌。'
  },
  {
    title: '工具',
    icon: '🪡',
    content: '在工具上，过去使用蜡烛和铁丝穿插，较为困难，如今升级为便捷的插电工具；以前需用长发盘髻，现在有纤维制成的假发髻辅助，让造型更加美观。'
  }
];

const culturalNote = culturalSections.map(s => `【${s.title}】\n${s.content}`).join('\n\n');

// 视角选项
const cardViewAngleOptions: { value: ViewAngle; label: string }[] = [
  { value: 'front', label: '正面' },
  { value: 'left45', label: '左侧' },
  { value: 'right45', label: '右侧' },
  { value: 'back', label: '后方' },
];

function ResultFlowerCard({ options }: { options: GeneratorOptions }) {
  const [viewAngle, setViewAngle] = useState<ViewAngle>('back');

  // 获取颜色方案
  const getColors = () => {
    const paletteMap: Record<string, { primary: string; secondary: string; accent: string; highlight: string }> = {
      'pink-white': { primary: '#F4A5B2', secondary: '#FFEAA7', accent: '#E8B4C4', highlight: '#FFD1DC' },
      'red-gold': { primary: '#E74C3C', secondary: '#F1C40F', accent: '#FF6B6B', highlight: '#FF9F43' },
      'blue-white': { primary: '#7EC8E3', secondary: '#FFB7C5', accent: '#87CEEB', highlight: '#B8E6F0' },
      'purple-pink': { primary: '#B066D4', secondary: '#FFB6C1', accent: '#9B59B6', highlight: '#DDA0DD' },
      'multicolor': { primary: '#FF6B6B', secondary: '#7EC8E3', accent: '#F1C40F', highlight: '#66CDAA' },
      'peach-blossom': { primary: '#FFB7C5', secondary: '#FFA07A', accent: '#FF69B4', highlight: '#FFDAB9' },
      'spring-garden': { primary: '#66CDAA', secondary: '#F0E68C', accent: '#FF8C69', highlight: '#98FB98' },
      'autumn-gold': { primary: '#DAA520', secondary: '#FF8C00', accent: '#E8A838', highlight: '#FFD700' },
      'random': { primary: '#FF6B9D', secondary: '#C44DFF', accent: '#FFD93D', highlight: '#6BCB77' },
    };
    if (options.colorPalette === 'custom' && options.customColors) {
      return { primary: options.customColors.primary, secondary: options.customColors.secondary, accent: options.customColors.accent, highlight: options.customColors.highlight || '#66CDAA' };
    }
    return paletteMap[options.colorPalette] || paletteMap['pink-white'];
  };

  const colors = getColors();
  const flowerCountMap: Record<string, number> = { small: 30, medium: 50, rich: 75 };
  const flowerCount = flowerCountMap[options.flowerAmount] || 50;
  const structure = options.structure;

  // 花材类型（与GeneratorPage一致）
  type FT = 'suxin' | 'jasmine' | 'magnolia' | 'white-chrysanthemum' | 'yellow-chrysanthemum' | 'gardenia' | 'banana-shurb';
  const innerFlowers: FT[] = ['suxin', 'jasmine', 'white-chrysanthemum', 'yellow-chrysanthemum'];
  const outerFlowers: FT[] = ['magnolia', 'gardenia', 'banana-shurb'];

  const generateFlowerPositions = () => {
    const positions: { x: number; y: number; size: number; color: string; flowerType: string; layer: number }[] = [];
    let bunX: number, bunY: number;
    let visibleFlowerRatio: number;

    switch (viewAngle) {
      case 'front': bunX = 50; bunY = 40; visibleFlowerRatio = 0.6; break;
      case 'left45': bunX = 64; bunY = 52; visibleFlowerRatio = 1.0; break;
      case 'right45': bunX = 36; bunY = 52; visibleFlowerRatio = 1.0; break;
      case 'back': bunX = 50; bunY = 48; visibleFlowerRatio = 1.8; break;
      default: bunX = 50; bunY = 48; visibleFlowerRatio = 1.0;
    }

    const actualFlowerCount = Math.floor(flowerCount * visibleFlowerRatio);
    
    for (let i = 0; i < actualFlowerCount; i++) {
      let angle: number;
      if (viewAngle === 'front') {
        angle = -Math.PI + (Math.PI * 2) * (i / actualFlowerCount) + (Math.random() - 0.5) * 0.3;
      } else if (viewAngle === 'back') {
        angle = -Math.PI + (Math.PI * 2) * (i / actualFlowerCount) + (Math.random() - 0.5) * 0.2;
      } else {
        angle = -Math.PI + (Math.PI * 2) * (i / actualFlowerCount) + (Math.random() - 0.5) * 0.2;
      }

      let radius: number, yOffset = 0, flowerType: FT, flowerSize: number;
      
      if (structure === 'layered') {
        const layer = i % 5;
        if (layer === 0) { radius = 10 + Math.random() * 3; flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 3 + Math.random() * 1.5; }
        else if (layer === 1) { radius = 16 + Math.random() * 3; flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 4.5 + Math.random() * 2; }
        else if (layer === 2) { radius = 22 + Math.random() * 3; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 5.5 + Math.random() * 2; }
        else if (layer === 3) { radius = 28 + Math.random() * 4; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 7 + Math.random() * 2.5; }
        else { radius = 34 + Math.random() * 5; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 8.5 + Math.random() * 3; }
        yOffset = (layer - 2) * 2.5;
      } else if (structure === 'circular') {
        const layer = i % 4;
        if (layer === 0) { radius = 12 + Math.random() * 3; flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 3.5 + Math.random() * 1.5; }
        else if (layer === 1) { radius = 19 + Math.random() * 3; flowerType = Math.random() > 0.5 ? innerFlowers[Math.floor(Math.random() * innerFlowers.length)] : outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 5 + Math.random() * 2; }
        else if (layer === 2) { radius = 26 + Math.random() * 4; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 6.5 + Math.random() * 2.5; }
        else { radius = 33 + Math.random() * 4; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 7.5 + Math.random() * 3; }
      } else if (structure === 'side-focused') {
        const layer = i % 4;
        const sideBias = Math.sin(angle) * 5;
        if (layer === 0) { radius = 12 + sideBias + Math.random() * 3; flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 3.5 + Math.random() * 1.5; }
        else if (layer === 1) { radius = 20 + sideBias + Math.random() * 4; flowerType = Math.random() > 0.4 ? outerFlowers[Math.floor(Math.random() * outerFlowers.length)] : innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 5.5 + Math.random() * 2; }
        else if (layer === 2) { radius = 28 + sideBias + Math.random() * 5; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 7 + Math.random() * 2.5; }
        else { radius = 35 + sideBias + Math.random() * 5; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 8 + Math.random() * 3; }
      } else {
        const layer = i % 4;
        if (layer === 0) { radius = 12 + Math.random() * 3; flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 3.5 + Math.random() * 1.5; }
        else if (layer === 1) { radius = 20 + Math.random() * 4; flowerType = Math.random() > 0.5 ? innerFlowers[Math.floor(Math.random() * innerFlowers.length)] : outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 5.5 + Math.random() * 2; }
        else if (layer === 2) { radius = 28 + Math.random() * 5; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 7 + Math.random() * 2.5; }
        else { radius = 35 + Math.random() * 5; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 8 + Math.random() * 3; }
      }

      // 色彩分配（与GeneratorPage意境差异化一致）
      const colorRand = Math.random();
      let color: string;
      let pThresh = 0.35, sThresh = 0.6, aThresh = 0.82;
      switch (options.mood) {
        case 'daily': pThresh = 0.45; sThresh = 0.7; aThresh = 0.88; break;
        case 'traditional': pThresh = 0.25; sThresh = 0.55; aThresh = 0.8; break;
        case 'festive': pThresh = 0.28; sThresh = 0.5; aThresh = 0.72; break;
        case 'photo-friendly': pThresh = 0.3; sThresh = 0.5; aThresh = 0.7; break;
        case 'travel-memory': pThresh = 0.2; sThresh = 0.4; aThresh = 0.75; break;
      }
      if (colorRand < pThresh) color = colors.primary;
      else if (colorRand < sThresh) color = colors.secondary;
      else if (colorRand < aThresh) color = colors.accent;
      else color = colors.highlight;

      // 正面视角
      if (viewAngle === 'front') {
        const flowerX = bunX + Math.cos(angle) * radius * 0.8;
        const flowerY = bunY + Math.sin(angle) * radius * 0.6 + yOffset;
        if (flowerY > 50 && flowerX > 38 && flowerX < 62) continue;
        if (flowerY > 55) continue;
        positions.push({ x: flowerX, y: flowerY, size: flowerSize, color, flowerType, layer: Math.floor(radius / 10) });
        continue;
      }

      const yScale = 1.0;
      positions.push({
        x: bunX + Math.cos(angle) * radius,
        y: bunY + Math.sin(angle) * radius * yScale + yOffset,
        size: flowerSize, color, flowerType, layer: Math.floor(radius / 10),
      });
    }

    // 正面视角：添加底层花（镜像后方花）
    if (viewAngle === 'front') {
      const backFlowerCount = Math.floor(flowerCount * 0.5);
      for (let i = 0; i < backFlowerCount; i++) {
        const angle = -Math.PI + (Math.PI * 2) * (i / backFlowerCount) + (Math.random() - 0.5) * 0.3;
        const layer = i % 4;
        let radius: number, flowerSize: number, flowerType: FT;
        if (layer === 0) { radius = 14 + Math.random() * 3; flowerType = innerFlowers[Math.floor(Math.random() * innerFlowers.length)]; flowerSize = 3.5 + Math.random() * 1.5; }
        else if (layer === 1) { radius = 20 + Math.random() * 4; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 5 + Math.random() * 2; }
        else if (layer === 2) { radius = 26 + Math.random() * 4; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 6 + Math.random() * 2.5; }
        else { radius = 32 + Math.random() * 5; flowerType = outerFlowers[Math.floor(Math.random() * outerFlowers.length)]; flowerSize = 7 + Math.random() * 3; }
        const rawX = bunX + Math.cos(angle) * radius * 0.8;
        const flowerX = bunX + (bunX - rawX);
        const flowerY = bunY + Math.sin(angle) * radius * 0.7;
        if (flowerY < 20 || flowerY > 70) continue;
        const colorRand2 = Math.random();
        let color2: string;
        if (colorRand2 < 0.35) color2 = colors.primary;
        else if (colorRand2 < 0.6) color2 = colors.secondary;
        else if (colorRand2 < 0.82) color2 = colors.accent;
        else color2 = colors.highlight;
        positions.unshift({ x: flowerX, y: flowerY, size: flowerSize * 0.85, color: color2, flowerType, layer: -1 });
      }
    }

    return positions;
  };

  const flowerPositions = generateFlowerPositions();

  // 渲染头部轮廓（与GeneratorPage完全一致）
  const renderHeadProfile = () => {
    switch (viewAngle) {
      case 'front':
        return (
          <g>
            <rect x="44" y="84" width="12" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            <ellipse cx="50" cy="60" rx="22" ry="27" fill="#F5E6D3" opacity="0.8" />
            <path d="M28 56 Q28 30 50 28 Q72 30 72 56" fill="#0D0D0D" opacity="0.95" />
            <path d="M28 56 Q27 62 28 70 Q30 72 32 70 Q31 64 32 56 Z" fill="#0D0D0D" opacity="0.92" />
            <path d="M72 56 Q73 62 72 70 Q70 72 68 70 Q69 64 68 56 Z" fill="#0D0D0D" opacity="0.92" />
            <path d="M35 36 Q42 33 50 32 Q58 33 65 36" stroke="#1A1A1A" strokeWidth="1" fill="none" opacity="0.4" />
            <path d="M32 43 Q40 39 50 38 Q60 39 68 43" stroke="#1A1A1A" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M33 52 Q38 43 50 41 Q62 43 67 52" fill="#0D0D0D" opacity="0.98" />
            <path d="M35 54 Q40 46 50 44 Q60 46 65 54" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="50" cy="66" rx="16" ry="18" fill="#FAEBD7" opacity="0.9" />
            <ellipse cx="27" cy="66" rx="3.5" ry="5" fill="#D4B896" opacity="0.9" />
            <ellipse cx="73" cy="66" rx="3.5" ry="5" fill="#D4B896" opacity="0.9" />
            <path d="M41 67 Q44.5 70 48 67" stroke="#3D3D3D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M52 67 Q55.5 70 59 67" stroke="#3D3D3D" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M49 72 Q50 74 51 72" stroke="#DEC4AD" strokeWidth="1" fill="none" opacity="0.8" />
            <path d="M45 77 Q50 80 55 77" stroke="#D4736A" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <circle cx="41" cy="75" r="3" fill="#FFB7C5" opacity="0.25" />
            <circle cx="59" cy="75" r="3" fill="#FFB7C5" opacity="0.25" />
          </g>
        );
      case 'left45':
        return (
          <g>
            <rect x="34" y="84" width="11" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            <ellipse cx="42" cy="60" rx="20" ry="26" fill="#F5E6D3" opacity="0.8" />
            <ellipse cx="36" cy="64" rx="13" ry="16" fill="#FAEBD7" opacity="0.85" />
            <path d="M18 52 Q20 38 32 34 Q42 32 50 35 Q58 38 62 50" fill="#0D0D0D" opacity="0.95" />
            <ellipse cx="64" cy="52" rx="16" ry="20" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="62" cy="50" rx="12" ry="16" fill="#2D2D2D" opacity="0.7" />
            <circle cx="61" cy="48" r="8" fill="#3A3A3A" opacity="0.5" />
            <ellipse cx="50" cy="64" rx="3.5" ry="5.5" fill="#D4B896" opacity="0.95" />
            <ellipse cx="50" cy="64" rx="2" ry="3.5" fill="#C8A882" opacity="0.7" />
            <path d="M46 56 Q45 62 46 70 Q48 72 50 70 Q49 64 50 56 Z" fill="#0D0D0D" opacity="0.92" />
            <line x1="46" y1="52" x2="80" y2="52" stroke="#F5DEB3" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
            <circle cx="46" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            <circle cx="80" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            <path d="M30 64 Q33.5 66.5 37 64" stroke="#3D3D3D" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <path d="M29 74 Q32.5 76.5 36 74" stroke="#D4736A" strokeWidth="1" fill="none" strokeLinecap="round" />
            <path d="M24 65 Q22.5 67 24 69" stroke="#DEC4AD" strokeWidth="1" fill="none" opacity="0.8" />
            <path d="M62 62 Q62 70 60 77" stroke="#E74C3C" strokeWidth="1.5" fill="none" opacity="0.8" />
            <path d="M64 62 Q65 71 64 78" stroke="#E74C3C" strokeWidth="1.3" fill="none" opacity="0.7" />
            <path d="M60 62 Q59 69 57 76" stroke="#C0392B" strokeWidth="1" fill="none" opacity="0.6" />
          </g>
        );
      case 'right45':
        return (
          <g>
            <rect x="55" y="84" width="11" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            <ellipse cx="58" cy="60" rx="20" ry="26" fill="#F5E6D3" opacity="0.8" />
            <ellipse cx="64" cy="64" rx="13" ry="16" fill="#FAEBD7" opacity="0.85" />
            <path d="M82 52 Q80 38 68 34 Q58 32 50 35 Q42 38 38 50" fill="#0D0D0D" opacity="0.95" />
            <ellipse cx="36" cy="52" rx="16" ry="20" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="38" cy="50" rx="12" ry="16" fill="#2D2D2D" opacity="0.7" />
            <circle cx="39" cy="48" r="8" fill="#3A3A3A" opacity="0.5" />
            <ellipse cx="50" cy="64" rx="3.5" ry="5.5" fill="#D4B896" opacity="0.95" />
            <ellipse cx="50" cy="64" rx="2" ry="3.5" fill="#C8A882" opacity="0.7" />
            <path d="M54 56 Q55 62 54 70 Q52 72 50 70 Q51 64 50 56 Z" fill="#0D0D0D" opacity="0.92" />
            <line x1="20" y1="52" x2="54" y2="52" stroke="#F5DEB3" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
            <circle cx="20" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            <circle cx="54" cy="52" r="1.8" fill="#F5DEB3" opacity="0.9" />
            <path d="M63 64 Q66.5 66.5 70 64" stroke="#3D3D3D" strokeWidth="1.3" fill="none" strokeLinecap="round" />
            <path d="M64 74 Q67.5 76.5 71 74" stroke="#D4736A" strokeWidth="1" fill="none" strokeLinecap="round" />
            <path d="M76 65 Q77.5 67 76 69" stroke="#DEC4AD" strokeWidth="1" fill="none" opacity="0.8" />
            <path d="M38 62 Q38 70 40 77" stroke="#E74C3C" strokeWidth="1.5" fill="none" opacity="0.8" />
            <path d="M36 62 Q35 71 36 78" stroke="#E74C3C" strokeWidth="1.3" fill="none" opacity="0.7" />
            <path d="M40 62 Q41 69 43 76" stroke="#C0392B" strokeWidth="1" fill="none" opacity="0.6" />
          </g>
        );
      case 'back':
        return (
          <g>
            <rect x="44" y="88" width="12" height="10" rx="5" fill="#F5E6D3" opacity="0.7" />
            <ellipse cx="50" cy="62" rx="23" ry="26" fill="#F5E6D3" opacity="0.7" />
            <ellipse cx="26" cy="60" rx="3" ry="4.5" fill="#D4B896" opacity="0.7" />
            <ellipse cx="74" cy="60" rx="3" ry="4.5" fill="#D4B896" opacity="0.7" />
            <ellipse cx="50" cy="50" rx="26" ry="28" fill="#0D0D0D" opacity="0.9" />
            <ellipse cx="50" cy="48" rx="22" ry="24" fill="#2D2D2D" opacity="0.8" />
            <ellipse cx="50" cy="46" rx="18" ry="18" fill="#3A3A3A" opacity="0.7" />
            <ellipse cx="50" cy="44" rx="12" ry="12" fill="#2D2D2D" opacity="0.6" />
            <line x1="26" y1="48" x2="74" y2="48" stroke="#F5DEB3" strokeWidth="2.8" strokeLinecap="round" opacity="0.9" />
            <circle cx="26" cy="48" r="2.2" fill="#F5DEB3" opacity="0.9" />
            <circle cx="74" cy="48" r="2.2" fill="#F5DEB3" opacity="0.9" />
            <path d="M48 66 Q48 74 46 81" stroke="#E74C3C" strokeWidth="1.8" fill="none" opacity="0.85" />
            <path d="M50 66 Q50 75 50 82" stroke="#E74C3C" strokeWidth="1.8" fill="none" opacity="0.8" />
            <path d="M52 66 Q52 74 54 81" stroke="#C0392B" strokeWidth="1.5" fill="none" opacity="0.75" />
            <circle cx="46" cy="81" r="1.5" fill="#E74C3C" opacity="0.85" />
            <circle cx="50" cy="82" r="1.5" fill="#E74C3C" opacity="0.85" />
            <circle cx="54" cy="81" r="1.5" fill="#C0392B" opacity="0.8" />
            <path d="M33 76 Q35 74 37 76" stroke="#1A1A1A" strokeWidth="0.7" fill="none" opacity="0.5" />
            <path d="M63 76 Q65 74 67 76" stroke="#1A1A1A" strokeWidth="0.7" fill="none" opacity="0.5" />
            <path d="M30 42 Q40 37 50 39 Q60 37 70 42" stroke="#2D2D2D" strokeWidth="1.5" fill="none" opacity="0.35" />
            <path d="M28 50 Q38 46 50 48 Q62 46 72 50" stroke="#2D2D2D" strokeWidth="1.5" fill="none" opacity="0.3" />
          </g>
        );
    }
  };

  return (
    <div className="relative w-full aspect-[4/5] max-w-sm mx-auto">
      {/* Card Background */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#FDFCFB] to-[#F6F4F1] shadow-2xl" />
      
      {/* 水波纹底纹 */}
      <div className="absolute inset-0 overflow-hidden rounded-2xl opacity-30">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M0 30 Q25 25 50 30 T100 30" stroke="#B8C9D9" strokeWidth="0.5" fill="none" opacity="0.3"/>
          <path d="M0 50 Q25 45 50 50 T100 50" stroke="#B8C9D9" strokeWidth="0.5" fill="none" opacity="0.2"/>
          <path d="M0 70 Q25 65 50 70 T100 70" stroke="#B8C9D9" strokeWidth="0.5" fill="none" opacity="0.15"/>
        </svg>
      </div>
      
      {/* Border */}
      <div className="absolute inset-3 rounded-xl border border-[#E8E4E0]" />
      
      {/* 四角装饰 */}
      <div className="absolute top-4 left-4 w-10 h-10">
        <svg viewBox="0 0 20 20" className="w-full h-full">
          <path d="M0 10 Q0 0 10 0 Q5 5 5 10 Q0 10 0 10Z" fill="none" stroke="#D4C4B8" strokeWidth="0.5" opacity="0.6"/>
        </svg>
      </div>
      <div className="absolute top-4 right-4 w-10 h-10">
        <svg viewBox="0 0 20 20" className="w-full h-full">
          <path d="M20 10 Q20 0 10 0 Q15 5 15 10 Q20 10 20 10Z" fill="none" stroke="#D4C4B8" strokeWidth="0.5" opacity="0.6"/>
        </svg>
      </div>
      <div className="absolute bottom-4 left-4 w-10 h-10">
        <svg viewBox="0 0 20 20" className="w-full h-full">
          <path d="M0 10 Q0 20 10 20 Q5 15 5 10 Q0 10 0 10Z" fill="none" stroke="#D4C4B8" strokeWidth="0.5" opacity="0.6"/>
        </svg>
      </div>
      <div className="absolute bottom-4 right-4 w-10 h-10">
        <svg viewBox="0 0 20 20" className="w-full h-full">
          <path d="M20 10 Q20 20 10 20 Q15 15 15 10 Q20 10 20 10Z" fill="none" stroke="#D4C4B8" strokeWidth="0.5" opacity="0.6"/>
        </svg>
      </div>

      {/* 印章 */}
      <div className="absolute top-8 right-8">
        <div className="w-8 h-8 border border-[#C0392B]/30 rounded-sm flex items-center justify-center bg-[#C0392B]/5">
          <span className="text-[10px] text-[#C0392B]/60 font-serif">花</span>
        </div>
      </div>

      {/* 视角切换按钮 */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-2 py-1.5 shadow-lg border border-[#E8E4E0]">
          <div className="flex items-center gap-0.5">
            {cardViewAngleOptions.map((angle) => (
              <button
                key={angle.value}
                onClick={() => setViewAngle(angle.value)}
                className={`px-2 py-1 rounded-full text-[10px] font-medium transition-all duration-300 ${
                  viewAngle === angle.value
                    ? 'bg-[#2D3436] text-white shadow-md'
                    : 'text-[#636E72] hover:bg-[#F6F4F1] hover:text-[#2D3436]'
                }`}
              >
                {angle.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 竖排文字 */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2">
        <div className="writing-vertical text-xs text-[#B2BEC3] font-light tracking-wider opacity-60">蟳埔</div>
        <div className="writing-vertical text-xs text-[#B2BEC3] font-light tracking-wider opacity-40 mt-2">簪花</div>
      </div>

      {/* 花枝分割线 */}
      <div className="absolute bottom-20 left-8 right-8">
        <svg viewBox="0 0 100 10" className="w-full h-2">
          <path d="M0 5 Q25 2 50 5 T100 5" stroke="#D4C4B8" strokeWidth="0.5" fill="none" opacity="0.4"/>
          <circle cx="20" cy="5" r="1.5" fill="#F4A5B2" opacity="0.5"/>
          <circle cx="50" cy="5" r="1" fill="#7EC8E3" opacity="0.4"/>
          <circle cx="80" cy="5" r="1.5" fill="#FFB7C5" opacity="0.5"/>
        </svg>
      </div>

      {/* 头部轮廓 */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-6">
        {renderHeadProfile()}
      </svg>

      {/* 花朵 */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full p-6">
        {flowerPositions.map((flower, i) => (
          <FlowerSVG key={i} x={flower.x} y={flower.y} size={flower.size} color={flower.color} flowerType={flower.flowerType} />
        ))}
        {options.mood === 'festive' && (
          <>
            {[...Array(8)].map((_, i) => (
              <circle key={`sparkle-${i}`} cx={40 + Math.random() * 30} cy={25 + Math.random() * 20} r="2" fill="#F1C40F" opacity="0.6" className="animate-pulse" />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

export default function ResultPage({ options, onRegenerate, onBack }: ResultPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showCulturalNote, setShowCulturalNote] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const title = getPoeticTitle(options);
  const message = getPoeticMessage(options);

  return (
    <div className="min-h-screen overflow-y-auto">
      {/* Header */}
      <header className="py-6 px-8 flex items-center justify-between border-b border-[#E8E4E0] sticky top-0 bg-[#F6F4F1]/95 backdrop-blur-sm z-10">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-[#636E72] hover:text-[#2D3436] transition-colors duration-300"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          <span className="font-light">返回</span>
        </button>
        <h1 className="font-serif text-xl text-[#2D3436]">您的花卡</h1>
        <div className="w-20" />
      </header>

      {/* Main Content */}
      <main className={`p-8 lg:p-12 transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Flower Card */}
            <div className="w-full lg:w-1/2">
              <ResultFlowerCard options={options} />
            </div>

            {/* Card Content */}
            <div className="w-full lg:w-1/2 space-y-8">
              {/* Title */}
              <div>
                <span className="text-xs font-light tracking-[0.2em] uppercase text-[#636E72]">
                  您的簪花
                </span>
                <h2 className="font-serif text-3xl lg:text-4xl text-[#2D3436] mt-3 leading-tight">
                  {title}
                </h2>
              </div>

              {/* Poetic Message */}
              <div className="relative pl-6 border-l-2 border-[#D4C4B8]">
                <p className="text-lg text-[#4A5568] font-light leading-relaxed italic">
                  「{message}」
                </p>
              </div>

              {/* Cultural Note Toggle */}
              <div>
                <button
                  onClick={() => setShowCulturalNote(!showCulturalNote)}
                  className="flex items-center gap-2 text-sm text-[#636E72] hover:text-[#2D3436] transition-colors duration-300"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`transition-transform duration-300 ${showCulturalNote ? 'rotate-180' : ''}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                  <span className="font-light">关于蟳埔簪花</span>
                </button>
                
                {showCulturalNote && (
                  <div className="mt-4 space-y-4 animate-fade-in">
                    {culturalSections.map((section, idx) => (
                      <div key={idx} className="p-5 bg-[#FDFCFB] rounded-lg border border-[#E8E4E0]">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">{section.icon}</span>
                          <h4 className="text-sm font-medium text-[#2D3436] tracking-wider">【{section.title}】</h4>
                        </div>
                        <p className="text-sm text-[#4A5568] font-light leading-relaxed">
                          {section.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={onRegenerate}
                  className="flex-1 py-4 border border-[#2D3436] text-[#2D3436] text-lg font-light tracking-wider rounded-full transition-all duration-500 hover:bg-[#2D3436] hover:text-[#F6F4F1]"
                >
                  重新生成
                </button>
                <button
                  onClick={() => {
                    alert('您的花卡已保存！在正式产品中，这将下载或保存您的个性化花卡。');
                  }}
                  className="flex-1 py-4 bg-[#2D3436] text-[#F6F4F1] text-lg font-light tracking-wider rounded-full transition-all duration-500 hover:shadow-xl hover:shadow-[#2D3436]/20"
                >
                  保存花卡
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
