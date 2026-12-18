import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HOME_CHALLENGES,
  IMAGE_ASSETS,
  type ScreenId,
} from '../config/gameData';
import { SmartImage } from './SmartImage';

interface HomeViewProps {
  onSelectChallenge: (screen: ScreenId) => void;
}

/**
 * 首頁（16:9 橫式主視覺融合設計）：
 * - 全版統一背景插畫：左側舉啞鈴大腦角色與右側金色獎盃直接融合於童話光影與草地透視中（無獨立相框或白色卡片）
 * - 上方中央：醒目厚重深色主標題「超腦力特訓賽」
 * - 中央垂直排列：橘紅、藍、綠三個大型橫向玩法按鈕
 */
export const HomeView: React.FC<HomeViewProps> = ({ onSelectChallenge }) => {
  return (
    <main className="relative flex h-full min-h-0 w-full flex-1 flex-col items-center justify-between overflow-hidden px-6 py-4 lg:px-12 lg:py-6">
      {/* 全畫面融合式 16:9 主視覺背景（左大腦、右獎盃、統一光影與草地） */}
      <div className="pointer-events-none absolute inset-0 -z-0">
        <SmartImage
          src={IMAGE_ASSETS.heroHome.src}
          alt={IMAGE_ASSETS.heroHome.alt}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* 上方中央：極具份量與高對比的活動主標題 */}
      <header className="relative z-10 flex w-full shrink-0 justify-center pt-1 text-center lg:pt-2">
        <h1 className="font-display hero-title-halo text-5xl leading-tight font-black tracking-[0.06em] text-[#0B1D3A] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
          超腦力特訓賽
        </h1>
      </header>

      {/* 中央開放區域：垂直排列三個大型橫向按鈕（精準位於左側大腦與右側獎盃之間） */}
      <section
        aria-label="三種玩法入口"
        className="relative z-10 my-auto flex w-full max-w-[400px] flex-col items-stretch justify-center gap-4 sm:max-w-[440px] lg:max-w-[470px] lg:gap-5"
      >
        {HOME_CHALLENGES.map((challenge) => (
          <button
            key={challenge.id}
            type="button"
            onClick={() => onSelectChallenge(challenge.targetScreen)}
            className={`storybook-btn group flex min-h-[76px] w-full cursor-pointer items-center justify-between rounded-[1.75rem] border-3 border-white/85 px-8 py-3.5 text-left text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#0B1D3A] lg:min-h-[88px] lg:px-10 ${challenge.buttonBg} ${challenge.buttonShadow}`}
          >
            <span className="font-display whitespace-nowrap text-3xl font-black tracking-wider lg:text-[2.25rem]">
              {challenge.title}
            </span>

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/25 transition-transform duration-150 group-hover:translate-x-1.5 lg:h-13 lg:w-13">
              <ArrowRight className="h-7 w-7 stroke-[3]" />
            </span>
          </button>
        ))}
      </section>

      {/* 底部平衡留白，讓草地前景與左右主視覺角色完整展現 */}
      <div className="h-2 shrink-0 lg:h-4" aria-hidden="true" />
    </main>
  );
};
