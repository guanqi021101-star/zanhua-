import { useState, useEffect } from 'react';

interface HomePageProps {
  onStart: () => void;
}

export default function HomePage({ onStart }: HomePageProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Floating Petals Background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-40"
              style={{ color: i % 3 === 0 ? '#FF6B6B' : i % 3 === 1 ? '#FFB7C5' : '#7EC8E3' }}
            >
              <path
                d="M12 2C12 2 8 6 8 10C8 14 12 18 12 22C12 18 16 14 16 10C16 6 12 2 12 2Z"
                fill="currentColor"
              />
              <circle cx="12" cy="10" r="2" fill="white" opacity="0.6" />
            </svg>
          </div>
        ))}
      </div>

      {/* Subtle Wave Pattern at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
          <path
            fill="#7EC8E3"
            d="M0,64 C80,100 240,20 400,60 C560,100 720,40 880,70 C1040,100 1200,50 1440,80 L1440,120 L0,120 Z"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div
        className={`relative z-10 text-center px-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* 轻量中式装饰边框 - 标题区 */}
        <div className="relative inline-block mb-8">
          {/* 四角装饰 - 细线中式窗棂风格 */}
          <div className="absolute -top-2 -left-2 w-8 h-8 border-l-2 border-t-2 border-[#2D3436]/20" />
          <div className="absolute -top-2 -right-2 w-8 h-8 border-r-2 border-t-2 border-[#2D3436]/20" />
          <div className="absolute -bottom-2 -left-2 w-8 h-8 border-l-2 border-b-2 border-[#2D3436]/20" />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 border-r-2 border-b-2 border-[#2D3436]/20" />
          
          {/* 小型中式印章装饰 */}
          <div className="absolute -top-8 right-0">
            <div className="w-6 h-6 border border-[#C0392B]/40 rounded-sm flex items-center justify-center">
              <span className="text-[8px] text-[#C0392B]/60 font-serif">簪</span>
            </div>
          </div>
          
          {/* Decorative Hair Bun Silhouette - Traditional Chinese Style */}
          <div className="flex justify-center">
            <div className="relative w-40 h-40">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Traditional Chinese hair bun at back of head */}
              {/* Head outline - side view slightly */}
              <ellipse cx="50" cy="60" rx="22" ry="28" fill="#F5E6D3" opacity="0.7" />
              
              {/* Neck */}
              <rect x="44" y="84" width="12" height="10" rx="5" fill="#F5E6D3" opacity="0.6" />
              
              {/* Ear */}
              <ellipse cx="30" cy="56" rx="3.5" ry="5" fill="#F5E6D3" opacity="0.8" />
              <ellipse cx="30" cy="56" rx="2" ry="3.5" fill="#EDD5BD" opacity="0.5" />
              
              {/* Hairline wisps */}
              <path d="M32 48 Q34 46 36 48" stroke="#1A1A1A" strokeWidth="0.7" fill="none" opacity="0.5" />
              
              {/* Traditional bun at back/side of head - 蟳埔女典型发髻 */}
              <ellipse cx="65" cy="42" rx="18" ry="22" fill="#1A1A1A" opacity="0.9" />
              <ellipse cx="63" cy="40" rx="15" ry="18" fill="#2D2D2D" opacity="0.7" />
              <circle cx="62" cy="38" r="12" fill="#3A3A3A" opacity="0.6" />
              
              {/* Bone hairpin - ivory */}
              <line x1="45" y1="40" x2="82" y2="40" stroke="#F5DEB3" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
              <circle cx="45" cy="40" r="2" fill="#F5DEB3" opacity="0.9" />
              <circle cx="82" cy="40" r="2" fill="#F5DEB3" opacity="0.9" />
              
              {/* Red tassel */}
              <path d="M63 52 Q63 58 61 64" stroke="#E74C3C" strokeWidth="1.5" fill="none" opacity="0.8" />
              <path d="M65 52 Q65 59 65 65" stroke="#E74C3C" strokeWidth="1.5" fill="none" opacity="0.7" />
              <path d="M61 52 Q60 57 58 63" stroke="#C0392B" strokeWidth="1.2" fill="none" opacity="0.7" />
              
              {/* Flowers around the bun - vibrant colors */}
              {/* Main flowers around the bun */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                const x = 65 + Math.cos((angle * Math.PI) / 180) * 28;
                const y = 42 + Math.sin((angle * Math.PI) / 180) * 25;
                const flowerColors = ['#FF6B6B', '#7EC8E3', '#FFB7C5', '#F1C40F', '#FF8C69', '#B066D4', '#87CEEB', '#FFA07A'];
                return (
                  <g key={i}>
                    <circle cx={x} cy={y} r="8" fill={flowerColors[i]} opacity="0.9" />
                    <circle cx={x} cy={y} r="4" fill="#F1C40F" opacity="0.7" />
                  </g>
                );
              })}
              
              {/* Secondary smaller flowers */}
              {[30, 60, 120, 150, 210, 240, 300, 330].map((angle, i) => {
                const x = 65 + Math.cos((angle * Math.PI) / 180) * 22;
                const y = 42 + Math.sin((angle * Math.PI) / 180) * 20;
                const innerColors = ['#FFB7C5', '#7EC8E3', '#FF69B4', '#FFEAA7', '#FF6B6B', '#87CEEB', '#FFA07A', '#B066D4'];
                return (
                  <circle 
                    key={i} 
                    cx={x} 
                    cy={y} 
                    r="5" 
                    fill={innerColors[i]} 
                    opacity="0.8" 
                  />
                );
              })}
              
              {/* Additional decorative flowers */}
              {[15, 75, 105, 165, 195, 255, 285, 345].map((angle, i) => {
                const x = 65 + Math.cos((angle * Math.PI) / 180) * 32;
                const y = 42 + Math.sin((angle * Math.PI) / 180) * 28;
                const outerColors = ['#FF6B6B', '#F1C40F', '#B066D4', '#7EC8E3', '#FFB7C5', '#FF8C69', '#87CEEB', '#FFA07A'];
                return (
                  <circle 
                    key={i} 
                    cx={x} 
                    cy={y} 
                    r="4" 
                    fill={outerColors[i]} 
                    opacity="0.7" 
                  />
                );
              })}
            </svg>
            </div>
        </div>

        {/* Main Title */}
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#2D3436] mb-6 tracking-wide">
          簪花
          <br />
          <span className="text-4xl md:text-5xl lg:text-6xl">创意工坊</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-[#636E72] max-w-xl mx-auto mb-12 font-light leading-relaxed">
          选择您喜爱的色彩、花型与意境，创造属于您的簪花
        </p>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="group relative px-10 py-4 bg-[#2D3436] text-[#F6F4F1] text-lg font-light tracking-wider rounded-full overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#2D3436]/20"
        >
          <span className="relative z-10">开始创作</span>
          <div className="absolute inset-0 bg-[#4A5568] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
        </button>

        {/* 闽南海边元素装饰 - 蚵壳纹理分割线 */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#FFB7C5]/40 to-transparent" />
          {/* 贝壳小装饰 */}
          <svg width="20" height="20" viewBox="0 0 24 24" className="text-[#FF6B6B]/50">
            <path d="M12 2C12 2 6 8 6 14C6 18 9 21 12 21C15 21 18 18 18 14C18 8 12 2 12 2Z" fill="currentColor" opacity="0.6"/>
            <path d="M12 6C12 6 9 10 9 14C9 16 10 17 12 17C14 17 15 16 15 14C15 10 12 6 12 6Z" fill="#FFEAA7" opacity="0.4"/>
          </svg>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#FFB7C5]/40 to-transparent" />
        </div>

        {/* Cultural Note */}
        <p className="mt-8 text-sm text-[#B2BEC3] max-w-md mx-auto font-light">
          簪花是福建泉州蟳埔女性传统的发饰习俗
          —— 将鲜花簪于发髻之上的诗意传统
        </p>

        {/* Cultural Info Section */}
        <div className="mt-12 max-w-lg mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-lg bg-[#FFF5F5]/50 border border-[#FFB7C5]/20">
              <div className="text-xl mb-1">✂️</div>
              <div className="text-xs font-medium text-[#2D3436]">10道工序</div>
              <div className="text-[10px] text-[#636E72] mt-0.5">茶油润发·编髻·簪花</div>
            </div>
            <div className="p-3 rounded-lg bg-[#FFF9E6]/50 border border-[#F1C40F]/20">
              <div className="text-xl mb-1">🌺</div>
              <div className="text-xs font-medium text-[#2D3436]">四季花材</div>
              <div className="text-[10px] text-[#636E72] mt-0.5">素馨·茉莉·山茶·菊花</div>
            </div>
            <div className="p-3 rounded-lg bg-[#F0FFFE]/50 border border-[#7EC8E3]/20">
              <div className="text-xl mb-1">🪡</div>
              <div className="text-xs font-medium text-[#2D3436]">传统工具</div>
              <div className="text-[10px] text-[#636E72] mt-0.5">骨髻·鱼骨梳·金钗</div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
