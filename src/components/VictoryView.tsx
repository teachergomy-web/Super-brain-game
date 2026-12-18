import React, { useEffect } from 'react';
import { Home, RotateCcw, Sparkles } from 'lucide-react';
import { IMAGE_ASSETS } from '../config/gameData';
import { playVictoryFanfare } from '../utils/soundFx';
import { SmartImage } from './SmartImage';

interface VictoryViewProps {
  onBackHome: () => void;
  onRestart: () => void;
}

/** 慶祝彩帶設定（矩形彩帶條，絕不使用圓點或波點） */
const CONFETTI_RIBBONS = [
  { left: '6%', delay: '0s', duration: '4.6s', color: '#FF6B4A', width: 12, height: 28 },
  { left: '14%', delay: '1.1s', duration: '5.2s', color: '#F59E0B', width: 10, height: 24 },
  { left: '22%', delay: '0.5s', duration: '4.8s', color: '#0EA5E9', width: 14, height: 30 },
  { left: '31%', delay: '2.0s', duration: '5.5s', color: '#10B981', width: 11, height: 26 },
  { left: '41%', delay: '0.8s', duration: '4.4s', color: '#FF6B4A', width: 12, height: 24 },
  { left: '53%', delay: '1.7s', duration: '5.0s', color: '#F59E0B', width: 14, height: 30 },
  { left: '64%', delay: '0.3s', duration: '4.9s', color: '#0EA5E9', width: 10, height: 26 },
  { left: '74%', delay: '1.4s', duration: '5.3s', color: '#10B981', width: 13, height: 28 },
  { left: '84%', delay: '0.7s', duration: '4.7s', color: '#FF6B4A', width: 11, height: 24 },
  { left: '92%', delay: '1.9s', duration: '5.1s', color: '#F59E0B', width: 12, height: 28 },
];

export const VictoryView: React.FC<VictoryViewProps> = ({
  onBackHome,
  onRestart,
}) => {
  useEffect(() => {
    playVictoryFanfare();
  }, []);

  return (
    <main className="relative mx-auto flex h-full w-full max-w-[1360px] flex-1 flex-col items-center justify-center overflow-hidden px-5 py-6 lg:px-10">
      {/* 慶祝彩帶動畫層 */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        {CONFETTI_RIBBONS.map((ribbon, idx) => (
          <span
            key={idx}
            className="animate-confetti absolute -top-10 rounded-sm"
            style={{
              left: ribbon.left,
              width: `${ribbon.width}px`,
              height: `${ribbon.height}px`,
              backgroundColor: ribbon.color,
              animationDelay: ribbon.delay,
              animationDuration: ribbon.duration,
            }}
          />
        ))}
      </div>

      {/* 主慶祝舞台卡片 */}
      <section className="storybook-card animate-pop-in relative z-10 flex w-full max-w-[840px] flex-col items-center gap-6 rounded-[2.5rem] bg-gradient-to-b from-white via-[#FFFDF7] to-[#FFF6DD] px-8 py-8 text-center lg:gap-7 lg:px-14 lg:py-10">
        {/* 金色 3D 獎盃 */}
        <div className="relative flex items-center justify-center">
          <Sparkles
            aria-hidden="true"
            className="animate-star-twinkle absolute -top-3 -left-8 h-9 w-9 text-amber-400"
          />
          <Sparkles
            aria-hidden="true"
            className="animate-star-twinkle absolute -right-8 bottom-4 h-8 w-8 text-[#FF6B4A]"
          />

          <div className="h-48 w-48 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FFF3C4] to-[#FFD97D] p-3 shadow-inner sm:h-56 sm:w-56 lg:h-64 lg:w-64">
            <SmartImage
              src={IMAGE_ASSETS.trophyVictory.src}
              alt={IMAGE_ASSETS.trophyVictory.alt}
              className="animate-gentle-float h-full w-full rounded-[1.5rem] object-cover shadow-md"
            />
          </div>
        </div>

        {/* 完成標題（嚴格符合規格） */}
        <h1 className="font-display text-3xl leading-tight font-black text-[#0F172A] sm:text-4xl lg:text-5xl">
          超腦力特訓賽 挑戰成功！
        </h1>

        {/* 返回首頁 ＋ 重新開始 按鈕 */}
        <div className="mt-1 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="storybook-btn flex min-h-[60px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl bg-white px-8 py-3.5 text-xl font-bold text-slate-700 shadow-[0_6px_0_#CBD5E1] ring-2 ring-slate-200 focus-visible:outline-4 focus-visible:outline-sky-500 lg:text-2xl"
          >
            <Home className="h-6 w-6" />
            <span>返回首頁</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="storybook-btn flex min-h-[60px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-2xl bg-gradient-to-b from-[#FF8A2B] to-[#FF6B4A] px-9 py-3.5 text-xl font-black text-white shadow-[0_6px_0_#C83E1E] focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B4A] lg:text-2xl"
          >
            <RotateCcw className="h-6 w-6 stroke-[2.75]" />
            <span>重新開始</span>
          </button>
        </div>
      </section>
    </main>
  );
};
